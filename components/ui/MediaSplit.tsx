import Image from "next/image";
import type { ReactNode } from "react";

type MediaSplitProps = {
  children: ReactNode;
  src: string;
  alt: string;
  reverse?: boolean;
  /** Smaller second photo overlapping the main one. */
  inset?: { src: string; alt: string };
  /** Short label shown on a card pinned to the photo. */
  caption?: string;
};

/** The three gold rules from the logomark. */
function LedgerBars({ className = "" }: { className?: string }) {
  return (
    <span className={`flex flex-col gap-2 ${className}`} aria-hidden="true">
      <span className="block h-2 w-16 bg-accent" />
      <span className="block h-2 w-16 bg-accent" />
      <span className="block h-2 w-16 bg-accent" />
    </span>
  );
}

export function MediaSplit({
  children,
  src,
  alt,
  reverse = false,
  inset,
  caption,
}: MediaSplitProps) {
  // Photo corners follow the logomark: one pair rounded, the other square.
  const leaf = reverse
    ? "rounded-tr-[4.5rem] rounded-bl-[4.5rem]"
    : "rounded-tl-[4.5rem] rounded-br-[4.5rem]";
  const insetLeaf = reverse
    ? "rounded-tl-[2.5rem] rounded-br-[2.5rem]"
    : "rounded-tr-[2.5rem] rounded-bl-[2.5rem]";

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
      <div className={reverse ? "lg:order-2" : ""}>{children}</div>

      <figure
        className={`relative mx-auto w-full max-w-md lg:max-w-none ${inset ? "pb-14 sm:pb-16" : "pb-5"} ${reverse ? "lg:order-1 pr-5" : "pl-5"}`}
      >
        <div
          className={`absolute bottom-0 h-3/4 w-3/4 bg-primary ${leaf} ${reverse ? "right-0" : "left-0"} ${inset ? "hidden" : ""}`}
          aria-hidden="true"
        />
        <LedgerBars
          className={`absolute -top-5 z-10 ${reverse ? "left-6" : "right-6"}`}
        />
        <Image
          src={src}
          alt={alt}
          width={1400}
          height={inset ? 1120 : 934}
          sizes="(min-width: 1024px) 30rem, 100vw"
          className={`relative w-full object-cover shadow-card ${inset ? "aspect-[5/4]" : "aspect-[3/2]"} ${leaf}`}
        />
        {inset && (
          <Image
            src={inset.src}
            alt={inset.alt}
            width={800}
            height={800}
            sizes="12rem"
            className={`absolute bottom-0 aspect-square w-2/5 border-[6px] border-surface object-cover shadow-card ${insetLeaf} ${reverse ? "right-0" : "left-0"}`}
          />
        )}
        {caption && (
          <figcaption
            className={`absolute z-10 flex max-w-[15rem] items-center gap-3 bg-primary px-4 py-3 text-white shadow-card ${inset ? "bottom-4 sm:bottom-6" : "bottom-0"} ${reverse ? "left-0" : "right-0"}`}
          >
            <Image
              src="/brand/logomark.svg"
              alt=""
              width={541}
              height={540}
              className="h-7 w-7 shrink-0 brightness-0 invert"
            />
            <span className="font-label leading-snug text-accent">
              {caption}
            </span>
          </figcaption>
        )}
      </figure>
    </div>
  );
}
