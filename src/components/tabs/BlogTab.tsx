import { Clock, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: 'Detecting Deepfake Audio: A Technical Deep Dive',
    excerpt: 'Exploring the ML/DL techniques used to identify AI-generated synthetic voices and protect against audio manipulation.',
    date: 'Coming Soon',
    readTime: '8 min read',
    category: 'Deep Learning',
  },
  {
    title: 'Deploying ML Models to Production',
    excerpt: 'Best practices for taking your machine learning models from Jupyter notebooks to scalable production environments.',
    date: 'Coming Soon',
    readTime: '6 min read',
    category: 'MLOps',
  },
  {
    title: 'Machine Learning Best Practices for 2024',
    excerpt: 'Essential tips and techniques for building robust, maintainable, and effective machine learning systems.',
    date: 'Coming Soon',
    readTime: '10 min read',
    category: 'Best Practices',
  },
];

const BlogTab = () => {
  return (
    <div className="animate-fade-in-up">
      <h2 className="section-title mb-8">Blog</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post, index) => (
          <article 
            key={post.title}
            className="bg-muted/50 rounded-2xl border border-border overflow-hidden hover:border-primary/30 transition-all group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Image Placeholder */}
            <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-5xl font-bold text-primary/20">VK</span>
              </div>
              <span className="absolute top-3 left-3 badge badge-primary text-xs">
                {post.category}
              </span>
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                <span>{post.date}</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {post.readTime}
                </span>
              </div>

              <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                {post.title}
              </h3>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {post.excerpt}
              </p>

              <button className="flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all">
                Read More
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Coming Soon Note */}
      <div className="mt-8 p-6 bg-muted/50 rounded-2xl border border-border text-center">
        <p className="text-muted-foreground">
          🚀 Blog posts coming soon! Stay tuned for insights on Data Science and Machine Learning.
        </p>
      </div>
    </div>
  );
};

export default BlogTab;