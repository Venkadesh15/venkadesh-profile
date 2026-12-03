import { Brain, BarChart3, Database, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: Brain,
    title: 'Exploratory Data Analysis',
    description: 'Using Python and SQL to clean, explore, and interpret large datasets, then surface patterns that support practical decisions.',
  },
  {
    icon: BarChart3,
    title: 'Business Intelligence',
    description: 'Building Power BI reports with Power Query and DAX to track sales, customer behavior, delivery performance, and KPIs.',
  },
  {
    icon: Database,
    title: 'Data Preparation & Modeling',
    description: 'Preparing reliable analysis-ready data and organizing related information with clear, star-schema data models.',
  },
  {
    icon: TrendingUp,
    title: 'Analytical Reporting',
    description: 'Communicating findings through concise visualizations, KPI reporting, and well-documented analysis using Python, Excel, and Power BI.',
  },
];

const AboutTab = () => {
  return (
    <div className="animate-fade-in-up">
      <h2 className="section-title mb-8">About Me</h2>

      <p className="text-muted-foreground leading-relaxed mb-6">
        I'm <span className="text-foreground font-semibold">Venkadesh K</span>, an entry-level
        <span className="text-primary font-semibold"> Data Analyst</span> and 2026 B.Tech graduate in Artificial Intelligence
        and Data Science from Dhanalakshmi Srinivasan Engineering College. I graduated with an 8.1/10 CGPA and use Python,
        SQL, Power BI, and Excel to turn complex data into clear, decision-ready insights.
      </p>

      <p className="text-muted-foreground leading-relaxed mb-6">
        My projects cover e-commerce sales, customer behavior, and supply-chain performance—from exploratory analysis of
        200K-row datasets to Power BI reporting on more than one million records. I build repeatable workflows for data
        cleaning, analysis, data modeling, KPI development, and dashboard reporting.
      </p>

      <p className="text-muted-foreground leading-relaxed mb-8">
        Alongside project work, I gained practical experience through data science internships with
        <span className="text-foreground font-medium"> Altair (AICTE & EduSkills)</span> and
        <span className="text-foreground font-medium"> Internship Studio</span>. I'm seeking an entry-level data analyst
        opportunity where I can contribute thoughtful analysis and communicate findings clearly.
      </p>

      {/* What I'm Doing */}
      <h3 className="text-xl font-bold text-foreground mb-6">What I'm Doing</h3>

      <div className="grid sm:grid-cols-2 gap-4">
        {services.map((service, index) => (
          <div
            key={service.title}
            className="service-card group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start gap-4">
              <div className="icon-box-lg flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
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
