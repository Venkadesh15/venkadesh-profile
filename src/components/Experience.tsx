import { Briefcase, GraduationCap, Award } from 'lucide-react';

const experiences = [
  {
    type: 'work',
    title: 'Data Science Intern (Virtual)',
    company: 'Altair (in collaboration with AICTE, EduSkills)',
    duration: 'Jan 2025 - Mar 2025',
    description: 'Gained practical experience in data analysis, visualization, and machine learning through real-world projects and case studies. Strengthened skills in Python, Excel, data preprocessing, and model development using industry-relevant tools and frameworks.',
    skills: ['Python', 'Excel', 'Data Preprocessing', 'ML Models'],
  },
  {
    type: 'work',
    title: 'Data Science Intern (Virtual)',
    company: 'Internship Studio',
    duration: 'Aug 2024 - Sep 2024',
    description: 'Performed data collection, cleaning, preprocessing, visualization, and exploratory data analysis using Python (Pandas, NumPy, Matplotlib, Seaborn). Built and evaluated machine learning models (regression, classification) and presented insights through dashboards and reports.',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'ML'],
  },
];

const education = [
  {
    degree: 'B.Tech - Artificial Intelligence and Data Science',
    institution: 'Dhanalakshmi Srinivasan Engineering College, Tamil Nadu',
    duration: '2021 - 2025',
    cgpa: '8.1/10',
    coursework: ['Machine Learning', 'Deep Learning', 'Data Warehousing', 'DSA', 'Probability & Statistics', 'SQL'],
  },
];

const certifications = [
  {
    title: 'NPTEL - Data Analytics with Python',
    description: 'Jan-Apr 2025 | 12-week course with top performer distinction',
  },
  {
    title: 'AWS Academy Cloud Foundation',
    description: '20 Hours | Amazon EC2 and cloud computing fundamentals',
  },
  {
    title: 'National Level Workshop - Database & Data Analytics',
    description: 'Apr 29-30, 2024 | K. Ramakrishnan College of Engineering',
  },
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
                    className="glass rounded-xl p-4 border border-glass-border/30 group hover:border-neon-pink/50 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-2 h-2 mt-2 rounded-full bg-neon-pink group-hover:animate-pulse-glow flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground">{cert.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">{cert.description}</p>
                      </div>
                    </div>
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
