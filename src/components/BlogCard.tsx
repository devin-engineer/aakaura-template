import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { imageUrl } from "@/lib/format";
import { k } from "@/lib/parity";
import type { BlogPost } from "@/lib/types";

export function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

const meta = "flex items-center gap-[8px]";
const category = "whitespace-nowrap text-[12px] font-[500] leading-[14.4px] text-ink";
const dot = "size-[3px] shrink-0 rounded-[50%] bg-ink/20";
const date = "whitespace-nowrap text-[12px] leading-[14.4px] text-muted";
const readMore =
  "mt-auto inline-flex min-h-[40px] shrink-0 grow-0 items-center justify-center gap-[8px] self-start rounded-[24px] border-[0.7px] border-ink bg-card p-[10px_20px_10px_24px] text-[16px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const readMoreLabel = "whitespace-nowrap text-[14px] font-[500] leading-[16.8px] text-ink";
const readMoreIcon = "flex shrink-0 items-center justify-center";

/** KSHM blog list card (desktop + mobile trees share one markup; mobile adds the aspect-ratio box). */
export function BlogCard({ post, headingLevel = "h2" }: { post: BlogPost; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article
      {...k("BlogCard-desktop.BlogCardDesktopArticleEl|BlogCard-mobile.BlogCardMobileArticleEl")}
      className="flex h-full min-w-0 flex-col items-stretch overflow-hidden rounded-[20px] border border-line bg-card p-[12px_12px_24px] shadow-[0_4px_16px_rgba(0,0,0,0.06)] max-lg:aspect-[350/513.38] max-lg:h-auto"
    >
      <div {...k("BlogCard-desktop.BlogCardDesktopInnerEl|BlogCard-mobile.BlogCardMobileInnerEl")} className="flex min-h-0 min-w-0 flex-auto flex-col items-stretch gap-[20px]">
        <Link
          {...k("BlogCard-desktop.BlogCardDesktopImageLinkEl|BlogCard-mobile.BlogCardMobileImageLinkEl")}
          href={`/blogs/${post.slug}`}
          aria-label={post.title}
          tabIndex={-1}
          className="relative block aspect-[372/209.25] shrink-0 grow-0 overflow-hidden rounded-[12px] bg-sand max-lg:aspect-[326/183.38]"
        >
          <Image src={imageUrl(post.cover, 800, 450)} alt="" fill sizes="(min-width:1024px) 424px, 324px" className="object-cover" />
        </Link>
        <div {...k("BlogCard-desktop.BlogCardDesktopBodyEl|BlogCard-mobile.BlogCardMobileBodyEl")} className="flex min-h-0 flex-auto flex-col items-stretch gap-[10px] px-[8px]">
          <div {...k("BlogCard-desktop.BlogCardDesktopContentEl|BlogCard-mobile.BlogCardMobileContentEl")} className="flex min-h-0 flex-auto flex-col items-stretch gap-[12px]">
            <div {...k("BlogCard-desktop.BlogCardDesktopMetaEl|BlogCard-mobile.BlogCardMobileMetaEl")} className={meta}>
              <span {...k("BlogCard-desktop.BlogCardDesktopCategoryEl|BlogCard-mobile.BlogCardMobileCategoryEl")} className={category}>
                {post.category.toUpperCase()}
              </span>
              <span {...k("BlogCard-desktop.BlogCardDesktopMetaDotEl|BlogCard-mobile.BlogCardMobileMetaDotEl")} className={dot} />
              <time {...k("BlogCard-desktop.BlogCardDesktopDateEl|BlogCard-mobile.BlogCardMobileDateEl")} dateTime={post.date} className={date}>
                {formatDate(post.date)}
              </time>
            </div>
            <div {...k("BlogCard-desktop.BlogCardDesktopCopyBlockEl|BlogCard-mobile.BlogCardMobileCopyBlockEl")} className="flex min-h-0 flex-auto flex-col items-start gap-[24px]">
              <div {...k("BlogCard-desktop.BlogCardDesktopTextBlockEl|BlogCard-mobile.BlogCardMobileTextBlockEl")} className="flex min-h-0 flex-auto flex-col items-start gap-[16px] overflow-hidden">
                <Link {...k("BlogCard-desktop.BlogCardDesktopTitleLinkEl|BlogCard-mobile.BlogCardMobileTitleLinkEl")} href={`/blogs/${post.slug}`} className="text-[16px] leading-normal text-ink">
                  <H {...k("BlogCard-desktop.BlogCardDesktopTitleEl|BlogCard-mobile.BlogCardMobileTitleEl")} className="w-full font-display text-[28px] font-[500] leading-[33.6px] text-ink">
                    {post.title}
                  </H>
                </Link>
                <p {...k("BlogCard-desktop.BlogCardDesktopExcerptEl|BlogCard-mobile.BlogCardMobileExcerptEl")} className="w-full text-[16px] leading-[21.6px] text-muted">
                  {post.excerpt}
                </p>
              </div>
              <Link {...k("BlogCard-desktop.BlogCardDesktopReadMoreEl|BlogCard-mobile.BlogCardMobileReadMoreEl")} href={`/blogs/${post.slug}`} aria-label={`Read more: ${post.title}`} className={readMore}>
                <span {...k("BlogCard-desktop.BlogCardDesktopReadMoreLabelEl|BlogCard-mobile.BlogCardMobileReadMoreLabelEl")} className={readMoreLabel}>
                  Read More
                </span>
                <span {...k("BlogCard-desktop.BlogCardDesktopReadMoreIconEl|BlogCard-mobile.BlogCardMobileReadMoreIconEl")} className={readMoreIcon}>
                  <ArrowRight size={16} strokeWidth={2} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/** KSHM featured blog card (desktop list, first post): image left 57.21%, copy right. */
export function BlogCardFeatured({ post }: { post: BlogPost }) {
  return (
    <article
      {...k("BlogCardFeatured-desktop.BlogCardFeaturedArticleEl")}
      className="flex w-full flex-col items-stretch overflow-hidden rounded-[20px] border border-line bg-card p-[20px_0_20px_20px] shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
    >
      <div {...k("BlogCardFeatured-desktop.BlogCardFeaturedRowEl")} className="flex flex-auto items-stretch gap-0">
        <Link
          {...k("BlogCardFeatured-desktop.BlogCardFeaturedImageLinkEl")}
          href={`/blogs/${post.slug}`}
          aria-label={post.title}
          tabIndex={-1}
          className="relative block aspect-[698/393] w-[57.21%] shrink-0 grow-0 self-center overflow-hidden rounded-[12px] bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Image src={imageUrl(post.cover, 1400, 788)} alt="" fill sizes="(min-width:1024px) 777px, 100vw" className="object-cover" />
        </Link>
        <div {...k("BlogCardFeatured-desktop.BlogCardFeaturedContentColEl")} className="flex min-w-0 flex-1 flex-col items-start self-stretch px-[30px] py-[12px]">
          <div {...k("BlogCardFeatured-desktop.BlogCardFeaturedContentInnerEl")} className="flex flex-auto flex-col items-start gap-[42px]">
            <div {...k("BlogCardFeatured-desktop.BlogCardFeaturedTopStackEl")} className="flex flex-auto flex-col items-start gap-[14px] overflow-hidden">
              <div {...k("BlogCardFeatured-desktop.BlogCardFeaturedMetaEl")} className={meta}>
                <span {...k("BlogCardFeatured-desktop.BlogCardFeaturedCategoryEl")} className={category}>
                  {post.category}
                </span>
                <span {...k("BlogCardFeatured-desktop.BlogCardFeaturedMetaDotEl")} className={dot} />
                <time {...k("BlogCardFeatured-desktop.BlogCardFeaturedDateEl")} dateTime={post.date} className={date}>
                  {formatDate(post.date)}
                </time>
              </div>
              <div {...k("BlogCardFeatured-desktop.BlogCardFeaturedTextBlockEl")} className="flex flex-auto flex-col items-start gap-[20px] overflow-hidden">
                <Link {...k("BlogCardFeatured-desktop.BlogCardFeaturedTitleLinkEl")} href={`/blogs/${post.slug}`} className="text-[16px] leading-normal text-ink">
                  <h2 {...k("BlogCardFeatured-desktop.BlogCardFeaturedTitleEl")} className="w-full font-display text-[40px] font-[500] leading-[48px] text-ink">
                    {post.title}
                  </h2>
                </Link>
                <p {...k("BlogCardFeatured-desktop.BlogCardFeaturedExcerptEl")} className="w-full text-[18px] leading-[24.3px] text-muted">
                  {post.excerpt}
                </p>
              </div>
            </div>
            <Link
              {...k("BlogCardFeatured-desktop.BlogCardFeaturedReadMoreEl")}
              href={`/blogs/${post.slug}`}
              aria-label={`Read more: ${post.title}`}
              className={readMore}
            >
              <span {...k("BlogCardFeatured-desktop.BlogCardFeaturedReadMoreLabelEl")} className={readMoreLabel}>
                Read More
              </span>
              <span {...k("BlogCardFeatured-desktop.BlogCardFeaturedReadMoreIconEl")} className={readMoreIcon}>
                <ArrowRight size={16} strokeWidth={2} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
