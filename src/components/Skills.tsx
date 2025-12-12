import { useState } from 'react';

const skillCategories = [
  {
    title: 'Programming',
    icon: '💻',
    skills: [
      { name: 'Python', level: 90, icon: '🐍' },
      { name: 'SQL', level: 85, icon: '🗃️' },
      { name: 'MySQL', level: 80, icon: '🐬' },
    ],
  },
  {
    title: 'Data Science',
    icon: '🔬',
    skills: [
      { name: 'Pandas', level: 90, icon: '🐼' },
      { name: 'NumPy', level: 88, icon: '🔢' },
      { name: 'Scikit-learn', level: 85, icon: '🤖' },
      { name: 'TensorFlow/Keras', level: 82, icon: '🧠' },
      { name: 'Matplotlib', level: 85, icon: '📊' },
    ],
  },
  {
    title: 'Visualization',
    icon: '📈',
    skills: [
      { name: 'Power BI', level: 85, icon: '📊' },
      { name: 'Tableau', level: 80, icon: '📉' },
      { name: 'Excel', level: 90, icon: '📗' },
      { name: 'Seaborn', level: 82, icon: '🎨' },
    ],
  },
  {
    title: 'Soft Skills',
    icon: '🎯',
    skills: [
      { name: 'Problem-Solving', level: 92, icon: '🧩' },
      { name: 'Analytical Thinking', level: 90, icon: '🔍' },
      { name: 'Teamwork', level: 88, icon: '🤝' },
      { name: 'Continuous Learning', level: 95, icon: '📚' },
    ],
  },
];

const techBadges = [
  'Python', 'SQL', 'Machine Learning', 'Deep Learning', 'TensorFlow', 
  'Keras', 'Pandas', 'NumPy', 'Scikit-Learn', 'Power BI', 
  'Tableau', 'Excel', 'MySQL', 'Data Analytics', 'Matplotlib', 'Seaborn',
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="section-wrapper relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 glass rounded-full text-sm font-medium text-primary border border-primary/30 mb-4">
            My Arsenal
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient mb-4">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        {/* Tech Badges Marquee */}
        <div className="relative overflow-hidden mb-16 py-4">
          <div className="flex gap-4 animate-[shimmer_20s_linear_infinite]" style={{ width: 'max-content' }}>
            {[...techBadges, ...techBadges].map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 glass rounded-full text-sm font-medium border border-glass-border/50 whitespace-nowrap hover:border-primary/50 hover:neon-glow transition-all duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {skillCategories.map((category, index) => (
            <button
              key={category.title}
              onClick={() => setActiveCategory(index)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                activeCategory === index
                  ? 'bg-primary text-primary-foreground neon-glow'
                  : 'glass border border-glass-border/50 hover:border-primary/50'
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              {category.title}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {skillCategories[activeCategory].skills.map((skill, index) => (
            <div
              key={skill.name}
              className="glass-strong rounded-2xl p-6 border border-glass-border/50 group hover:border-primary/50 transition-all duration-300 hover:neon-glow"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{skill.icon}</span>
                  <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {skill.name}
                  </h4>
                </div>
                <span className="text-2xl font-display font-bold text-gradient">
                  {skill.level}%
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Hologram Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {[
            { value: '5+', label: 'Projects' },
            { value: '2', label: 'Internships' },
            { value: '3+', label: 'Certifications' },
            { value: '8.1', label: 'CGPA' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-strong rounded-2xl p-6 text-center border border-glass-border/50 hologram group hover:border-primary/50 transition-all duration-300"
            >
              <p className="text-3xl md:text-4xl font-display font-bold text-gradient mb-2 group-hover:scale-110 transition-transform">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
