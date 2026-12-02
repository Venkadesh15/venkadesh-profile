import { useState } from 'react';
import { ExternalLink, Github, Brain, BarChart3, Database, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const categories = ['All', 'Machine Learning', 'Data Analytics', 'Business Intelligence'];

const projects = [
  {
    title: 'Fake Voice Detection',
    category: 'Machine Learning',
    description: 'Classifies genuine and AI-generated speech using audio features such as MFCCs and spectrograms, comparing classical machine-learning models with CNN and LSTM approaches.',
    techStack: ['Python', 'Librosa', 'Scikit-learn', 'TensorFlow', 'CNN / LSTM'],
    icon: Brain,
    github: 'https://github.com/Venkadesh15/Fake-Voice-Detection-Using-Machine-Learning-and-Deep-Learning',
  },
  {
    title: 'Marketing Campaign Performance Insights',
    category: 'Data Analytics',
    description: 'Explores campaign ROI, conversion rates, acquisition cost, customer segments, channel effectiveness, engagement patterns, and geographic performance through visual analysis.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    icon: BarChart3,
    github: 'https://github.com/Venkadesh15/Marketing-Campaign-Performance-Insights',
  },
  {
    title: 'Brazilian E-Commerce Marketplace Analysis',
    category: 'Business Intelligence',
    description: 'Cleans and transforms marketplace data in Excel, organizes it into a star-schema model, and builds DAX measures for Power BI analysis.',
    techStack: ['Excel', 'Power BI', 'DAX', 'Data Modeling'],
    icon: Database,
    github: 'https://github.com/Venkadesh15/BRAZILIAN-E-COMMERCE-MARKETPLACE-SALES-ANALYSIS',
  },
  {
    title: 'Smart City Bike Sharing Dashboard',
    category: 'Business Intelligence',
    description: 'Models bike-station capacity and availability across city networks, with Power Query ETL, a star schema, DAX measures, maps, KPI cards, and interactive slicers.',
    techStack: ['Power BI', 'Power Query', 'DAX', 'Excel'],
    icon: TrendingUp,
    github: 'https://github.com/Venkadesh15/Smart-City-Bike-Sharing-Data-Analysis',
  },
  {
    title: 'Taxi Trip Data Analysis',
    category: 'Data Analytics',
    description: 'Cleans and explores trip records to reveal fare, distance, pickup-area, and payment patterns using statistical summaries and clear visualizations.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    icon: BarChart3,
    github: 'https://github.com/Venkadesh15/Taxi-Data-Analysis-Using-Python',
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
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {categories.map((category) => (
          <Button
            key={category}
            type="button"
            variant={activeCategory === category ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <article
            key={project.title}
            className="project-card group animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="project-visual">
              <div className="project-visual-art" aria-hidden="true">
                <project.icon className="h-8 w-8" />
              </div>
              <span className="badge badge-primary absolute left-4 top-4">
                {project.category}
              </span>
              <span className="project-visual-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="mb-2 font-semibold leading-snug text-foreground">{project.title}</h3>
              <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-auto flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span key={tech} className="badge text-xs">
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 3 && (
                  <span className="badge text-xs">+{project.techStack.length - 3}</span>
                )}
              </div>

              <Button asChild variant="outline" size="sm" className="mt-5 w-full justify-between">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <span className="inline-flex items-center gap-2">
                    <Github className="h-4 w-4" />
                    Open GitHub repository
                  </span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </article>
        ))}
      </div>

      <div className="text-center mt-8">
        <Button asChild variant="outline">
          <a href="https://github.com/Venkadesh15" target="_blank" rel="noopener noreferrer">
            <Github className="h-5 w-5" />
            Explore all repositories
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </div>
  );
};

export default PortfolioTab;