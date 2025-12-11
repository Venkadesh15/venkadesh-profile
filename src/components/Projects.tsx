import { ExternalLink, Github, Brain, TrendingUp, BarChart3, Database, MessageSquare } from 'lucide-react';

const projects = [
  {
    title: 'Fake Voice Detection System',
    description: 'Advanced ML/DL pipeline to detect AI-generated synthetic voices and deepfake audio using spectral analysis and neural networks.',
    icon: Brain,
    techStack: ['Python', 'TensorFlow', 'Librosa', 'CNN', 'LSTM'],
    github: '#',
    demo: '#',
    gradient: 'from-primary to-secondary',
  },
  {
    title: 'Sales Forecasting with LSTM',
    description: 'Time-series prediction model using Long Short-Term Memory networks for accurate sales forecasting and inventory optimization.',
    icon: TrendingUp,
    techStack: ['Python', 'Keras', 'LSTM', 'Pandas', 'Matplotlib'],
    github: '#',
    demo: '#',
    gradient: 'from-secondary to-neon-pink',
  },
  {
    title: 'Business Intelligence Dashboard',
    description: 'Interactive Power BI dashboard providing real-time insights, KPIs, and data-driven decision support for business analytics.',
    icon: BarChart3,
    techStack: ['Power BI', 'DAX', 'SQL', 'ETL', 'Data Modeling'],
    github: '#',
    demo: '#',
    gradient: 'from-primary to-neon-pink',
  },
  {
    title: 'Banking CRUD API',
    description: 'RESTful API built with FastAPI for banking operations including account management, transactions, and authentication.',
    icon: Database,
    techStack: ['FastAPI', 'Python', 'PostgreSQL', 'JWT', 'Docker'],
    github: '#',
    demo: '#',
    gradient: 'from-neon-pink to-primary',
  },
  {
    title: 'NLP Text Analysis Suite',
    description: 'Comprehensive NLP toolkit featuring sentiment analysis, text classification, named entity recognition, and summarization.',
    icon: MessageSquare,
    techStack: ['Python', 'NLTK', 'SpaCy', 'Transformers', 'BERT'],
    github: '#',
    demo: '#',
    gradient: 'from-secondary to-primary',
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

                {/* Content */}
                <h3 className="text-xl font-display font-semibold text-foreground mb-3 group-hover:text-gradient transition-all">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 glass rounded-full border border-glass-border/30 text-muted-foreground group-hover:border-primary/30 group-hover:text-primary transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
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
            href="https://github.com/venkadesh"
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
