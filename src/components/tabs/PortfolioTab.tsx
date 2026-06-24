import { useState } from 'react';
import { ExternalLink, Github, Eye } from 'lucide-react';

const categories = ['All', 'Machine Learning', 'Data Science', 'Web Development'];

const projects = [
  {
    title: 'Fake Voice Detection — CNN + LSTM',
    category: 'Machine Learning',
    description: 'End-to-end deep learning system classifying real vs AI-generated voice samples. Extracted MFCC audio features, trained CNN & LSTM models, and tuned hyperparameters — evaluated with accuracy, precision, recall, and confusion matrix.',
    techStack: ['Python', 'TensorFlow', 'Keras', 'Librosa', 'MFCC'],
    github: 'https://github.com/venkadesh15',
    demo: '#',
  },
  {
    title: 'Sales Forecasting with LSTM',
    category: 'Machine Learning',
    description: 'Time-series forecasting model predicting future sales for inventory optimization. Engineered lag features, trained stacked LSTM networks, and visualized predictions against actuals.',
    techStack: ['Python', 'Keras', 'LSTM', 'Pandas'],
    github: 'https://github.com/venkadesh15',
    demo: '#',
  },
  {
    title: 'Business Intelligence Dashboard',
    category: 'Data Science',
    description: 'Interactive Power BI dashboard delivering real-time KPIs, drill-downs, and sales insights — built with DAX measures over a clean SQL warehouse layer.',
    techStack: ['Power BI', 'DAX', 'SQL', 'Excel'],
    github: 'https://github.com/venkadesh15',
    demo: '#',
  },
  {
    title: 'Banking CRUD API',
    category: 'Web Development',
    description: 'Production-style REST API for core banking operations built with FastAPI — secure data handling, validation, and MySQL persistence.',
    techStack: ['FastAPI', 'Python', 'MySQL', 'Pydantic'],
    github: 'https://github.com/venkadesh15',
    demo: '#',
  },
  {
    title: 'NLP Text Analysis Suite',
    category: 'Data Science',
    description: 'NLP toolkit featuring sentiment analysis, text classification, and keyword extraction over real-world text corpora.',
    techStack: ['Python', 'NLTK', 'Scikit-learn'],
    github: 'https://github.com/venkadesh15',
    demo: '#',
  },
  {
    title: 'Exploratory Data Analysis Playbook',
    category: 'Data Science',
    description: 'A reusable EDA framework with automated profiling, missing-value strategies, and visual storytelling — built during internship case studies.',
    techStack: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/venkadesh15',
    demo: '#',
  },
];

const PortfolioTab = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="animate-fade-in-up">
      <h2 className="section-title mb-8">Portfolio</h2>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeCategory === category
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => (
          <div 
            key={project.title} 
            className="project-card"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Project Image */}
            <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-bold text-primary/20">VK</span>
              </div>
              
              {/* Hover Overlay */}
              <div className="project-overlay">
                <a
                  href={project.demo}
                  className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-foreground hover:text-primary transition-colors"
                >
                  <Eye className="w-5 h-5" />
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-foreground hover:text-primary transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>

              {/* Category Badge */}
              <span className="absolute top-3 left-3 badge badge-primary">
                {project.category}
              </span>
            </div>

            {/* Project Info */}
            <div className="p-5">
              <h3 className="font-semibold text-foreground mb-2">{project.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {project.description}
              </p>
              
              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span key={tech} className="badge text-xs">
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 3 && (
                  <span className="badge text-xs">+{project.techStack.length - 3}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View More */}
      <div className="text-center mt-8">
        <a
          href="https://github.com/venkadesh15"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-xl font-medium hover:border-primary hover:text-primary transition-all"
        >
          <Github className="w-5 h-5" />
          View All on GitHub
        </a>
      </div>
    </div>
  );
};

export default PortfolioTab;