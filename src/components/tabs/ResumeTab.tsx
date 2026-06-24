import { Briefcase, GraduationCap, Award, ExternalLink, Code2, BarChart3, Library, Sparkles } from 'lucide-react';

const experiences = [
  {
    title: 'Data Science Intern (Virtual)',
    company: 'Altair — AICTE & EduSkills Collaboration',
    duration: 'Jan 2025 – Mar 2025',
    description: 'Worked on real-world analytics and ML case studies. Applied Python and Excel for preprocessing, followed industry-standard workflows for model development, and delivered evaluated, production-style notebooks.',
  },
  {
    title: 'Data Science Intern (Virtual)',
    company: 'Internship Studio',
    duration: 'Aug 2024 – Sep 2024',
    description: 'Performed data collection, cleaning, and preprocessing using Pandas and NumPy. Conducted EDA, built regression and classification models, and communicated insights via reports and dashboards.',
  },
];

const education = [
  {
    degree: 'B.Tech — Artificial Intelligence & Data Science',
    institution: 'Dhanalakshmi Srinivasan Engineering College, Perambalur',
    duration: 'Sep 2022 – Apr 2026',
    grade: 'CGPA: 8.1 / 10',
    coursework: 'Machine Learning, Deep Learning, Data Warehousing, DSA, Probability & Statistics, SQL, Excel for Data Analysis',
  },
];

const skillGroups = [
  {
    icon: Code2,
    title: 'Programming',
    items: ['Python', 'SQL'],
  },
  {
    icon: Library,
    title: 'Libraries & Frameworks',
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'TensorFlow', 'Keras'],
  },
  {
    icon: BarChart3,
    title: 'Data Analysis & Visualization',
    items: ['Excel', 'Power BI', 'Tableau'],
  },
  {
    icon: Sparkles,
    title: 'Soft Skills',
    items: ['Problem-Solving', 'Analytical Thinking', 'Continuous Learning', 'Teamwork'],
  },
];

const proficiency = [
  { name: 'Python', level: 90 },
  { name: 'SQL / MySQL', level: 85 },
  { name: 'Machine Learning', level: 85 },
  { name: 'Deep Learning', level: 80 },
  { name: 'Power BI / Tableau', level: 85 },
  { name: 'Pandas / NumPy', level: 90 },
];

const certifications = [
  { title: 'NPTEL — Data Analytics with Python', date: 'Jan–Apr 2025', url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs17/Course/NPTEL25CS17S115450011104287029.pdf' },
  { title: 'Altair + AICTE Data Science Internship', date: '2025', url: 'https://aictecert.eduskillsfoundation.org/pages/home/verify.php?cert=8c834ffcac2a3ba7ef357b1f1e0d5417' },
  { title: 'Internship Studio — Data Science', date: '2024', url: 'https://cit2.internshipstudio.com/certificates/validate_certificate.php?verify=ISDSCI497206' },
  { title: 'AWS Academy — Cloud Foundations', date: 'Apr 2024', url: 'https://www.credly.com/go/R8PtRmnL' },
  { title: 'National Workshop — Database & Data Analytics (20 Hrs)', date: 'Apr 2024', url: '#' },
  { title: 'CSC — Honour Diploma in Computer Application (HDCA)', date: '2019–20', url: '#' },
  { title: 'CSC — Honour Diploma in Computer Programming (HDCP)', date: '2021–22', url: '#' },
];

const ResumeTab = () => {
  return (
    <div className="animate-fade-in-up">
      <h2 className="section-title mb-8">Resume</h2>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column - Experience & Education */}
        <div className="space-y-8">
          {/* Experience */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="icon-box">
                <Briefcase className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Experience</h3>
            </div>

            <div className="relative pl-8">
              <div className="timeline-line" />

              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <div key={index} className="relative">
                    <div className="timeline-dot" />
                    <div className="ml-6 p-4 bg-muted/50 rounded-xl border border-border transition-all hover:border-primary/40 hover:shadow-md">
                      <h4 className="font-semibold text-foreground">{exp.title}</h4>
                      <p className="text-sm text-primary font-medium">{exp.company}</p>
                      <p className="text-xs text-muted-foreground mt-1 mb-2">{exp.duration}</p>
                      <p className="text-sm text-muted-foreground">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="icon-box">
                <GraduationCap className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Education</h3>
            </div>

            <div className="relative pl-8">
              <div className="timeline-line" />

              {education.map((edu, index) => (
                <div key={index} className="relative">
                  <div className="timeline-dot" />
                  <div className="ml-6 p-4 bg-muted/50 rounded-xl border border-border transition-all hover:border-primary/40 hover:shadow-md">
                    <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                    <p className="text-sm text-primary font-medium">{edu.institution}</p>
                    <p className="text-xs text-muted-foreground mt-1">{edu.duration}</p>
                    <span className="inline-block mt-2 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-lg">
                      {edu.grade}
                    </span>
                    <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                      <span className="font-semibold text-foreground">Relevant Coursework: </span>{edu.coursework}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="icon-box">
                <Award className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Certifications</h3>
            </div>

            <div className="space-y-2">
              {certifications.map((cert, index) => (
                <a
                  key={index}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-3 bg-muted/50 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 transition-all group"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                      {cert.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{cert.date}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Skills */}
        <div className="space-y-8">
          {/* Skill Categories */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-6">Technical Stack</h3>
            <div className="grid grid-cols-1 gap-4">
              {skillGroups.map((group, idx) => (
                <div
                  key={group.title}
                  className="p-4 bg-muted/50 rounded-xl border border-border transition-all hover:border-primary/40 hover:shadow-md"
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="icon-box">
                      <group.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground">{group.title}</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 text-xs font-medium rounded-lg bg-background border border-border text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Proficiency Bars */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-6">Proficiency</h3>
            <div className="space-y-4">
              {proficiency.map((skill, index) => (
                <div
                  key={skill.name}
                  className="skill-item"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-semibold text-foreground">{skill.name}</span>
                    <span className="text-sm font-bold text-primary">{skill.level}%</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ '--progress-width': `${skill.level}%` } as React.CSSProperties}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeTab;
