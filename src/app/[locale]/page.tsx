import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import AboutSection from "@/components/about/AboutSection";
import ContactSection from "@/components/contact/ContactSection";
import HeroSection from "@/components/hero/HeroSection";
import HowSection from "@/components/how/HowSection";
import SiteHeader from "@/components/layout/SiteHeader";
import StackSection from "@/components/stack/StackSection";
import WorkSection from "@/components/work/WorkSection";
import { routing } from "@/i18n/routing";

// Home page: the sections laid out like the "Sticker notebook" design.
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <>
      <SiteHeader />

      {/* One gap between all sections: change the spacing here, not on each section */}
      <main className="flex flex-col gap-24 pt-12 pb-24 md:gap-36 md:pb-36">
        <HeroSection />
        <AboutSection />
        <WorkSection />
        <StackSection />
        <HowSection />
      </main>

      <ContactSection />
    </>
  );
}
