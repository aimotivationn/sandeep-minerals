import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getBlogPost, posts } from "@/lib/blog-data";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Article not found | Sandeep Mineral Industries" }, { name: "robots", content: "noindex" }] };
    const post = loaderData.post;
    const description = post.excerpt;
    return {
      meta: [
        { title: `${post.title} | Sandeep Mineral Industries` },
        { name: "description", content: description },
        { property: "og:title", content: post.title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/blog/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description,
          datePublished: post.date,
          author: { "@type": "Organization", name: "Sandeep Mineral Industries" },
          publisher: { "@type": "Organization", name: "Sandeep Mineral Industries" },
          mainEntityOfPage: `/blog/${params.slug}`,
        }),
      }],
    };
  },
  errorComponent: ({ reset }) => {
    const router = useRouter();
    return (
      <div className="container-px py-28 text-center">
        <h1 className="text-2xl">Unable to load this article</h1>
        <p className="mt-3 text-muted-foreground">Please try again. If the problem continues, return to the insights page.</p>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Try again
        </button>
      </div>
    );
  },
  notFoundComponent: () => (
    <div className="container-px py-28 text-center">
      <h1 className="text-3xl">Article not found</h1>
      <p className="mt-3 text-muted-foreground">This article may have moved or the link may be incorrect.</p>
      <Link to="/blog" className="mt-6 inline-flex items-center gap-2 text-gold"><ArrowLeft className="h-4 w-4" /> Back to all articles</Link>
    </div>
  ),
  component: BlogArticle,
});

function BlogArticle() {
  const { post } = Route.useLoaderData();
  const related = posts.filter((item) => item.slug !== post.slug && item.category === post.category).slice(0, 2);
  const recommendations = related.length ? related : posts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <>
      <PageHero eyebrow={post.category} crumb="Insights" title={post.title} subtitle={post.excerpt} />
      <article className="bg-background py-14 md:py-20">
        <div className="container-px">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div>
              <div className="mb-8 flex flex-wrap items-center gap-4 border-b border-border pb-6 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4 text-gold" /> {post.date}</span>
                <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-gold" /> 4–6 min read</span>
                <span className="rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">{post.category}</span>
              </div>
              <p className="text-lg leading-8 text-foreground">{post.intro}</p>
              <div className="mt-10 space-y-10">
                {post.sections.map((section, index) => (
                  <Reveal key={section.heading} delay={index * 0.04}>
                    <section>
                      <h2 className="text-2xl md:text-3xl">{section.heading}</h2>
                      <div className="mt-4 space-y-4 text-base leading-8 text-muted-foreground">
                        {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      </div>
                      {section.bullets && (
                        <ul className="mt-5 space-y-3">
                          {section.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-3 text-sm leading-6 text-foreground">
                              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold" /> {bullet}
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  </Reveal>
                ))}
              </div>
              <div className="mt-12 rounded-2xl border border-gold/25 bg-muted p-7 md:p-8">
                <span className="eyebrow">Key takeaway</span>
                <p className="mt-3 text-lg leading-7 text-foreground">{post.takeaway}</p>
              </div>
              <Link to="/blog" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-gold">
                <ArrowLeft className="h-4 w-4" /> Back to all articles
              </Link>
            </div>
            <aside className="h-fit rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-28">
              <span className="eyebrow">About SMI</span>
              <h2 className="mt-3 text-xl">Industrial mineral knowledge, made practical.</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">Sandeep Mineral Industries processes industrial minerals for manufacturers across a range of applications. Talk to our team about grades, specifications and supply requirements.</p>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-secondary-foreground hover:bg-gold-soft">
                Contact our team <ArrowRight className="h-4 w-4" />
              </Link>
            </aside>
          </div>
        </div>
      </article>
      <section className="bg-muted py-16 md:py-20">
        <div className="container-px">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><span className="eyebrow">Keep exploring</span><h2 className="mt-3 text-2xl md:text-3xl">Related articles</h2></div>
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold">All insights <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {recommendations.map((item) => (
              <Link key={item.slug} to="/blog/$slug" params={{ slug: item.slug }} className="card-elegant group p-7 transition-all hover:-translate-y-1 hover:shadow-elevated">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold">{item.category} · {item.date}</span>
                <h3 className="mt-3 text-xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy group-hover:text-gold">Read article <ArrowRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
