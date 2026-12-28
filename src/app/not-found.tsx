import Link from "next/link";

/** KSHM's bare Next 404 block ("404 | This page could not be found."), kept inside the site chrome with a way home. */
export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-gutter py-20">
      <div className="flex flex-col items-center">
        <div>
          <h1 className="mr-[20px] inline-block border-r border-ink/30 pr-[23px] text-[24px] font-[500] leading-[49px] text-ink">404</h1>
          <div className="inline-block">
            <h2 className="text-[14px] font-[400] leading-[49px] text-ink">This page could not be found.</h2>
          </div>
        </div>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-10 items-center rounded-full bg-ink px-6 text-[14px] font-[500] leading-[19.2px] text-surface transition-opacity duration-150 hover:opacity-90"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
