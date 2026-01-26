import { Brain, BarChart3, Database, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: Brain,
    title: 'Machine Learning',
    description: 'Building predictive models using supervised and unsupervised learning techniques for real-world applications.',
  },
  {
    icon: BarChart3,
    title: 'Data Visualization',
    description: 'Creating interactive dashboards and visualizations using Power BI, Tableau, and Python libraries.',
  },
  {
    icon: Database,
    title: 'Data Analysis',
    description: 'Extracting insights from complex datasets using Python, SQL, and statistical analysis methods.',
  },
  {
    icon: TrendingUp,
    title: 'Deep Learning',
    description: 'Implementing neural networks for tasks like voice detection, image classification, and NLP.',
  },
];

const AboutTab = () => {
  return (
    <div className="animate-fade-in-up">
      <h2 className="section-title mb-8">About Me</h2>
      
      <p className="text-muted-foreground leading-relaxed mb-6">
        I'm a passionate <span className="text-primary font-semibold">Data Scientist</span> and final-year 
        <span className="text-foreground font-medium"> B.Tech AI & Data Science</span> student (Batch 2022–2026) 
        with demonstrated expertise in data analysis, machine learning, and predictive modeling through 
        hands-on internships and impactful projects.
      </p>
      
      <p className="text-muted-foreground leading-relaxed mb-8">
        Proficient in <span className="text-foreground font-medium">Python, SQL, TensorFlow/Keras, Pandas, and Power BI</span>, 
        with a proven ability to transform complex datasets into actionable business insights. 
        Passionate about solving real-world problems using AI and continuously expanding technical skills 
        to deliver data-driven solutions that create measurable impact.
      </p>

      {/* What I'm Doing */}
      <h3 className="text-xl font-bold text-foreground mb-6">What I'm Doing</h3>
      
      <div className="grid sm:grid-cols-2 gap-4">
        {services.map((service, index) => (
          <div 
            key={service.title} 
            className="service-card"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start gap-4">
              <div className="icon-box-lg flex-shrink-0">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">{service.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutTab;