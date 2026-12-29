import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, ArrowRight, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { BlogHero } from "@/components/BlogHero";
import { Reveal } from "@/components/Reveal";
import { posts } from "@/lib/blog-data";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Insights & Blog | Sandeep Mineral Industries" },
      { name: "description", content: "Practical industry insights on industrial minerals, particle size, calcium carbonate, barytes, coatings and mineral processing." },
      { property: "og:title", content: "Insights & Blog | Sandeep Mineral Industries" },
      { property: "og:description", content: "Expert articles on industrial minerals and their applications." },
    ],
  }),
  component: Blog,
});

function Blog() {
  const [email, setEmail] = useState("");

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setEmail("");
    toast.success("Thank you for your interest. Newsletter sign-up will be enabled soon.");
  };

  return (
    <>
      <BlogHero />
      <section className="bg-background py-20 md:py-28">
        <div className="container-px grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.06}>
              <article className="card-elegant group flex h-full flex-col p-7 transition-all hover:-translate-y-1.5 hover:shadow-elevated">
                <div className="flex items-center gap-3 text-xs">
                  <span className="rounded-full bg-gold/10 px-3 py-1 font-semibold text-gold">{post.category}</span>
                  <span className="flex items-center gap-1.5 text-muted-foreground"><Calendar className="h-3.5 w-3.5" /> {post.date}</span>
                </div>
                <h2 className="mt-4 text-lg leading-snug">{post.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-gold"
                >
                  Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-navy py-16 md:py-20">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold"><Mail className="h-6 w-6" /></div>
            <h2 className="mt-5 text-2xl text-primary-foreground md:text-3xl">Subscribe to Our Newsletter</h2>
            <p className="mt-3 text-primary-foreground/70">Get the latest mineral insights, product updates and industry news in your inbox.</p>
            <form onSubmit={subscribe} className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row">
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Your email address" className="w-full rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-5 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 outline-none focus:border-gold" />
              <button type="submit" className="rounded-full bg-gold px-7 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-gold-soft">Subscribe</button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
