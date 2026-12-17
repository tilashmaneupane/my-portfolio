import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CornerCrosshairs } from '../components/CornerCrosshairs';
import { BlogCoverImage } from '../components/BlogCoverImage';
import { renderBlogInlineText } from '../components/BlogInlineText';
import { ShareButtons } from '../components/ShareButtons';
import { BlogPost, BlogTopic, blogs, blogTopics } from '../data/blogs';
import { useRouteSeo } from '../hooks/useRouteSeo';

const BLOG_BREADCRUMBS = [
  { name: 'Home', url: 'https://tilashmaneupane.com.np/' },
  { name: 'Blog', url: 'https://tilashmaneupane.com.np/blog' },
];

const BLOG_POSTING_SCRIPT_ID = 'blog-posting-jsonld';

function syncBlogPostingSchema(post: BlogPost | null) {
  const existing = document.getElementById(BLOG_POSTING_SCRIPT_ID);
  if (!post) {
    existing?.remove();
    return;
  }

  const slug = post.slug ?? post.id;
  const articleUrl = `https://tilashmaneupane.com.np/blog?post=${encodeURIComponent(slug)}`;
  const imageUrl = post.coverImage
    ? `https://tilashmaneupane.com.np${post.coverImage}`
    : 'https://tilashmaneupane.com.np/images/achievements/she-codes.jpg';

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.isoDate ?? post.date,
    dateModified: post.isoDate ?? post.date,
    articleSection: post.topic,
    image: imageUrl,
    url: articleUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    author: {
      '@type': 'Person',
      name: 'Tilashma Neupane',
      url: 'https://tilashmaneupane.com.np/',
    },
    publisher: {
      '@type': 'Person',
      name: 'Tilashma Neupane',
      url: 'https://tilashmaneupane.com.np/',
    },
  };

  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = BLOG_POSTING_SCRIPT_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

function BlogReaderView({ post, onBack }: { post: BlogPost; onBack: () => void }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [post.id]);

  const shareId = post.slug ?? post.id;

  return (
    <article id={post.id} className="py-12 md:py-16 bg-surface">
      <div className="max-w-3xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-md">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to All Articles</span>
          </button>
          <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
            {post.date} // {post.readTime}
          </span>
        </div>

        <header className="flex flex-col gap-gutter-md">
          <span className="self-start font-label text-label-sm text-on-primary-container bg-primary-container border border-primary px-gutter-sm py-gutter-xs">
            {post.topic.toUpperCase()}
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            {post.title}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant">{post.lead}</p>
          <ShareButtons
            type="blog"
            id={shareId}
            title={post.title}
            description={post.excerpt}
          />
        </header>

        <BlogCoverImage
          src={post.coverImage}
          alt={post.title}
          topic={post.topic}
          title={post.title}
          variant="reader"
        />

        <div className="flex flex-col gap-gutter-lg border-t border-outline-variant pt-gutter-lg font-body text-body-md text-on-surface leading-relaxed">
          {post.sections.map((section, idx) => (
            <section key={idx} className="flex flex-col gap-gutter-md">
              {section.heading && (
                <h2 className="font-headline text-headline-md text-on-surface pt-gutter-sm">
                  {section.heading}
                </h2>
              )}

              {section.paragraph && (
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  {renderBlogInlineText(section.paragraph)}
                </p>
              )}

              {section.paragraphs?.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="font-body text-body-md text-on-surface-variant leading-relaxed"
                >
                  {renderBlogInlineText(para)}
                </p>
              ))}

              {section.quote && (
                <blockquote className="border-l-2 border-primary bg-surface-canvas px-gutter-lg py-gutter-md font-body text-body-lg italic text-on-surface">
                  {renderBlogInlineText(section.quote)}
                </blockquote>
              )}

              {section.code && (
                <pre className="bg-surface-canvas border border-outline-variant p-gutter-md font-label text-label-sm text-on-surface overflow-x-auto">
                  {section.code}
                </pre>
              )}

              {section.bullets && (
                <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-sm text-on-surface-variant leading-relaxed">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{renderBlogInlineText(bullet)}</li>
                  ))}
                </ul>
              )}

              {section.orderedList && (
                <ol className="list-decimal pl-gutter-lg flex flex-col gap-gutter-sm text-on-surface-variant leading-relaxed">
                  {section.orderedList.map((item, oIdx) => (
                    <li key={oIdx}>{renderBlogInlineText(item)}</li>
                  ))}
                </ol>
              )}

              {section.afterParagraphs?.map((para, aIdx) => (
                <p
                  key={aIdx}
                  className="font-body text-body-md text-on-surface-variant leading-relaxed"
                >
                  {renderBlogInlineText(para)}
                </p>
              ))}
            </section>
          ))}
        </div>

        <footer className="border-t border-outline-variant pt-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
          <ShareButtons
            type="blog"
            id={shareId}
            title={post.title}
            description={post.excerpt}
          />
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change cursor-pointer"
          >
            &lt;- All Articles
          </button>
        </footer>
      </div>
    </article>
  );
}

export function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTopic, setActiveTopic] = useState<'all' | BlogTopic>('all');

  const selectedPostId = searchParams.get('post');
  const activePost = useMemo(
    () =>
      selectedPostId
        ? blogs.find((p) => p.slug === selectedPostId || p.id === selectedPostId) ?? null
        : null,
    [selectedPostId]
  );

  const activeBreadcrumbs = useMemo(() => {
    if (!activePost) return BLOG_BREADCRUMBS;
    const slug = activePost.slug ?? activePost.id;
    return [
      ...BLOG_BREADCRUMBS,
      {
        name: activePost.title,
        url: `https://tilashmaneupane.com.np/blog?post=${encodeURIComponent(slug)}`,
      },
    ];
  }, [activePost]);

  useRouteSeo({
    title: activePost
      ? `${activePost.title} — Tilashma Neupane`
      : 'Technical Blog — Tilashma Neupane',
    canonicalUrl: activePost
      ? `https://tilashmaneupane.com.np/blog?post=${encodeURIComponent(activePost.slug ?? activePost.id)}`
      : 'https://tilashmaneupane.com.np/blog',
    description: activePost
      ? activePost.excerpt
      : 'Technical blog and write-ups by Tilashma Neupane covering case studies, cybersecurity, isolated Linux labs, AppSec hardening, and web development.',
    breadcrumbs: activeBreadcrumbs,
  });

  useEffect(() => {
    syncBlogPostingSchema(activePost);
    return () => {
      document.getElementById(BLOG_POSTING_SCRIPT_ID)?.remove();
    };
  }, [activePost]);

  const availableTopics = useMemo(
    () =>
      blogTopics.filter(
        (topic) => topic === 'all' || blogs.some((post) => post.topic === topic)
      ),
    []
  );

  const featuredPost = useMemo(
    () => (blogs.length > 1 ? blogs.find((p) => p.featured) ?? null : null),
    []
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogs.filter((post) => {
      const topicMatch = activeTopic === 'all' || post.topic === activeTopic;
      if (!topicMatch) return false;
      if (!q) return true;
      const haystack = `${post.searchKeywords} ${post.title} ${post.excerpt} ${post.topic}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeTopic, searchQuery]);

  const countLabel = `${String(filteredPosts.length).padStart(2, '0')} ARTICLE${filteredPosts.length === 1 ? '' : 'S'} INDEXED`;

  const openPost = (post: BlogPost) => {
    setSearchParams({ post: post.slug ?? post.id });
  };

  const closePost = () => {
    setSearchParams({});
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />

      <main id="top" className="flex-1">
        {activePost ? (
          <BlogReaderView post={activePost} onBack={closePost} />
        ) : (
          <div>
            {/* Page Header + Search & Topic Tags */}
            <section className="tactical-grid-bg border-b border-outline-variant py-12 md:py-16">
              <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-lg">
                <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                  <Link
                    to="/"
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_back
                    </span>
                    <span>Back to Portfolio</span>
                  </Link>
                  <span className="font-label text-label-md text-on-primary-container bg-primary-container border border-primary px-gutter-sm py-gutter-xs tabular-nums">
                    {countLabel}
                  </span>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-primary">
                    // TECHNICAL BLOG
                  </span>
                  <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
                    Technical Blog &amp; Write-ups
                  </h1>
                  <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
                    Case studies, engineering logs, and field notes on building desktop software,
                    isolated Linux labs, and full-stack systems.
                  </p>
                </div>

                {/* Search Bar + Topic Tag Filters */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md pt-gutter-xs">
                  <div className="relative w-full lg:max-w-sm">
                    <span
                      className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    >
                      search
                    </span>
                    <input
                      type="search"
                      aria-label="Search articles"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search write-ups, topics, or case studies..."
                      className="w-full pl-10 pr-gutter-md py-gutter-sm bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-variant font-body text-body-md rounded-none focus:border-primary focus:ring-0 focus:outline-none transition-colors duration-state-change"
                    />
                  </div>

                  <div
                    role="tablist"
                    aria-label="Blog topic tags"
                    className="inline-flex flex-wrap border border-outline-variant bg-surface p-gutter-xs gap-gutter-xs"
                  >
                    {availableTopics.map((topic) => {
                      const active = activeTopic === topic;
                      return (
                        <button
                          key={topic}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setActiveTopic(topic)}
                          className={`px-gutter-sm md:px-gutter-md py-gutter-sm transition-colors duration-state-change cursor-pointer ${
                            active
                              ? 'bg-secondary text-on-secondary'
                              : 'bg-surface text-on-surface-variant hover:text-on-surface'
                          }`}
                        >
                          <span className="font-label text-label-md">
                            {topic === 'all' ? 'All' : topic}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* Featured Post Banner (only when a featured post exists among multiple posts) */}
            {featuredPost && (
              <section className="py-12 border-b border-outline-variant bg-surface">
                <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl">
                  <article className="relative bg-surface-canvas border border-primary p-gutter-lg md:p-gutter-xl rounded-none flex flex-col gap-gutter-md">
                    <CornerCrosshairs variant="primary" size="lg" />

                    <div className="flex flex-wrap items-center gap-gutter-sm">
                      <span className="font-label text-label-sm text-on-primary bg-primary px-gutter-sm py-gutter-xs">
                        FEATURED POST
                      </span>
                      <span className="font-label text-label-sm text-on-primary-container bg-primary-container px-gutter-sm py-gutter-xs">
                        {featuredPost.topic.toUpperCase()}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                        {featuredPost.date} // {featuredPost.readTime}
                      </span>
                    </div>

                    <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                      {featuredPost.title}
                    </h2>

                    <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                      {featuredPost.excerpt}
                    </p>

                    <div className="pt-gutter-xs flex flex-wrap items-center justify-between gap-gutter-md">
                      <button
                        type="button"
                        onClick={() => openPost(featuredPost)}
                        className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 bg-primary text-on-primary hover:bg-primary-hover rounded-sm transition-colors duration-state-change cursor-pointer"
                      >
                        <span className="font-label text-label-lg">Read Article -&gt;</span>
                      </button>
                      <ShareButtons
                        type="blog"
                        id={featuredPost.slug ?? featuredPost.id}
                        title={featuredPost.title}
                        description={featuredPost.excerpt}
                      />
                    </div>
                  </article>
                </div>
              </section>
            )}

            {/* Article Cards Grid or Clean Empty State */}
            <section className="py-section bg-surface-canvas">
              <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-lg">
                {blogs.length === 0 ? (
                  <article className="relative bg-surface border border-outline-variant p-gutter-lg md:p-gutter-xl rounded-none flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
                    <CornerCrosshairs variant="primary" size="md" />

                    <div className="flex flex-col gap-gutter-sm">
                      <span className="self-start inline-flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs bg-primary-container text-on-primary-container border border-primary rounded-sm font-label text-label-sm">
                        <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
                        [ LOG: EMPTY ]
                      </span>
                      <h2 className="font-headline text-headline-sm text-on-surface">
                        No write-ups published yet
                      </h2>
                      <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                        Security notes &amp; technical articles coming soon.
                      </p>
                    </div>

                    <Link
                      to="/"
                      className="self-start md:self-center shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-primary text-on-primary hover:bg-primary-hover rounded-sm transition-colors duration-state-change"
                    >
                      <span className="font-label text-label-lg">Back to Portfolio -&gt;</span>
                    </Link>
                  </article>
                ) : filteredPosts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
                    {filteredPosts.map((post) => (
                      <article
                        key={post.id}
                        id={post.id}
                        tabIndex={0}
                        role="button"
                        onClick={() => openPost(post)}
                        onKeyDown={(e) => {
                          if ((e.target as HTMLElement).closest('button, a')) return;
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            openPost(post);
                          }
                        }}
                        className="group relative h-full bg-surface border border-outline-variant rounded-none flex flex-col justify-between hover:border-primary transition-colors duration-state-change cursor-pointer"
                      >
                        <CornerCrosshairs variant="secondary" size="sm" allCorners={false} zIndex />

                        <div className="flex flex-col flex-1">
                          <BlogCoverImage
                            src={post.coverImage}
                            alt={post.title}
                            topic={post.topic}
                            title={post.title}
                            variant="card"
                          />

                          <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                            <header className="flex flex-col gap-gutter-sm">
                              <div className="flex items-center justify-between gap-gutter-sm">
                                <span className="font-label text-label-sm text-on-primary-container bg-primary-container border border-primary px-gutter-sm py-gutter-xs">
                                  {post.topic.toUpperCase()}
                                </span>
                                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                                  {post.readTime}
                                </span>
                              </div>
                              <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                                {post.date}
                              </span>
                              <h2 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors duration-state-change">
                                {post.title}
                              </h2>
                            </header>
                            <p className="font-body text-body-md text-on-surface-variant">
                              {post.excerpt}
                            </p>
                            <span className="font-label text-label-md text-primary mt-auto pt-gutter-xs">
                              Read Article -&gt;
                            </span>
                          </div>
                        </div>

                        <div className="px-gutter-lg py-gutter-md border-t border-outline-variant">
                          <ShareButtons
                            type="blog"
                            id={post.slug ?? post.id}
                            title={post.title}
                            description={post.excerpt}
                          />
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="font-label text-label-md text-on-surface-variant border border-outline-variant bg-surface p-gutter-lg text-center">
                    [0 RESULTS] No articles match your current filter or search query.
                  </p>
                )}
              </div>
            </section>
          </div>
        )}
      </main>

      <Footer variant="compact" />
    </div>
  );
}
