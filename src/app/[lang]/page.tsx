import { notFound } from "next/navigation";
import About from "@/components/about/about";
import Services from "@/components/about/services";
import Tools from "@/components/about/tools";
import Contact from "@/components/contact/contact";
import Footer from "@/components/footer/footer";
import TalkMarquee from "@/components/footer/talk-marquee";
import Header from "@/components/header/header";
import Home from "@/components/home/home";
import TechStrip from "@/components/home/tech-strip";
import Projects from "@/components/projects/projects";
import { hasLocale } from "@/lib/i18n";
import { getDictionary } from "./dictionaries";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <Header dictionary={dict} selectedLanguage={lang} />
      <main>
        <Home dictionary={dict} />
        <TechStrip dictionary={dict} />
        <About dictionary={dict} />
        <Services dictionary={dict} />
        <Tools dictionary={dict} />
        <Projects dictionary={dict} selectedLanguage={lang} />
        <Contact dictionary={dict} />
        <TalkMarquee text={dict.marquee.text} />
      </main>
      <Footer dictionary={dict} />
    </>
  );
}
