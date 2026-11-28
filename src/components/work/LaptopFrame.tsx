import Image from "next/image";

type LaptopFrameProps = {
  src: string;
  alt: string;
  className?: string;
};

/** Simple laptop mockup — screen + base, no external assets. */
export function LaptopFrame({ src, alt, className = "" }: LaptopFrameProps) {
  return (
    <div className={`relative w-full ${className}`}>
      <div className="rounded-[1.25rem] border border-ink/15 bg-ink p-[0.45rem] pb-0 shadow-[0_24px_48px_rgba(40,37,56,0.18)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-t-xl rounded-b-sm bg-cream">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 520px"
            priority
          />
        </div>
        <div className="flex h-3 items-center justify-center gap-1 bg-ink/95">
          <span className="h-1 w-1 rounded-full bg-cream/30" aria-hidden />
        </div>
      </div>
      <svg
        viewBox="0 0 400 24"
        className="mx-auto mt-1 h-3 w-[88%] text-ink"
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="currentColor"
          d="M20 4h360c8 0 14 6 14 14v2H6v-2c0-8 6-14 14-14Z"
          opacity="0.85"
        />
        <path
          fill="currentColor"
          d="M170 18h60v4c0 1.5-1 2.5-2.5 2.5h-55c-1.5 0-2.5-1-2.5-2.5v-4Z"
          opacity="0.35"
        />
      </svg>
    </div>
  );
}