import { Clock, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: 'Detecting Deepfake Audio: A Technical Deep Dive',
    excerpt: 'Exploring the ML/DL techniques used to identify AI-generated synthetic voices and protect against audio manipulation.',
    date: 'Coming Soon',
    readTime: '8 min read',
    category: 'Deep Learning',
    gradient: 'from-primary to-secondary',
  },
  {
    title: 'Deploying ML Models to Production',
    excerpt: 'Best practices for taking your machine learning models from Jupyter notebooks to scalable production environments.',
    date: 'Coming Soon',
    readTime: '6 min read',
    category: 'MLOps',
    gradient: 'from-secondary to-neon-pink',
  },
  {
    title: 'Machine Learning Best Practices for 2024',
    excerpt: 'Essential tips and techniques for building robust, maintainable, and effective machine learning systems.',
    date: 'Coming Soon',
    readTime: '10 min read',
    category: 'Best Practices',
    gradient: 'from-neon-pink to-primary',
  },
];

const Blog = () => {
  return (
    <section id="blog" className="section-wrapper relative">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 glass rounded-full text-sm font-medium text-primary border border-primary/30 mb-4">
            Insights
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient mb-4">
            Latest Articles
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={post.title}
              className="group relative"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="glass-strong rounded-2xl overflow-hidden border border-glass-border/50 h-full flex flex-col transition-all duration-500 hover:border-transparent hover:-translate-y-2">
                {/* Gradient border on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${post.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl`} />
                <div className="absolute inset-[1px] rounded-2xl bg-card -z-10" />

                {/* Image Placeholder */}
                <div className={`h-48 bg-gradient-to-br ${post.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-grid-pattern bg-[size:20px_20px] opacity-30" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl font-display font-bold text-background/20">VK</span>
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 glass-strong rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-display font-semibold text-foreground mb-3 group-hover:text-gradient transition-all line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-6 flex-grow line-clamp-3">
                    {post.excerpt}
                  </p>

                  <button className="flex items-center gap-2 text-sm font-medium text-primary hover:gap-4 transition-all">
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
