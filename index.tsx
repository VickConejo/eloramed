import { createFileRoute, Link } from "@tanstack/react-router";

import { HeroMedia } from "@/components/site/hero-media";
import { Container, CtaBand, Eyebrow } from "@/components/site/layout";
import { Photo } from "@/components/site/photo";
import { FadeIn, RevealText } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { media } from "@/content/media";
import { categories, home, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: site.name,
  alternateName: site.commercialName,
  slogan: site.tagline,
  description: site.footerLine,
  telephone: site.phone.label,
  email: site.email,
  foundingDate: "2021",
  sameAs: [site.instagram.href],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "15:00" },
  ],
};

// The home route sets no og:image of its own, so hosting can supply the share preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(site.name, home.hero.subheadline),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(businessSchema) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden lg:flex lg:min-h-svh lg:items-center">
        <HeroMedia />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[40svh] -z-10 h-[18svh] bg-linear-to-t from-ivory to-transparent lg:hidden"
        />
        <Container className="pb-16 pt-[54svh] lg:py-44">
          <div className="max-w-xl">
            <FadeIn>
              <Eyebrow>{home.hero.eyebrow}</Eyebrow>
            </FadeIn>
            <RevealText as="h1" className="mt-6 text-[3.25rem] leading-[1.02] md:text-7xl xl:text-[5.25rem]">
              {home.hero.headline}
            </RevealText>
            <RevealText as="p" delay={0.2} className="mt-7 max-w-md text-lg text-foreground">
              {home.hero.subheadline}
            </RevealText>
            <FadeIn delay={0.35} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="brand">
                <Link to="/book">{home.hero.primaryCta}</Link>
              </Button>
              <Button asChild size="brand" variant="quiet">
                <Link to="/treatments">{home.hero.secondaryCta}</Link>
              </Button>
            </FadeIn>
            <FadeIn delay={0.5}>
              <p className="mt-10 max-w-xs border-t border-taupe pt-5 text-sm text-foreground">
                {home.hero.supporting}
              </p>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Introduction */}
      <section className="py-24 md:py-40">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Photo item={media.introTreatmentRoom} className="aspect-[4/3] lg:aspect-[5/6]" />
          <div className="max-w-xl">
            <FadeIn>
              <Eyebrow>{home.intro.eyebrow}</Eyebrow>
            </FadeIn>
            <RevealText as="h2" className="mt-6 text-4xl md:text-6xl">
              {home.intro.title}
            </RevealText>
            <div className="mt-8 space-y-5 text-muted-foreground">
              {home.intro.body.map((p) => (
                <RevealText as="p" key={p}>
                  {p}
                </RevealText>
              ))}
            </div>
            <FadeIn className="mt-10">
              <Button asChild size="brand" variant="quiet">
                <Link to="/about">{home.intro.cta}</Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Treatments */}
      <section className="border-t border-border py-24 md:py-40">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <FadeIn>
              <Eyebrow>{home.treatments.eyebrow}</Eyebrow>
            </FadeIn>
            <RevealText as="h2" className="mt-6 text-4xl md:text-6xl">
              {home.treatments.title}
            </RevealText>
            <RevealText as="p" delay={0.1} className="mt-6 text-muted-foreground">
              {home.treatments.body}
            </RevealText>
          </div>

          <ul className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  to="/treatments"
                  hash={category.slug}
                  className="group block rounded-lg outline-offset-8"
                >
                  <Photo
                    item={media[category.image]}
                    parallax={false}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[4/5]"
                    imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                  />
                  <h3 className="mt-6 text-3xl transition-colors duration-500 group-hover:text-primary">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground">{category.card}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {category.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-taupe px-3 py-1 text-[0.68rem] tracking-[0.16em] text-foreground uppercase"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </Link>
              </li>
            ))}
          </ul>

          <FadeIn className="mt-16 flex justify-center">
            <Button asChild size="brand">
              <Link to="/treatments">{home.treatments.cta}</Link>
            </Button>
          </FadeIn>
        </Container>
      </section>

      {/* Philosophy */}
      <section className="bg-beige py-24 md:py-40">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="max-w-xl lg:order-1">
            <FadeIn>
              <Eyebrow>{home.philosophy.eyebrow}</Eyebrow>
            </FadeIn>
            <RevealText as="h2" className="mt-6 text-4xl md:text-6xl">
              {home.philosophy.title}
            </RevealText>
            <div className="mt-8 space-y-5">
              {home.philosophy.body.map((p) => (
                <RevealText as="p" key={p}>
                  {p}
                </RevealText>
              ))}
            </div>
            <FadeIn className="mt-10">
              <Button asChild size="brand">
                <Link to="/book">{home.philosophy.cta}</Link>
              </Button>
            </FadeIn>
          </div>
          <Photo item={media.philosophyConsultation} className="aspect-[4/3] lg:order-2 lg:aspect-[5/6]" />
        </Container>
      </section>

      {/* Why choose us */}
      <section className="py-24 md:py-40">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-24">
            <div>
              <FadeIn>
                <Eyebrow>{home.why.eyebrow}</Eyebrow>
              </FadeIn>
              <RevealText as="h2" className="mt-6 max-w-lg text-4xl md:text-6xl">
                {home.why.title}
              </RevealText>
            </div>
            <RevealText as="p" className="max-w-md self-end text-muted-foreground">
              {home.why.body}
            </RevealText>
          </div>

          <ol className="mt-16 grid border-t border-taupe sm:grid-cols-2 lg:grid-cols-4">
            {home.why.items.map((item, i) => (
              <li
                key={item.title}
                className="border-b border-taupe py-10 sm:px-8 sm:odd:pl-0 lg:border-b-0 lg:border-l lg:pl-8! lg:first:border-l-0 lg:first:pl-0!"
              >
                <FadeIn delay={i * 0.08}>
                  <p className="font-display text-5xl text-primary" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-8 text-2xl">{item.title}</h3>
                  <p className="mt-3 text-muted-foreground">{item.text}</p>
                </FadeIn>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand title={home.cta.title} body={home.cta.body} button={home.cta.button} to="/book" withImage />
    </>
  );
}
