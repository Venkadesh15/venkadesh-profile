import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, ChevronDown, Download } from 'lucide-react';

const roles = [
  'Data Scientist',
  'AI & Data Science Engineer',
  'Machine Learning Enthusiast',
  'Deep Learning Practitioner',
  'Data Analytics Expert',
];

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[currentRole];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < role.length) {
            setDisplayText(role.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentRole((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-hero-glow" />
      <div className="absolute inset-0 bg-grid-pattern bg-[size:50px_50px] opacity-20" />
      
      {/* Animated Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="w-[600px] h-[600px] border border-primary/20 rounded-full animate-spin-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] border border-secondary/20 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '25s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-primary/30 rounded-full animate-spin-slow" style={{ animationDuration: '15s' }} />
      </div>

      {/* Floating Orbs */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-32 right-20 w-40 h-40 bg-secondary/20 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-neon-pink/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }} />

      {/* Main Content */}
      <div className="container-custom relative z-10 text-center">
        {/* Greeting */}
        <div className="opacity-0 animate-fade-in mb-6">
          <span className="inline-block px-4 py-2 glass rounded-full text-sm font-medium text-primary border border-primary/30">
            👋 Welcome to my Portfolio
          </span>
        </div>

        {/* Name */}
        <h1 className="opacity-0 animate-fade-in animation-delay-200 mb-4">
          <span className="block text-lg md:text-xl text-muted-foreground mb-2 tracking-widest uppercase font-display">
            Hello, I'm
          </span>
          <span className="block text-5xl md:text-7xl lg:text-8xl font-display font-bold text-gradient leading-tight">
            VENKADESH K
          </span>
        </h1>

        {/* Typewriter Role */}
        <div className="opacity-0 animate-fade-in animation-delay-400 h-12 md:h-16 flex items-center justify-center mb-8">
          <span className="text-xl md:text-3xl font-light text-foreground/90">
            {displayText}
            <span className="inline-block w-0.5 h-6 md:h-8 bg-primary ml-1 animate-blink" />
          </span>
        </div>

        {/* Subtitle */}
        <p className="opacity-0 animate-fade-in animation-delay-500 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
          Final-year B.Tech AI & Data Science student with hands-on experience in data analysis, 
          visualization, and machine learning. Proficient in Python, SQL, and industry-standard frameworks.
        </p>

        {/* CTA Buttons */}
        <div className="opacity-0 animate-fade-in animation-delay-700 flex flex-wrap items-center justify-center gap-4 mb-12">
          <a
            href="#projects"
            className="group relative px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">View My Work</span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%] animate-gradient-shift opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a
            href="/resume/VENKADESH_K_resume.pdf"
            download
            className="group flex items-center gap-2 px-8 py-4 glass border-2 border-secondary/50 font-semibold rounded-xl transition-all duration-300 hover:border-secondary hover:neon-glow-purple hover:scale-105"
          >
            <Download className="w-5 h-5" />
            Download Resume
          </a>
          <a
            href="#contact"
            className="group px-8 py-4 glass border-2 border-primary/50 font-semibold rounded-xl transition-all duration-300 hover:border-primary hover:neon-glow hover:scale-105"
          >
            Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div className="opacity-0 animate-fade-in animation-delay-1000 flex items-center justify-center gap-6">
          {[
            { icon: Github, href: 'https://github.com/venkadesh15', label: 'GitHub' },
            { icon: Linkedin, href: 'https://linkedin.com/in/venkadesh-k-2003ai', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:venkadeshkaruppaiyan@gmail.com', label: 'Email' },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 glass rounded-xl border border-glass-border/50 transition-all duration-300 hover:border-primary hover:neon-glow"
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
      >
        <span className="text-sm tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  );
};

export default Hero;
