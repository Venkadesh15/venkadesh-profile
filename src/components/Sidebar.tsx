import { MapPin, Mail, Phone, Calendar, Github, Linkedin, Download, ArrowUpRight } from 'lucide-react';
import profilePhoto from '@/assets/profile-photo.jpg';
import { Button } from '@/components/ui/button';

const socialLinks = [
  { icon: Github, href: 'https://github.com/venkadesh15', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/venkadesh-k-2003ai', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:venkadeshkaruppaiyan@gmail.com', label: 'Email' },
];

const contactDetails = [
  { icon: Mail, label: 'Email', value: 'venkadeshkaruppaiyan@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 95142 89251' },
  { icon: Calendar, label: 'Birthday', value: 'January 15, 2003' },
  { icon: MapPin, label: 'Location', value: 'Mayiladuthurai - 609805, TN' },
];

const Sidebar = () => {
  return (
    <aside className="profile-card lg:sticky lg:top-8 w-full lg:w-80 flex-shrink-0 h-fit">
      {/* Hire Me Button - Top */}
      <Button asChild className="mb-6 w-full rounded-lg font-semibold">
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document.dispatchEvent(new CustomEvent('changeTab', { detail: 'contact' }));
          }}
        >
          Hire Me <ArrowUpRight className="h-4 w-4" />
        </a>
      </Button>

      {/* Profile Image */}
      <div className="text-center mb-6">
        <div className="w-32 h-32 mx-auto rounded-2xl overflow-hidden border-4 border-primary/20 mb-4">
          <img 
            src={profilePhoto} 
            alt="Venkadesh K" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <h1 className="text-xl font-bold text-foreground mb-1">
          Venkadesh K
        </h1>
        
        <span className="inline-block px-4 py-1.5 bg-muted rounded-lg text-sm font-medium text-muted-foreground">
          Data Scientist
        </span>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-border my-6" />

      {/* Contact Details */}
      <div className="space-y-4">
        {contactDetails.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <div className="icon-box flex-shrink-0">
              <item.icon className="w-5 h-5 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
              <p className={`text-sm font-medium leading-5 text-foreground ${item.label === 'Email' ? 'break-all' : 'break-words'}`}>
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-border my-6" />

      {/* Social Links */}
      <div className="flex items-center justify-center gap-3">
        {socialLinks.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label={social.label}
          >
            <social.icon className="w-5 h-5" />
          </a>
        ))}
      </div>

      {/* Download Resume Button */}
      <Button asChild className="btn-primary mt-6 w-full">
        <a href="/resume/VENKADESH_K_resume.pdf" download className="flex items-center justify-center gap-2">
          <Download className="h-4 w-4" />
          Download Resume
        </a>
      </Button>
    </aside>
  );
};

export default Sidebar;