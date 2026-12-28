import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate } from "@/components/BlogCard";
import { BlogShareBar } from "@/components/pages/BlogShareBar";
import { getBlogPost, getBlogPosts } from "@/lib/catalog";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import type { BlogPost } from "@/lib/types";
import { brand } from "@/theme/tokens";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getBlogPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = await getBlogPost((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/blogs/${p.slug}` }, openGraph: { type: "article", images: [imageUrl(p.cover, 1200, 630)] } };
}

/** KSHM related card: linked card with image, category/date meta and serif title. */
function RelatedCard({ post }: { post: BlogPost }) {
  return (
    <Link
      {...k("BlogDetailPage-desktop.BlogDetailDesktopRelatedCardEl|BlogDetailPage-mobile.BlogDetailMobileRelatedCardEl")}
      href={`/blogs/${post.slug}`}
      className="flex w-[312px] min-w-[312px] snap-start flex-col gap-[20px] rounded-[20px] border border-line bg-card p-[12px_12px_24px] text-[16px] leading-normal text-card shadow-[0_4px_16px_rgba(0,0,0,0.06)] lg:w-[396px] lg:min-w-[396px]"
    >
      <Image
        {...k("BlogDetailPage-desktop.BlogDetailDesktopRelatedCardImageEl|BlogDetailPage-mobile.BlogDetailMobileRelatedCardImageEl")}
        src={imageUrl(post.cover, 740, 418)}
        alt=""
        width={370}
        height={209}
        sizes="(min-width:1024px) 370px, 286px"
        className="block h-[162px] w-full rounded-[12px] bg-sand object-cover lg:h-[209px]"
      />
      <div {...k("BlogDetailPage-desktop.BlogDetailDesktopRelatedCardBodyEl|BlogDetailPage-mobile.BlogDetailMobileRelatedCardBodyEl")} className="flex flex-col gap-[12px] px-[8px]">
        <div {...k("BlogDetailPage-desktop.BlogDetailDesktopRelatedCardMetaEl|BlogDetailPage-mobile.BlogDetailMobileRelatedCardMetaEl")} className="flex items-center gap-[8px]">
          <span
            {...k("BlogDetailPage-desktop.BlogDetailDesktopRelatedCardCategoryEl|BlogDetailPage-mobile.BlogDetailMobileRelatedCardCategoryEl")}
            className="whitespace-nowrap text-[12px] font-[500] leading-[14.4px] text-ink"
          >
            {post.category.toUpperCase()}
          </span>
          <span {...k("BlogDetailPage-desktop.BlogDetailDesktopRelatedCardMetaDotEl|BlogDetailPage-mobile.BlogDetailMobileRelatedCardMetaDotEl")} className="size-[3px] rounded-[50%] bg-ink/20" />
          <span
            {...k("BlogDetailPage-desktop.BlogDetailDesktopRelatedCardDateEl|BlogDetailPage-mobile.BlogDetailMobileRelatedCardDateEl")}
            className="whitespace-nowrap text-[12px] leading-[14.4px] text-muted"
          >
            {formatDate(post.date)}
          </span>
        </div>
        <h3
          {...k("BlogDetailPage-desktop.BlogDetailDesktopRelatedCardTitleEl|BlogDetailPage-mobile.BlogDetailMobileRelatedCardTitleEl")}
          className="w-full font-display text-[24px] font-[500] leading-[28.8px] text-ink lg:text-[28px] lg:leading-[33.6px]"
        >
          {post.title}
        </h3>
      </div>
    </Link>
  );
}

export default async function BlogPostPage({ params }: Params) {
  const post = await getBlogPost((await params).slug);
  if (!post) notFound();
  const related = (await getBlogPosts()).filter((p) => p.slug !== post.slug);
  const url = `${brand.siteUrl}/blogs/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: brand.name },
    image: imageUrl(post.cover, 1200, 630),
  };

  return (
    <div {...k("BlogDetailPage-desktop.BlogDetailDesktopMainEl|BlogDetailPage-mobile.BlogDetailMobileMainEl")} className="min-h-[900px] max-lg:min-h-[844px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div
        {...k("BlogDetailPage-desktop.BlogDetailDesktopShellEl|BlogDetailPage-mobile.BlogDetailMobileShellEl")}
        className="mx-0 flex flex-col items-start px-[20px] pb-[40px] pt-[20px] lg:mx-[80px] lg:max-w-[1280px] lg:items-center lg:gap-[40px] lg:px-0 lg:pb-[40px] lg:pt-[10px]"
      >
        <div
          {...k("BlogDetailPage-desktop.BlogDetailDesktopInnerEl|BlogDetailPage-mobile.BlogDetailMobileInnerEl")}
          className="flex w-full flex-col items-start gap-[24px] lg:max-w-[840px]"
        >
          <div {...k("BlogDetailPage-desktop.BlogDetailDesktopBreadcrumbBarEl|BlogDetailPage-mobile.BlogDetailMobileBreadcrumbBarEl")} className="flex w-full items-center gap-[10px] py-[6px] lg:py-[10px]">
            <nav {...k("BlogDetailPage-desktop.BlogDetailDesktopBreadcrumbNavEl|BlogDetailPage-mobile.BlogDetailMobileBreadcrumbNavEl")} aria-label="Breadcrumb" className="flex w-full items-center gap-[8px]">
              <Link
                {...k("BlogDetailPage-desktop.BlogDetailDesktopBreadcrumbLinkEl|BlogDetailPage-mobile.BlogDetailMobileBreadcrumbLinkEl")}
                href="/blogs"
                className="shrink-0 grow-0 py-[4px] text-[12px] leading-[16.2px] text-muted"
              >
                Blogs
              </Link>
              <span
                {...k("BlogDetailPage-desktop.BlogDetailDesktopBreadcrumbSepEl|BlogDetailPage-mobile.BlogDetailMobileBreadcrumbSepEl")}
                className="shrink-0 grow-0 py-[4px] text-[12px] leading-[16.2px] text-ink"
              >
                /
              </span>
              <span
                {...k("BlogDetailPage-desktop.BlogDetailDesktopBreadcrumbCurrentEl|BlogDetailPage-mobile.BlogDetailMobileBreadcrumbCurrentEl")}
                className="min-w-0 flex-auto overflow-hidden text-ellipsis whitespace-nowrap py-[4px] text-[12px] font-[450] leading-[14.4px] text-ink"
              >
                {post.title}
              </span>
            </nav>
          </div>

          <article
            {...k("BlogDetailPage-desktop.BlogDetailDesktopArticleEl|BlogDetailPage-mobile.BlogDetailMobileArticleEl")}
            className="flex w-full flex-col items-start gap-[28px] lg:gap-[32px]"
          >
            <header {...k("BlogDetailPage-desktop.BlogDetailDesktopHeaderEl|BlogDetailPage-mobile.BlogDetailMobileHeaderEl")} className="flex w-full flex-col items-start gap-[16px]">
              <p {...k("BlogDetailPage-desktop.BlogDetailDesktopCategoryEl|BlogDetailPage-mobile.BlogDetailMobileCategoryEl")} className="w-full text-[12px] font-[500] uppercase leading-[14.4px] text-ink">
                {post.category}
              </p>
              <h1
                {...k("BlogDetailPage-desktop.BlogDetailDesktopTitleEl|BlogDetailPage-mobile.BlogDetailMobileTitleEl")}
                className="w-full font-display text-[32px] font-[500] leading-[38.4px] text-ink lg:text-[40px] lg:leading-[48px]"
              >
                {post.title}
              </h1>
              <div {...k("BlogDetailPage-desktop.BlogDetailDesktopMetaEl|BlogDetailPage-mobile.BlogDetailMobileMetaEl")} className="flex w-full items-center gap-[8px]">
                <span
                  {...k("BlogDetailPage-desktop.BlogDetailDesktopAuthorEl|BlogDetailPage-mobile.BlogDetailMobileAuthorEl")}
                  className="text-[12px] font-[500] leading-[14.4px] text-ink lg:text-[14px] lg:leading-[16.8px]"
                >
                  By {post.author}
                </span>
                <span {...k("BlogDetailPage-desktop.BlogDetailDesktopMetaDotEl|BlogDetailPage-mobile.BlogDetailMobileMetaDotEl")} className="size-[3px] shrink-0 rounded-[50%] bg-ink/20" />
                <time
                  {...k("BlogDetailPage-desktop.BlogDetailDesktopDateEl|BlogDetailPage-mobile.BlogDetailMobileDateEl")}
                  dateTime={post.date}
                  className="whitespace-nowrap text-[14px] leading-[16.8px] text-muted"
                >
                  {formatDate(post.date)}
                </time>
              </div>
            </header>

            <div {...k("BlogDetailPage-desktop.BlogDetailDesktopContentEl|BlogDetailPage-mobile.BlogDetailMobileContentEl")} className="flex w-full flex-col items-start">
              {post.body.map((b, i) => {
                if (b.type === "h3") {
                  return (
                    <h3
                      key={i}
                      className={`w-full text-[16px] font-[500] leading-[120%] text-ink lg:text-[18px] ${i > 0 ? "mt-[28px] lg:mt-[32px]" : ""}`}
                    >
                      {b.text}
                    </h3>
                  );
                }
                if (b.type === "img") {
                  return (
                    <Image
                      key={i}
                      src={imageUrl(b.image, 1680, 700)}
                      alt={b.alt}
                      width={1680}
                      height={700}
                      sizes="(min-width:1024px) 840px, 350px"
                      className={`block h-auto w-full rounded-[12px] bg-sand ${i > 0 ? "mt-[28px] lg:mt-[32px]" : ""}`}
                    />
                  );
                }
                const prev = post.body[i - 1];
                const afterImg = prev && prev.type === "img";
                const afterHead = prev && prev.type === "h3";
                const afterPara = prev && prev.type === "p";
                return (
                  <p
                    key={i}
                    className={`w-full text-[16px] leading-[145%] text-ink lg:text-[18px] ${afterImg ? "mt-[28px] lg:mt-[32px]" : afterHead ? "mt-[16px]" : afterPara ? "mt-[16px]" : ""}`}
                  >
                    {i === 0 ? <em>{b.text}</em> : b.text}
                  </p>
                );
              })}
            </div>

            <BlogShareBar url={url} title={post.title} />
          </article>
        </div>

        {related.length > 0 && (
          <section
            {...k("BlogDetailPage-desktop.BlogDetailDesktopRelatedSectionEl|BlogDetailPage-mobile.BlogDetailMobileRelatedSectionEl")}
            aria-labelledby="related-title"
            className="flex w-full flex-col gap-[24px] lg:w-[calc(100vw-60px)] lg:gap-[32px]"
          >
            <div {...k("BlogDetailPage-desktop.BlogDetailDesktopRelatedHeaderWrapEl|BlogDetailPage-mobile.BlogDetailMobileRelatedHeaderWrapEl")} className="flex w-full flex-col gap-[24px]">
              <div {...k("BlogDetailPage-desktop.BlogDetailDesktopRelatedDividerEl|BlogDetailPage-mobile.BlogDetailMobileRelatedDividerEl")} className="w-full border-t border-dashed border-ink/20" />
              <h2
                id="related-title"
                {...k("BlogDetailPage-desktop.BlogDetailDesktopRelatedHeadingEl|BlogDetailPage-mobile.BlogDetailMobileRelatedHeadingEl")}
                className="w-full text-[28px] font-[450] leading-[33.6px] text-ink lg:text-[32px] lg:leading-[38.4px]"
              >
                Related Articles
              </h2>
            </div>
            <div
              {...k("BlogDetailPage-desktop.BlogDetailDesktopRelatedScrollerEl|BlogDetailPage-mobile.BlogDetailMobileRelatedScrollerEl")}
              className="-mr-[20px] flex snap-x snap-mandatory gap-[16px] overflow-x-auto pb-[4px] lg:mr-0"
            >
              {related.map((p) => (
                <RelatedCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
