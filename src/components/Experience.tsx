import { Briefcase, GraduationCap, Award } from 'lucide-react';

const experiences = [
  {
    type: 'work',
    title: 'AI/ML Intern',
    company: 'Altair AICTE',
    duration: 'Jan 2024 - Present',
    description: 'Working on cutting-edge AI and Machine Learning projects, developing predictive models and implementing deep learning solutions for real-world applications.',
    skills: ['Python', 'TensorFlow', 'Deep Learning', 'Data Analysis'],
  },
  {
    type: 'work',
    title: 'Data Science Intern',
    company: 'Internship Studio',
    duration: 'Jun 2023 - Dec 2023',
    description: 'Gained hands-on experience in data preprocessing, feature engineering, and building machine learning models. Contributed to multiple analytics projects.',
    skills: ['Python', 'Pandas', 'Machine Learning', 'Visualization'],
  },
];

const education = [
  {
    degree: 'B.Tech in AI & Data Science',
    institution: 'University Name',
    duration: '2021 - 2025',
    cgpa: '8.5/10',
    coursework: ['Machine Learning', 'Deep Learning', 'Data Structures', 'Statistics', 'NLP'],
  },
];

const certifications = [
  'Machine Learning Specialization - Coursera',
  'Deep Learning with TensorFlow - Udemy',
  'Python for Data Science - IBM',
  'SQL for Data Analysis - DataCamp',
  'Power BI Certification - Microsoft',
];

const Experience = () => {
  return (
    <section id="experience" className="section-wrapper relative">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 glass rounded-full text-sm font-medium text-primary border border-primary/30 mb-4">
            Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient mb-4">
            Experience & Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience Timeline */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 glass rounded-xl border border-primary/30">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-semibold">Work Experience</h3>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-transparent" />

              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <div
                    key={index}
                    className="relative pl-16 group"
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-4 top-2 w-4 h-4 rounded-full bg-primary neon-glow group-hover:scale-125 transition-transform" />

                    <div className="glass-strong rounded-2xl p-6 border border-glass-border/50 hover:border-primary/50 transition-all duration-300 hover:neon-glow">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h4 className="text-lg font-semibold text-foreground">{exp.title}</h4>
                        <span className="text-xs px-3 py-1 glass rounded-full text-primary border border-primary/30">
                          {exp.duration}
                        </span>
                      </div>
                      <p className="text-secondary font-medium mb-3">{exp.company}</p>
                      <p className="text-sm text-muted-foreground mb-4">{exp.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-xs px-2 py-1 bg-muted/50 rounded-md text-muted-foreground"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="space-y-12">
            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 glass rounded-xl border border-secondary/30">
                  <GraduationCap className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-2xl font-display font-semibold">Education</h3>
              </div>

              {education.map((edu, index) => (
                <div
                  key={index}
                  className="glass-strong rounded-2xl p-6 border border-glass-border/50 hover:border-secondary/50 transition-all duration-300 hover:neon-glow-purple"
                >
                  <h4 className="text-lg font-semibold text-foreground mb-1">{edu.degree}</h4>
                  <p className="text-secondary font-medium mb-2">{edu.institution}</p>
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <span>{edu.duration}</span>
                    <span>•</span>
                    <span className="text-primary font-semibold">CGPA: {edu.cgpa}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="text-xs px-3 py-1 glass rounded-full border border-glass-border/30"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 glass rounded-xl border border-neon-pink/30">
                  <Award className="w-6 h-6 text-neon-pink" />
                </div>
                <h3 className="text-2xl font-display font-semibold">Certifications</h3>
              </div>

              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="glass rounded-xl p-4 border border-glass-border/30 flex items-center gap-4 group hover:border-neon-pink/50 transition-all duration-300"
                  >
                    <div className="w-2 h-2 rounded-full bg-neon-pink group-hover:animate-pulse-glow" />
                    <p className="text-sm text-foreground">{cert}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
