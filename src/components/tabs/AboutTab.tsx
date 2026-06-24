import { Brain, BarChart3, Database, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: Brain,
    title: 'Machine Learning',
    description: 'Designing supervised and unsupervised models — from feature engineering to hyperparameter tuning — for production-ready predictions.',
  },
  {
    icon: BarChart3,
    title: 'Data Visualization',
    description: 'Crafting interactive dashboards in Power BI, Tableau, and Matplotlib that turn raw numbers into clear, decision-ready stories.',
  },
  {
    icon: Database,
    title: 'Data Analysis',
    description: 'End-to-end EDA with Python, Pandas, NumPy, and SQL — cleaning, transforming, and uncovering patterns hidden in complex datasets.',
  },
  {
    icon: TrendingUp,
    title: 'Deep Learning',
    description: 'Building CNN, LSTM, and neural network architectures with TensorFlow & Keras for voice, vision, and sequence problems.',
  },
];

const AboutTab = () => {
  return (
    <div className="animate-fade-in-up">
      <h2 className="section-title mb-8">About Me</h2>

      <p className="text-muted-foreground leading-relaxed mb-6">
        I'm <span className="text-foreground font-semibold">Venkadesh K</span>, a final-year
        <span className="text-primary font-semibold"> B.Tech Artificial Intelligence & Data Science</span> student
        (Batch 2022–2026) at Dhanalakshmi Srinivasan Engineering College, Perambalur — passionate about turning
        data into intelligent, real-world solutions.
      </p>

      <p className="text-muted-foreground leading-relaxed mb-6">
        With hands-on experience from two data science internships at <span className="text-foreground font-medium">Altair (AICTE & EduSkills)</span> and
        <span className="text-foreground font-medium"> Internship Studio</span>, I've built end-to-end data workflows —
        cleaning, feature engineering, model development, evaluation, and dashboarding — across Python, SQL, Excel, and Power BI.
      </p>

      <p className="text-muted-foreground leading-relaxed mb-8">
        I'm actively seeking <span className="text-foreground font-medium">entry-level roles in Data Science, Data Analytics,
        Machine Learning, and related IT positions</span> where I can contribute measurable impact while continuing to grow as an engineer.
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
