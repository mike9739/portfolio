import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { StarBackground } from "../components/StarBackground";
import { getAllPosts, formatDate } from "../lib/posts";

export const Blog = () => {
  const posts = getAllPosts();

  return (
    <section className="min-h-screen pt-32 pb-24 px-4 relative bg-background text-foreground">
      <StarBackground />
      <div className="container mx-auto max-w-4xl relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to portfolio
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          <span className="text-primary">Blog</span>
        </h1>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Thoughts on backend engineering, architecture, and lessons learned building software.
        </p>

        {posts.length === 0 ? (
          <p className="text-center text-muted-foreground">
            No posts yet — check back soon!
          </p>
        ) : (
          <div className="grid gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="gradient-border p-6 card-hover text-left block"
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(post.date)}</span>
                </div>
                <h2 className="text-xl font-bold mb-2">{post.title}</h2>
                {post.excerpt && (
                  <p className="text-muted-foreground text-sm mb-4">
                    {post.excerpt}
                  </p>
                )}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs font-medium rounded-full bg-primary/20 text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-primary inline-flex items-center gap-1 text-sm shrink-0">
                    Read <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
