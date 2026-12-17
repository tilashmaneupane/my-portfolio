import { Link } from 'react-router-dom';
import { CornerCrosshairs } from './CornerCrosshairs';
import { BlogCoverImage } from './BlogCoverImage';
import { ShareButtons } from './ShareButtons';
import { blogs } from '../data/blogs';

export function BlogPreviewSection() {
  const previewPosts = blogs.slice(0, 3);

  return (
    <section id="blog" className="py-section border-b border-outline-variant bg-surface">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-primary">
              03 // BLOG
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Technical Blog &amp; Write-ups
            </h2>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm bg-surface text-on-surface border border-outline-variant hover:border-primary hover:text-primary rounded-sm transition-colors duration-state-change self-start md:self-auto"
          >
            <span className="font-label text-label-md">Open Blog -&gt;</span>
          </Link>
        </div>

        {previewPosts.length === 0 ? (
          <article className="relative bg-surface-canvas border border-outline-variant p-gutter-lg md:p-gutter-xl rounded-none flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            <CornerCrosshairs variant="secondary" size="sm" />

            <div className="flex flex-col gap-gutter-sm">
              <span className="self-start font-label text-label-sm text-on-primary-container bg-primary-container border border-primary px-gutter-sm py-gutter-xs">
                [ LOG: EMPTY ]
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                No write-ups published yet
              </h3>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                Security notes &amp; technical articles coming soon.
              </p>
            </div>

            <Link
              to="/blog"
              className="self-start md:self-center shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm bg-surface text-primary border border-primary hover:bg-primary-container rounded-sm transition-colors duration-state-change"
            >
              <span className="font-label text-label-md">View Blog Page -&gt;</span>
            </Link>
          </article>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {previewPosts.map((post) => {
              const slug = post.slug ?? post.id;

              return (
                <article
                  key={post.id}
                  className="group relative h-full bg-surface-canvas border border-outline-variant rounded-none flex flex-col justify-between hover:border-primary transition-colors duration-state-change ease-state-change"
                >
                  <Link to={`/blog?post=${slug}`} className="flex flex-col flex-1">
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
                          <span className="font-label text-label-sm text-on-primary-container bg-primary-container px-gutter-sm py-gutter-xs">
                            {post.topic.toUpperCase()}
                          </span>
                          <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                            {post.readTime}
                          </span>
                        </div>
                        <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                          {post.date}
                        </span>
                        <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors duration-state-change">
                          {post.title}
                        </h3>
                      </header>
                      <p className="font-body text-body-md text-on-surface-variant">{post.excerpt}</p>
                      <span className="font-label text-label-md text-primary mt-auto pt-gutter-xs">
                        Read Article -&gt;
                      </span>
                    </div>
                  </Link>

                  <div className="px-gutter-lg py-gutter-md border-t border-outline-variant">
                    <ShareButtons
                      type="blog"
                      id={slug}
                      title={post.title}
                      description={post.excerpt}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
