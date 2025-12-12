import { Briefcase, GraduationCap, Award, ExternalLink, Cloud, Database, BarChart3, Brain } from 'lucide-react';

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
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Artificial Intelligence and Data Science',
    institution: 'Dhanalakshmi Srinivasan Engineering College',
    location: 'Tamil Nadu, India',
    batch: '2022 - 2026',
    cgpa: '8.1/10',
    coursework: ['Machine Learning', 'Deep Learning', 'Data Warehousing', 'DSA', 'Probability & Statistics', 'SQL'],
  },
];

const certifications = [
  {
    title: 'NPTEL - Data Analytics with Python',
    description: 'Jan-Apr 2025 | 12-week course with top performer distinction',
    url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs17/Course/NPTEL25CS17S115450011104287029.pdf',
    Icon: BarChart3,
    color: 'text-primary',
    bgColor: 'bg-primary/20',
    borderColor: 'border-primary/40',
  },
  {
    title: 'Altair + AICTE Internship Certificate',
    description: 'Data Science Internship | Jan-Mar 2025',
    url: 'https://aictecert.eduskillsfoundation.org/pages/home/verify.php?cert=8c834ffcac2a3ba7ef357b1f1e0d5417',
    Icon: Brain,
    color: 'text-secondary',
    bgColor: 'bg-secondary/20',
    borderColor: 'border-secondary/40',
  },
  {
    title: 'Internship Studio - Data Science',
    description: 'Data Science Internship | Aug-Sep 2024',
    url: 'https://cit2.internshipstudio.com/certificates/validate_certificate.php?verify=ISDSCI497206',
    Icon: Database,
    color: 'text-neon-pink',
    bgColor: 'bg-neon-pink/20',
    borderColor: 'border-neon-pink/40',
  },
  {
    title: 'AWS Academy Cloud Foundation',
    description: '20 Hours | Amazon EC2 and cloud computing fundamentals',
    url: 'https://www.credly.com/go/R8PtRmnL',
    Icon: Cloud,
    color: 'text-orange-400',
    bgColor: 'bg-orange-400/20',
    borderColor: 'border-orange-400/40',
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
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-xl font-bold text-foreground">{edu.degree}</h4>
                      <p className="text-lg text-gradient font-semibold">{edu.specialization}</p>
                    </div>
                    <span className="px-3 py-1 glass rounded-full text-xs font-bold text-secondary border border-secondary/30">
                      Batch {edu.batch}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-1">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground/70 mb-3">{edu.location}</p>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-4 py-2 bg-primary/20 rounded-lg text-primary font-bold border border-primary/30">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Key Coursework</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="text-xs px-3 py-1.5 glass rounded-full border border-glass-border/30 hover:border-secondary/50 transition-colors"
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
                  <a
                    key={index}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass rounded-xl p-4 border border-glass-border/30 group hover:border-primary/50 transition-all duration-300 cursor-pointer block hover:neon-glow hover:scale-[1.02]"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl ${cert.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0 border ${cert.borderColor}`}>
                        <cert.Icon className={`w-6 h-6 ${cert.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{cert.title}</p>
                          <ExternalLink className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{cert.description}</p>
                      </div>
                    </div>
                  </a>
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
