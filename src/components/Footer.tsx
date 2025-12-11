import { Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 border-t border-glass-border/30">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo/Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-secondary p-0.5">
              <div className="w-full h-full rounded-xl bg-background flex items-center justify-center">
                <span className="font-display font-bold text-gradient">VK</span>
              </div>
            </div>
            <span className="font-display font-semibold text-foreground">Venkadesh K</span>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            Designed with <Heart className="w-4 h-4 text-neon-pink animate-pulse" /> by Venkadesh K • © 2025
          </p>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="p-3 glass rounded-xl border border-glass-border/50 hover:border-primary hover:neon-glow transition-all duration-300 group"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
