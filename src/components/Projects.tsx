import { ExternalLink, Github, Brain, TrendingUp, BarChart3, Database, MessageSquare } from 'lucide-react';

const projects = [
  {
    title: 'Fake Voice Detection System',
    description: 'Built a system in Python to identify whether a voice is real (human) or fake (AI-generated) using Machine Learning and Deep Learning techniques. Extracted audio features using MFCCs and trained CNN and LSTM models for accurate detection.',
    icon: Brain,
    techStack: ['Python', 'TensorFlow/Keras', 'Librosa', 'Streamlit', 'Scikit-learn', 'CNN', 'LSTM'],
    github: 'https://github.com/venkadesh15',
    demo: '#',
    gradient: 'from-primary to-secondary',
    duration: 'Dec 2024 - Jun 2025',
  },
  {
    title: 'Sales Forecasting with LSTM',
    description: 'Time-series prediction model using Long Short-Term Memory networks for accurate sales forecasting and inventory optimization with historical data analysis.',
    icon: TrendingUp,
    techStack: ['Python', 'Keras', 'LSTM', 'Pandas', 'Matplotlib'],
    github: 'https://github.com/venkadesh15',
    demo: '#',
    gradient: 'from-secondary to-neon-pink',
    duration: '2024',
  },
  {
    title: 'Business Intelligence Dashboard',
    description: 'Interactive Power BI dashboard providing real-time insights, KPIs, and data-driven decision support for business analytics with comprehensive data visualization.',
    icon: BarChart3,
    techStack: ['Power BI', 'DAX', 'SQL', 'Excel', 'Data Modeling'],
    github: 'https://github.com/venkadesh15',
    demo: '#',
    gradient: 'from-primary to-neon-pink',
    duration: '2024',
  },
  {
    title: 'Banking CRUD API',
    description: 'RESTful API built with FastAPI for banking operations including account management, transactions, and authentication with secure data handling.',
    icon: Database,
    techStack: ['FastAPI', 'Python', 'MySQL', 'REST API'],
    github: 'https://github.com/venkadesh15',
    demo: '#',
    gradient: 'from-neon-pink to-primary',
    duration: '2024',
  },
  {
    title: 'NLP Text Analysis Suite',
    description: 'Comprehensive NLP toolkit featuring sentiment analysis, text classification, and text preprocessing capabilities for natural language understanding.',
    icon: MessageSquare,
    techStack: ['Python', 'NLTK', 'Scikit-learn', 'Pandas'],
    github: 'https://github.com/venkadesh15',
    demo: '#',
    gradient: 'from-secondary to-primary',
    duration: '2024',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-wrapper relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 glass rounded-full text-sm font-medium text-primary border border-primary/30 mb-4">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative perspective-1000"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative glass-strong rounded-2xl p-6 border border-glass-border/50 h-full flex flex-col transition-all duration-500 hover:border-transparent hover:-translate-y-2 preserve-3d">
                {/* Gradient border on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl`} />
                <div className="absolute inset-[1px] rounded-2xl bg-card -z-10" />

                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${project.gradient} p-0.5 mb-6 group-hover:animate-pulse-glow`}>
                  <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                    <project.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>

                {/* Duration Badge */}
                <span className="absolute top-4 right-4 text-xs px-2 py-1 glass rounded-full text-muted-foreground">
                  {project.duration}
                </span>

                {/* Content */}
                <h3 className="text-xl font-display font-semibold text-foreground mb-3 group-hover:text-gradient transition-all">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 glass rounded-full border border-glass-border/30 text-muted-foreground group-hover:border-primary/30 group-hover:text-primary transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="text-xs px-3 py-1 glass rounded-full border border-glass-border/30 text-muted-foreground">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-secondary transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </a>
                </div>

                {/* Hologram scan line */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent animate-[hologram-scan_3s_linear_infinite]" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/venkadesh15"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 glass border border-primary/50 rounded-xl font-medium hover:neon-glow transition-all duration-300"
          >
            <Github className="w-5 h-5" />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
