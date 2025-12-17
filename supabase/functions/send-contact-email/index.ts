import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// Simple in-memory rate limiting (resets on function cold start)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_MAX = 3; // Max requests per window
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour in milliseconds

// Hash function for pseudonymizing IPs in logs
function hashIP(ip: string): string {
  let hash = 0;
  for (let i = 0; i < ip.length; i++) {
    const char = ip.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return `ip_${Math.abs(hash).toString(16).slice(0, 8)}`;
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return false;
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return true;
  }

  record.count++;
  return false;
}

// HTML escape function to prevent XSS in email templates
function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

// Server-side validation
interface ValidationResult {
  valid: boolean;
  errors: string[];
}

function validateContactForm(data: any): ValidationResult {
  const errors: string[] = [];
  
  // Check required fields exist and are strings
  if (!data.name || typeof data.name !== 'string') {
    errors.push("Name is required");
  } else if (data.name.trim().length === 0) {
    errors.push("Name cannot be empty");
  } else if (data.name.length > 100) {
    errors.push("Name must be less than 100 characters");
  }
  
  if (!data.email || typeof data.email !== 'string') {
    errors.push("Email is required");
  } else if (data.email.trim().length === 0) {
    errors.push("Email cannot be empty");
  } else if (data.email.length > 254) {
    errors.push("Email must be less than 254 characters");
  } else {
    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      errors.push("Invalid email format");
    }
  }
  
  if (!data.subject || typeof data.subject !== 'string') {
    errors.push("Subject is required");
  } else if (data.subject.trim().length === 0) {
    errors.push("Subject cannot be empty");
  } else if (data.subject.length > 200) {
    errors.push("Subject must be less than 200 characters");
  }
  
  if (!data.message || typeof data.message !== 'string') {
    errors.push("Message is required");
  } else if (data.message.trim().length === 0) {
    errors.push("Message cannot be empty");
  } else if (data.message.length > 5000) {
    errors.push("Message must be less than 5000 characters");
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}

interface ContactFormRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
  _honeypot?: string; // Bot trap field
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Get client IP for rate limiting
    const clientIP = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || 
                     req.headers.get("cf-connecting-ip") || 
                     "unknown";
    
    // Create pseudonymized identifier for logging
    const clientId = hashIP(clientIP);

    // Check rate limit
    if (isRateLimited(clientIP)) {
      console.log(`Rate limit exceeded for client: ${clientId}`);
      return new Response(
        JSON.stringify({ success: false, error: "Too many requests. Please try again later." }),
        {
          status: 429,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const requestData = await req.json();
    
    // Server-side validation
    const validation = validateContactForm(requestData);
    if (!validation.valid) {
      console.log(`Validation failed for client: ${clientId}`);
      return new Response(
        JSON.stringify({ success: false, error: validation.errors[0] }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    
    const { name, email, subject, message, _honeypot }: ContactFormRequest = requestData;

    // Check honeypot - if filled, it's a bot
    if (_honeypot && _honeypot.length > 0) {
      console.log(`Bot detected for client: ${clientId}`);
      // Return success to trick the bot, but don't send email
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // Log without PII - only log that a submission was received
    console.log(`Contact form submission received from client: ${clientId}`);

    // Sanitize all user inputs to prevent XSS
    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeSubject = escapeHtml(subject.trim());
    const safeMessage = escapeHtml(message.trim());

    // Send email using Resend API directly
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: ["venkadeshkomal15@gmail.com"],
        subject: `Portfolio Contact: ${safeSubject}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #00FFFF; border-bottom: 2px solid #8A2BE2; padding-bottom: 10px;">
              New Contact Form Submission
            </h2>
            
            <div style="background: #f5f5f5; padding: 20px; border-radius: 10px; margin: 20px 0;">
              <p style="margin: 0 0 10px 0;"><strong>From:</strong> ${safeName}</p>
              <p style="margin: 0 0 10px 0;"><strong>Email:</strong> ${safeEmail}</p>
              <p style="margin: 0;"><strong>Subject:</strong> ${safeSubject}</p>
            </div>
            
            <div style="background: #1A1F2E; color: #ffffff; padding: 20px; border-radius: 10px;">
              <h3 style="color: #00FFFF; margin-top: 0;">Message:</h3>
              <p style="white-space: pre-wrap; line-height: 1.6;">${safeMessage}</p>
            </div>
            
            <p style="color: #888; font-size: 12px; margin-top: 20px; text-align: center;">
              This email was sent from your portfolio contact form.
            </p>
          </div>
        `,
      }),
    });

    const data = await res.json();
    // Log success/failure without exposing email service details
    console.log(`Email send status for client ${clientId}: ${res.ok ? 'success' : 'failed'}`);

    if (!res.ok) {
      console.error(`Email service error for client ${clientId}`);
      throw new Error("Email service error");
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-contact-email function");
    // Return generic error message - don't expose internal details
    return new Response(
      JSON.stringify({ success: false, error: "Unable to send message. Please try again later." }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
