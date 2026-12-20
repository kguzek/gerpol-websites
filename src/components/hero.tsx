import { SiteImage } from "@/components/ui/site-image";

export function Hero() {
  return (
    <section className="my-2 px-4 sm:px-10 md:px-28 lg:my-10">
      <div className="relative aspect-4/3 overflow-hidden rounded-lg">
        <SiteImage
          src="/images/gerpol-hero.jpeg"
          alt="Machulec Gerpol Hero"
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
          className="absolute inset-0 size-full object-cover"
        />
      </div>
    </section>
  );
}
