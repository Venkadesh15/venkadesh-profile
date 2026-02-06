import { Briefcase, GraduationCap, Award, ExternalLink } from 'lucide-react';

const experiences = [
  {
    title: 'Data Science Intern (Virtual)',
    company: 'Altair (AICTE, EduSkills)',
    duration: 'Jan 2025 - Mar 2025',
    description: 'Gained practical experience in data analysis, visualization, and machine learning through real-world projects. Strengthened skills in Python, Excel, data preprocessing, and model development.',
  },
  {
    title: 'Data Science Intern (Virtual)',
    company: 'Internship Studio',
    duration: 'Aug 2024 - Sep 2024',
    description: 'Performed data collection, cleaning, preprocessing, visualization, and exploratory data analysis. Built and evaluated ML models and presented insights through dashboards.',
  },
];

const education = [
  {
    degree: 'B.Tech - AI & Data Science',
    institution: 'Dhanalakshmi Srinivasan Engineering College',
    duration: '2022 - 2026',
    grade: 'CGPA: 8.1/10',
  },
];

const skills = [
  { name: 'Python', level: 90 },
  { name: 'SQL / MySQL', level: 85 },
  { name: 'Machine Learning', level: 85 },
  { name: 'Deep Learning', level: 80 },
  { name: 'Power BI / Tableau', level: 85 },
  { name: 'Pandas / NumPy', level: 90 },
];

const certifications = [
  { title: 'NPTEL - Data Analytics with Python', url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs17/Course/NPTEL25CS17S115450011104287029.pdf' },
  { title: 'Altair + AICTE Data Science Internship', url: 'https://aictecert.eduskillsfoundation.org/pages/home/verify.php?cert=8c834ffcac2a3ba7ef357b1f1e0d5417' },
  { title: 'Internship Studio - Data Science', url: 'https://cit2.internshipstudio.com/certificates/validate_certificate.php?verify=ISDSCI497206' },
  { title: 'AWS Academy Cloud Foundation', url: 'https://www.credly.com/go/R8PtRmnL' },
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
                    <div className="ml-6 p-4 bg-muted/50 rounded-xl border border-border">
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
                  <div className="ml-6 p-4 bg-muted/50 rounded-xl border border-border">
                    <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                    <p className="text-sm text-primary font-medium">{edu.institution}</p>
                    <p className="text-xs text-muted-foreground mt-1">{edu.duration}</p>
                    <span className="inline-block mt-2 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-lg">
                      {edu.grade}
                    </span>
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
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-xl border border-border hover:border-primary/30 hover:bg-primary/5 transition-all group"
                >
                  <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {cert.title}
                  </span>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Skills */}
        <div>
          <h3 className="text-lg font-bold text-foreground mb-6">My Skills</h3>
          
          <div className="space-y-4">
            {skills.map((skill, index) => (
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
  );
};

export default ResumeTab;