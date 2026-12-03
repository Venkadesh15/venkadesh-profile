import { useState } from 'react';
import { ExternalLink, Github, Brain, BarChart3, Database, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const categories = ['All', 'Machine Learning', 'Data Analytics', 'Business Intelligence'];

const projects = [
  {
    title: 'Country-Wise E-Commerce Sales & Supply Chain Analysis',
    category: 'Data Analytics',
    date: 'Dec 2026',
    description: 'Analyzes 200K+ records across sales, customer behavior, product demand, and delivery outcomes. Combines 15 Python visualizations with Power BI dashboards and DAX KPIs for country-level comparison.',
    techStack: ['Python', 'Pandas', 'Plotly', 'Power BI', 'DAX'],
    icon: BarChart3,
    github: 'https://github.com/Venkadesh15/Country-Wise-E-Commerce-Sales-and-Supply-Chain-Analysis',
  },
  {
    title: 'Brazilian E-Commerce Marketplace Sales Analysis',
    category: 'Business Intelligence',
    date: 'Aug 2026',
    description: 'Built an interactive Power BI analysis on 1M+ marketplace records, tracking $14.8M in sales, 99K orders, and a $150.04 average order value. Identified Health & Beauty as the leading category at $1.38M.',
    techStack: ['Excel', 'Power Query', 'Power BI', 'DAX'],
    icon: Database,
    github: 'https://github.com/Venkadesh15/BRAZILIAN-E-COMMERCE-MARKETPLACE-SALES-ANALYSIS',
  },
  {
    title: 'Smart City Bike Sharing Data Analysis',
    category: 'Business Intelligence',
    date: 'Aug 2026',
    description: 'Created a Power BI dashboard from bike-sharing data across 3,000 stations, using a star-schema model and DAX KPIs to track 57K total stands, 32K available stands, and 20K available bikes.',
    techStack: ['Power BI', 'Power Query', 'Excel', 'DAX'],
    icon: TrendingUp,
    github: 'https://github.com/Venkadesh15/Smart-City-Bike-Sharing-Data-Analysis',
  },
  {
    title: 'Taxi Data Analysis Using Python',
    category: 'Data Analytics',
    description: 'Cleans trip records, handles missing values, and uses exploratory analysis and 10 visualizations to examine fare trends, trip distances, pickup areas, and payment behavior.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    icon: BarChart3,
    github: 'https://github.com/Venkadesh15/Taxi-Data-Analysis-Using-Python',
  },
  {
    title: 'India Economic Growth & GDP Analysis',
    category: 'Business Intelligence',
    description: 'An interactive Power BI dashboard exploring GDP trends, state-wise GSDP, growth, quarterly performance, and sector-wise gross value added.',
    techStack: ['Power BI', 'Power Query', 'DAX', 'Excel', 'Data Modeling'],
    icon: BarChart3,
    github: 'https://github.com/Venkadesh15/India-Economic-Growth-GDP-Analysis-2011-2026-',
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
              {project.date && <p className="mb-2 text-xs font-medium text-primary">{project.date}</p>}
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