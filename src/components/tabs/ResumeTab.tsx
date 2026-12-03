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
    duration: 'Sep 2022 – May 2026',
    grade: 'CGPA: 8.1 / 10',
    coursework: 'Artificial Intelligence, Data Science, Machine Learning, Python, SQL, and Data Analysis',
  },
];

const skillGroups = [
  {
    icon: Code2,
    title: 'Data Analytics',
    items: ['Exploratory Data Analysis', 'Data Visualization', 'Business Intelligence', 'Reporting', 'KPI Development'],
  },
  {
    icon: Library,
    title: 'Data Preparation & Modeling',
    items: ['Data Cleaning', 'Data Preprocessing', 'Data Modeling', 'Star Schema'],
  },
  {
    icon: BarChart3,
    title: 'Programming & Databases',
    items: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Plotly', 'SQL', 'MySQL', 'Joins', 'CTEs', 'Window Functions'],
  },
  {
    icon: Sparkles,
    title: 'BI Tools & Professional Skills',
    items: ['Power BI', 'Power Query', 'DAX', 'Excel', 'PivotTables', 'XLOOKUP', 'VLOOKUP', 'Jupyter', 'Google Colab', 'MySQL Workbench', 'Git', 'GitHub', 'Problem-Solving', 'Communication', 'Documentation'],
  },
];

const analysisHighlights = [
  { value: '1M+', label: 'records in the largest analysis' },
  { value: '200K+', label: 'rows in the supply-chain project' },
  { value: '15', label: 'visualizations in the country analysis' },
  { value: '5', label: 'featured public GitHub projects' },
];

const certifications = [
  { title: 'AI-Driven Data Analytics — Entri Elevate', date: 'May–Dec 2026 · In progress' },
  { title: 'NPTEL — Data Analytics with Python', date: 'Jan–Apr 2025', url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs17/Course/NPTEL25CS17S115450011104287029.pdf' },
  { title: 'Altair + AICTE Data Science Internship', date: '2025', url: 'https://aictecert.eduskillsfoundation.org/pages/home/verify.php?cert=8c834ffcac2a3ba7ef357b1f1e0d5417' },
  { title: 'Internship Studio — Data Science', date: '2024', url: 'https://cit2.internshipstudio.com/certificates/validate_certificate.php?verify=ISDSCI497206' },
  { title: 'AWS Academy — Cloud Foundations', date: 'Apr 2024', url: 'https://www.credly.com/go/R8PtRmnL' },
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
              {certifications.map((cert) => {
                const content = (
                  <>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                        {cert.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">{cert.date}</p>
                    </div>
                    {cert.url && <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />}
                  </>
                );
                const className = 'flex items-center justify-between gap-3 p-3 bg-muted/50 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 transition-all group';

                return cert.url ? (
                  <a key={cert.title} href={cert.url} target="_blank" rel="noopener noreferrer" className={className}>
                    {content}
                  </a>
                ) : (
                  <div key={cert.title} className={className}>
                    {content}
                  </div>
                );
              })}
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

          {/* Verified Portfolio Highlights */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-6">Project Highlights</h3>
            <div className="grid grid-cols-2 gap-3">
              {analysisHighlights.map((highlight) => (
                <div key={highlight.label} className="rounded-xl border border-border bg-muted/50 p-4">
                  <p className="text-2xl font-bold text-primary">{highlight.value}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{highlight.label}</p>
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
