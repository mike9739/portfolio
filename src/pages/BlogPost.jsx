import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Calendar } from "lucide-react";
import { StarBackground } from "../components/StarBackground";
import { NotFound } from "./NotFound";
import { getPostBySlug, formatDate } from "../lib/posts";

export const BlogPost = () => {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return <NotFound />;
  }

  return (
    <section className="min-h-screen pt-32 pb-24 px-4 relative bg-background text-foreground">
      <StarBackground />
      <div className="container mx-auto max-w-3xl relative z-10">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to blog
        </Link>

        <div className="text-left">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(post.date)}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs font-medium rounded-full bg-primary/20 text-secondary-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          <article className="blog-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </article>
        </div>
      </div>
    </section>
  );
};
