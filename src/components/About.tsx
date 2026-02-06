import { MapPin, Mail, Phone, Calendar } from 'lucide-react';
import profilePhoto from '@/assets/profile-photo.jpg';

const About = () => {
  return (
    <section id="about" className="section-wrapper relative">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 glass rounded-full text-sm font-medium text-primary border border-primary/30 mb-4">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient mb-4">
            Who I Am
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="relative group">
            <div className="relative w-72 h-72 md:w-80 md:h-80 mx-auto">
              {/* Glowing rings */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-pulse-ring" />
              <div className="absolute inset-4 rounded-full border border-secondary/40 animate-pulse-ring animation-delay-500" />
              
              {/* Profile Image */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-primary/20 via-secondary/20 to-neon-pink/20 overflow-hidden border-2 border-primary/40">
                <img 
                  src={profilePhoto} 
                  alt="Venkadesh K" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 right-0 glass-strong px-4 py-2 rounded-xl animate-float text-sm font-medium">
                🎓 B.Tech Final Year
              </div>
              <div className="absolute -bottom-4 left-0 glass-strong px-4 py-2 rounded-xl animate-float animation-delay-300 text-sm font-medium">
                🔬 Data Scientist
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-6">
            <div className="glass-strong rounded-2xl p-8 border border-glass-border/50 hologram">
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                Hello! I'm <span className="text-gradient">Venkadesh K</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Aspiring <span className="text-primary font-medium">Data Scientist</span> and final-year 
                <span className="text-secondary font-medium"> B.Tech AI & Data Science</span> student (Batch 2022–2026) 
                with demonstrated expertise in <span className="text-foreground">data analysis, machine learning, 
                and predictive modeling</span> through hands-on internships and impactful projects.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Proficient in <span className="text-foreground">Python, SQL, TensorFlow/Keras, Pandas, and Power BI</span>, 
                with a proven ability to transform complex datasets into actionable business insights. 
                Experienced in building end-to-end ML pipelines, from data preprocessing to model deployment.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Passionate about solving real-world problems using AI, continuously expanding technical skills, 
                and delivering data-driven solutions that create measurable impact.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Mail, label: 'Email', value: 'venkadeshkaruppaiyan@gmail.com' },
                { icon: Phone, label: 'Phone', value: '+91 8925324110' },
                { icon: MapPin, label: 'Location', value: 'Mayiladuthurai, TN' },
                { icon: Calendar, label: 'DOB', value: '15-01-2003' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="glass rounded-xl p-4 border border-glass-border/30 transition-all duration-300 hover:border-primary/50 hover:neon-glow group"
                >
                  <item.icon className="w-5 h-5 text-primary mb-2 group-hover:scale-110 transition-transform" />
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-medium text-foreground truncate">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
