import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Anchor,
  ChevronDown,
  Clock,
  FileText,
  MapPin,
  Navigation,
  Phone,
  Route,
  ShieldCheck,
} from "lucide-react";
import { LogoLockup, LogoMark } from "@/components/brand";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const address = "40, boulevard de l’Oti, angle des rues Sored et Lolo-Togo, Bè Kpota, Lomé, Togo";
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
const primaryPhone = "+228 90 03 16 21";
const secondaryPhone = "+228 90 27 01 71";

const navigation = [
  { label: "L’entreprise", href: "#entreprise" },
  { label: "Transit", href: "#transit" },
  { label: "Comment procéder", href: "#processus" },
  { label: "Contact", href: "#contact" },
];

const transitTopics = [
  {
    icon: ArrowLeftRight,
    title: "Importation & exportation",
    description: "Présentez la nature de votre opération et les besoins associés à votre dossier.",
  },
  {
    icon: FileText,
    title: "Documents & formalités",
    description: "Échangez sur les documents et formalités susceptibles de concerner votre situation.",
  },
  {
    icon: Route,
    title: "Étapes & interlocuteurs",
    description: "Identifiez les étapes à envisager et les interlocuteurs à contacter pour votre dossier.",
  },
];

const steps = [
  {
    title: "Préparez les informations",
    description: "Identifiez votre besoin, votre situation et les informations utiles à communiquer.",
  },
  {
    title: "Préparez votre message",
    description: "Utilisez notre formulaire pour composer un message clair et structuré.",
  },
  {
    title: "Envoyez sur WhatsApp",
    description: "Relisez votre message, puis choisissez de l’envoyer directement à l’entreprise.",
  },
];

const gallery = [
  {
    src: "/images/maritime-port.jpg",
    title: "Environnement portuaire",
    alt: "Environnement portuaire et logistique, image illustrative",
  },
  {
    src: "/images/port-containers.jpg",
    title: "Transport maritime",
    alt: "Conteneurs de transport maritime, image illustrative",
  },
  {
    src: "/images/logistics-chain.jpg",
    title: "Chaîne logistique",
    alt: "Infrastructure de la chaîne logistique, image illustrative",
  },
];

const faqItems = [
  {
    question: "Où se trouve NOEUD PLAT ?",
    answer: `${address}.`,
  },
  {
    question: "Quels sont les horaires d’ouverture ?",
    answer: "Les horaires publiés indiquent : lundi au vendredi, 07 h 30–12 h et 15 h–17 h ; samedi et dimanche, fermé. Un autre annuaire indique des horaires différents. Appelez avant de vous déplacer.",
  },
  {
    question: "Quelles prestations puis-je demander ?",
    answer: "Présentez votre situation pour vérifier les possibilités de prise en charge. Les sujets d’importation, d’exportation, de documents et d’étapes sont des points de discussion, pas une liste de prestations confirmées.",
  },
  {
    question: "Comment contacter l’entreprise ?",
    answer: `Appelez le ${primaryPhone} ou le ${secondaryPhone}, ou préparez un message avec le formulaire de contact ci-dessous.`,
  },
];

interface SectionIntroProps {
  label: string;
  title: string;
  description?: string;
  light?: boolean;
}

function SectionIntro({ label, title, description, light = false }: SectionIntroProps) {
  return (
    <div className="max-w-2xl">
      <p className={cn("text-sm font-semibold", light ? "text-brand-sky" : "text-brand-blue")}>{label}</p>
      <h2 className={cn("mt-4 text-balance font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl", light ? "text-white" : "text-navy")}>
        {title}
      </h2>
      {description && (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", light ? "text-white/70" : "text-slate-600")}>
          {description}
        </p>
      )}
    </div>
  );
}

function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden bg-navy text-white">
      <div className="hero-grid-size absolute inset-0 bg-hero-grid opacity-70" aria-hidden="true" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-blue/30 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-brand-sky/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:pb-28 lg:pt-24">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold tracking-wide text-brand-sky">
            <span className="h-2 w-2 rounded-full bg-brand-sky" aria-hidden="true" />
            TRANSIT · LOMÉ · TOGO
          </div>
          <h1 className="mt-7 text-balance font-display text-5xl font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            Le transit,
            <br />
            <span className="text-brand-sky">en toute clarté.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            NOEUD PLAT est une société de transit située à Bè Kpota. Appelez-nous pour présenter votre opération et vérifier les modalités adaptées à votre dossier.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="tel:+22890031621" className={cn(buttonVariants({ size: "lg" }), "rounded-xl bg-brand-blue hover:bg-blue-500")}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              Parler à notre équipe
            </a>
            <a href="#transit" className={cn(buttonVariants({ variant: "outline-light", size: "lg" }), "rounded-xl")}>
              Découvrir notre activité
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-12 grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold text-brand-sky">Notre adresse</p>
              <p className="mt-2 text-sm font-medium text-white">Bè Kpota</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-brand-sky">Premier échange</p>
              <p className="mt-2 text-sm font-medium text-white">Simple et direct</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-brand-sky">Votre dossier</p>
              <p className="mt-2 text-sm font-medium text-white">Des modalités à vérifier</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 36 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-xl lg:mx-0"
        >
          <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 shadow-2xl">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src="/images/port-containers.jpg"
                alt="Conteneurs et environnement portuaire, image illustrative"
                className="h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy/10 to-transparent" aria-hidden="true" />
              <div className="absolute bottom-5 left-5 flex items-center gap-2 text-xs font-semibold text-white">
                <Anchor className="h-4 w-4" aria-hidden="true" />
                Environnement maritime
              </div>
            </div>
            <div className="bg-white p-6 text-navy sm:p-7">
              <div className="flex items-center gap-4">
                <LogoMark className="h-14 w-20" />
                <div>
                  <p className="text-xs font-semibold text-brand-blue">Votre point de contact à Lomé</p>
                  <p className="mt-1 font-display text-lg font-bold">NOEUD PLAT Logistique</p>
                </div>
              </div>
              <address className="mt-6 not-italic text-sm leading-relaxed text-slate-600">{address}</address>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
              >
                Voir l’emplacement sur la carte
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-3 rounded-2xl bg-brand-sky px-5 py-3 text-navy shadow-lg sm:-left-5">
            <p className="text-xs font-bold tracking-[0.16em]">BÈ KPOTA</p>
            <p className="mt-1 text-xs font-medium">LOMÉ · TOGO</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CompanySection() {
  return (
    <section id="entreprise" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <SectionIntro label="L’entreprise" title="Un interlocuteur à proximité." />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-600">
              NOEUD PLAT vous reçoit dans le quartier de Bè Kpota, à Lomé. Que votre demande concerne une opération d’importation, d’exportation ou un dossier de transit, un premier appel permet de décrire votre besoin et de confirmer ce que l’entreprise peut prendre en charge.
            </p>
            <div className="mt-8 flex flex-col gap-5 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-brand-blue shadow-sm">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Notre adresse</p>
                  <address className="mt-2 max-w-md text-sm font-medium not-italic leading-relaxed text-navy">{address}</address>
                </div>
              </div>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-blue hover:text-navy">
                Voir la carte
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function TransitSection() {
  return (
    <section id="transit" className="scroll-mt-24 bg-brand-mist/65 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionIntro
            label="Transit & dossiers"
            title="Chaque opération commence par un échange."
            description="Présentez votre situation à l’entreprise afin de vérifier les possibilités de prise en charge."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {transitTopics.map((topic, index) => (
            <Reveal key={topic.title} delay={index * 0.08}>
              <article className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand-sky">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white transition-colors group-hover:bg-brand-blue">
                  <topic.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-7 font-display text-xl font-bold tracking-tight text-navy">{topic.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{topic.description}</p>
                <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition hover:gap-3 hover:text-navy">
                  En discuter
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>
              Ces sujets sont des points de discussion courants en matière de transit, pas une liste de prestations confirmées. La disponibilité de chaque service est à vérifier directement auprès de NOEUD PLAT.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section id="processus" className="scroll-mt-24 overflow-hidden bg-navy py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionIntro
            label="Votre demande"
            title="Trois étapes. Un premier contact."
            description="Un moyen simple de présenter votre besoin et de préparer votre échange avec l’équipe."
            light
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08}>
              <div className="relative h-full rounded-3xl border border-white/15 bg-white/5 p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-sky font-display text-sm font-bold text-navy">{index + 1}</span>
                <h3 className="mt-7 font-display text-xl font-bold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col gap-6 rounded-3xl border border-white/15 bg-white/5 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="font-display text-xl font-bold">Vous préférez parler directement ?</p>
              <p className="mt-2 text-sm text-white/65">Un appel peut être le meilleur début.</p>
            </div>
            <a href="tel:+22890031621" className={cn(buttonVariants({ variant: "outline-light", size: "lg" }), "shrink-0 rounded-xl")}>
              Appeler NOEUD PLAT
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section id="environnement" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionIntro
            label="Environnement maritime"
            title="Le port, en images."
            description="Quelques images illustratives de l’environnement portuaire et logistique."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {gallery.map((image, index) => (
            <Reveal key={image.src} delay={index * 0.08}>
              <figure className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
                <div className="aspect-[4/3] overflow-hidden bg-slate-200">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 p-5">
                  <span className="font-display text-sm font-bold text-navy">{image.title}</span>
                  <span className="text-xs text-slate-400">Illustration</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-slate-500">
          Photographies illustratives. Elles ne représentent pas nécessairement les locaux, les équipes ou les opérations directes de NOEUD PLAT.
        </p>
      </div>
    </section>
  );
}

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 bg-brand-mist/65 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionIntro label="Questions pratiques" title="Avant votre visite." />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="border-t border-slate-300">
              {faqItems.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={item.question} className="border-b border-slate-300">
                    <h3>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-5 py-6 text-left font-display text-base font-bold text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue sm:text-lg"
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${index}`}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                      >
                        {item.question}
                        <ChevronDown className={cn("h-5 w-5 shrink-0 text-brand-blue transition-transform duration-300", isOpen && "rotate-180")} aria-hidden="true" />
                      </button>
                    </h3>
                    {isOpen && (
                      <div id={`faq-answer-${index}`} className="max-w-2xl pb-6 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionIntro
            label="Contact"
            title="À votre écoute."
            description="Un besoin, une question ou un dossier à présenter ? Prenez directement contact avec NOEUD PLAT."
          />
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="space-y-5">
              <a href="tel:+22890031621" className="group flex items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition hover:border-brand-sky">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Téléphone principal</p>
                  <p className="mt-2 font-display text-xl font-bold text-navy">{primaryPhone}</p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
              </a>
              <a href="tel:+22890271071" className="group flex items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition hover:border-brand-sky">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Autre contact</p>
                  <p className="mt-2 font-display text-xl font-bold text-navy">{secondaryPhone}</p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
              </a>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Adresse</p>
                    <address className="mt-2 text-sm font-medium not-italic leading-relaxed text-navy">{address}</address>
                    <a href={mapsUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:text-navy">
                      Ouvrir l’itinéraire
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6">
                <div className="flex items-start gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-bold text-amber-950">Horaires publiés — à confirmer</h3>
                    <p className="mt-3 text-sm leading-relaxed text-amber-900">Lundi au vendredi : 07 h 30–12 h et 15 h–17 h.</p>
                    <p className="mt-2 text-sm leading-relaxed text-amber-900">Samedi et dimanche : fermé (selon Go Africa Online).</p>
                    <p className="mt-3 text-sm font-semibold leading-relaxed text-amber-950">Un autre annuaire indique des horaires différents. Appelez avant de vous déplacer.</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 border-b border-white/10 py-14 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <LogoLockup light />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">Une adresse à Bè Kpota. Un premier échange, simplement.</p>
            <p className="mt-3 text-xs font-semibold tracking-[0.16em] text-brand-sky">TRANSIT · LOMÉ · TOGO</p>
          </div>
          <div>
            <h2 className="font-display text-sm font-bold">Navigation</h2>
            <nav className="mt-5 flex flex-col items-start gap-3" aria-label="Navigation de pied de page">
              {navigation.map((item) => (
                <a key={item.href} href={item.href} className="text-sm text-white/60 transition hover:text-white">
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h2 className="font-display text-sm font-bold">Nous contacter</h2>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-white/60">
              <a href="tel:+22890031621" className="transition hover:text-white">{primaryPhone}</a>
              <a href="tel:+22890271071" className="transition hover:text-white">{secondaryPhone}</a>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-white">
                Notre emplacement
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <details className="border-b border-white/10 py-6">
          <summary className="cursor-pointer text-sm font-semibold text-white/70 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky">
            Sources & précautions
          </summary>
          <div className="mt-5 max-w-4xl space-y-3 text-xs leading-relaxed text-white/50">
            <p>Go Africa Online : informations d’annuaire, notamment les horaires publiés. Annuaire Togo : informations d’annuaire non certifiées. Répertoire OTR des CDA : entrée historique ne confirmant pas un agrément actuel.</p>
            <p>Les informations publiques sont données à titre indicatif et ne constituent pas une confirmation officielle de l’ensemble des activités ou agréments actuels de l’entreprise. Aucun avis client vérifié n’est présenté sur ce site.</p>
          </div>
        </details>
        <div className="flex flex-col gap-4 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NOEUD PLAT · Bè Kpota · Lomé · Togo</p>
          <a href="#top" className="inline-flex items-center gap-2 transition hover:text-white">
            Retour en haut
            <ArrowUpRight className="h-4 w-4 rotate-[-45deg]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <SiteHeader />
      <main>
        <Hero />
        <CompanySection />
        <TransitSection />
        <ProcessSection />
        <GallerySection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
