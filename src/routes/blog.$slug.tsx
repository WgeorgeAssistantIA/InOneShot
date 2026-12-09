import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, ArrowLeft, Download } from "lucide-react";
import { getPost, posts, type BlogPost as BlogPostType } from "@/lib/blog-posts";
import { renderInline } from "@/lib/inline-links";
import { track } from "@vercel/analytics";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) return { meta: [{ title: "Article — InOneShot" }] };
    const canonical = `https://www.inoneshot.fr/blog/${post.slug}`;
    const altPost = post.altLangSlug ? getPost(post.altLangSlug) : undefined;
    const pageTitle = post.seoTitle || `${post.title} — InOneShot`;
    return {
      meta: [
        { title: pageTitle },
        { name: "description", content: post.description },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonical },
        { property: "og:image", content: "https://www.inoneshot.fr/og-image.png" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: "https://www.inoneshot.fr/og-image.png" },
        { property: "article:author", content: post.author },
      ],
      links: [
        { rel: "canonical", href: canonical },
        {
          rel: "alternate",
          hrefLang: post.lang === "fr" ? "fr" : "en",
          href: canonical,
        },
        ...(altPost
          ? [
              {
                rel: "alternate",
                hrefLang: altPost.lang === "fr" ? "fr" : "en",
                href: `https://www.inoneshot.fr/blog/${altPost.slug}`,
              },
              {
                rel: "alternate",
                hrefLang: "x-default",
                href:
                  post.lang === "fr"
                    ? canonical
                    : `https://www.inoneshot.fr/blog/${altPost.slug}`,
              },
            ]
          : [
              {
                rel: "alternate",
                hrefLang: "x-default",
                href: canonical,
              },
            ]),
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.description,
            image: "https://www.inoneshot.fr/og-image.png",
            datePublished: post.date,
            dateModified: post.date,
            inLanguage: post.lang === "fr" ? "fr-FR" : "en-US",
            author: { "@type": "Organization", name: post.author },
            publisher: {
              "@type": "Organization",
              name: "InOneShot",
              logo: {
                "@type": "ImageObject",
                url: "https://www.inoneshot.fr/inoneshot_logo.png",
              },
            },
            mainEntityOfPage: canonical,
            url: canonical,
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-3xl font-bold">Article introuvable</h1>
        <p className="mt-3 text-muted-foreground">Cet article n'existe pas ou a été déplacé.</p>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-2 text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Retour au blog
        </Link>
      </div>
    </main>
  ),
  errorComponent: ({ error, reset }) => (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-3xl font-bold">Une erreur est survenue</h1>
        <p className="mt-3 text-muted-foreground">{error.message}</p>
        <button
          onClick={reset}
          className="mt-6 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Réessayer
        </button>
      </div>
    </main>
  ),
  component: BlogPost,
});

function BlogPost() {
  const { post } = Route.useLoaderData() as { post: BlogPostType };
  const fr = post.lang === "fr";

  return (
    <main className="min-h-screen bg-background text-foreground">
      <article className="mx-auto max-w-2xl px-6 py-16 md:py-24">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> {fr ? "Tous les articles" : "All articles"}
        </Link>

        <header className="mt-8 mb-10">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <time>
              {new Date(post.date).toLocaleDateString(fr ? "fr-FR" : "en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {post.readingTime}{" "}
              {fr ? "min de lecture" : "min read"}
            </span>
            <span>•</span>
            <span>
              {fr ? "Par" : "By"} {post.author}
            </span>
          </div>
          <h1 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>
        </header>

        <div className="space-y-6 text-foreground/90 leading-relaxed">
          {post.content.map((block, i) => {
            if (block.type === "h2")
              return (
                <h2 key={i} className="mt-10 text-2xl font-semibold tracking-tight text-foreground">
                  {block.text}
                </h2>
              );
            if (block.type === "p")
              return (
                <p key={i} className="text-base md:text-lg">
                  {renderInline(block.text)}
                </p>
              );
            return (
              <ul
                key={i}
                className="list-disc space-y-2 pl-6 text-base md:text-lg marker:text-primary"
              >
                {block.items.map((it, j) => (
                  <li key={j}>{it}</li>
                ))}
              </ul>
            );
          })}
        </div>

        {post.related && (
          <div className="mt-12 rounded-xl border border-border/60 bg-muted/40 p-5">
            <Link
              to={post.related.to}
              className="inline-flex items-center gap-2 text-base font-medium text-primary hover:underline"
            >
              {post.related.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}

        <div className="mt-16 rounded-2xl border border-brand/30 bg-gradient-to-br from-brand/10 to-transparent p-8 text-center">
          <h3 className="text-2xl font-bold">
            {fr ? "Prêt à automatiser vos PDF ?" : "Ready to automate your PDFs?"}
          </h3>
          <p className="mt-2 text-muted-foreground">
            {fr
              ? "Essayez InOneShot gratuitement et générez vos documents en un clic."
              : "Try InOneShot for free and generate your documents in one click."}
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:bg-brand-deep"
          >
            <Download className="h-4 w-4" /> {fr ? "Découvrir InOneShot" : "Discover InOneShot"}
          </Link>
          <div className="mt-4">
            <a
              href={`https://play.google.com/store/apps/details?id=com.lafabriknumerique.inoneshot_android&referrer=utm_source%3Dinoneshot_site%26utm_medium%3Dweb%26utm_campaign%3Dblog_${post.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("play_store_download")}
              aria-label={fr ? "Télécharger InOneShot sur Google Play" : "Get InOneShot on Google Play"}
              className="inline-flex items-center justify-center rounded-lg border border-border transition-opacity hover:opacity-90"
            >
              <img
                src={`https://play.google.com/intl/en_us/badges/static/images/badges/${fr ? "fr" : "en"}_badge_web_generic.png`}
                width={200}
                height={60}
                alt={fr ? "Disponible sur Google Play" : "Get it on Google Play"}
                loading="lazy"
                className="h-[52px] w-auto"
              />
            </a>
          </div>
        </div>

        {posts.length > 1 && (
          <div className="mt-16 border-t border-border/60 pt-8">
            <Link to="/blog" className="text-sm text-primary hover:underline">
              {fr ? "← Lire d'autres articles" : "← Read more articles"}
            </Link>
          </div>
        )}
      </article>
    </main>
  );
}
