import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { subscribeNewsletter } from "@/lib/api/newsletter.functions";
import { MobileNav } from "@/components/MobileNav";
import { InstallHelp } from "@/components/InstallHelp";
import { getReassuranceVariant, REASSURANCE_COPY, type ReassuranceVariant } from "@/lib/abtest";

declare function gtag(...args: unknown[]): void;
function trackDownload() {
  track("download");
  if (typeof gtag !== "undefined") gtag("event", "download", { event_category: "engagement" });
}
function trackStoreDownload() {
  track("store_download");
  if (typeof gtag !== "undefined")
    gtag("event", "store_download", { event_category: "engagement" });
}
function trackPlayStoreDownload() {
  track("play_store_download");
  if (typeof gtag !== "undefined")
    gtag("event", "play_store_download", { event_category: "engagement" });
}
function trackPortableDownload() {
  track("portable_download");
  if (typeof gtag !== "undefined")
    gtag("event", "file_download", { event_category: "engagement", event_label: "portable_zip" });
}
function trackLinuxDownload() {
  track("linux_download");
  if (typeof gtag !== "undefined")
    gtag("event", "file_download", { event_category: "engagement", event_label: "linux_appimage" });
}
function trackLinuxTarDownload() {
  track("linux_tar_download");
  if (typeof gtag !== "undefined")
    gtag("event", "file_download", { event_category: "engagement", event_label: "linux_tar_gz" });
}
function trackSnapDownload() {
  track("snap_download");
  if (typeof gtag !== "undefined")
    gtag("event", "file_download", { event_category: "engagement", event_label: "linux_snap" });
}
function trackCrossLink(target: string) {
  track("cross_link_click", { target });
}

function useDownloadCount() {
  const [total, setTotal] = useState<number | null>(null);
  useEffect(() => {
    fetch("/api/downloads")
      .then((r) => r.json())
      .then((d) => {
        if (d.ok && typeof d.total === "number") setTotal(d.total);
      })
      .catch(() => {});
  }, []);
  return total;
}

function DownloadCounter({ lang }: { lang: Lang }) {
  const total = useDownloadCount();
  // Sous 1 000, le chiffre dessert plus qu'il ne rassure : on ne l'affiche qu'au-delà.
  if (total === null || total < 1000) return null;
  const formatted = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US").format(total);
  return (
    <p className="mt-3 text-xs text-muted-foreground">
      {lang === "fr" ? `${formatted} téléchargements au total` : `${formatted} downloads so far`}
    </p>
  );
}

import {
  Download,
  FileText,
  FileSpreadsheet,
  Files,
  MousePointerClick,
  QrCode,
  CheckCircle2,
  Check,
  X,
  TriangleAlert,
  ChevronDown,
  ShieldCheck,
  Lock,
  CreditCard,
  Zap,
  ArrowRight,
  Sparkles,
  UploadCloud,
  Layers,
  Scale,
  Users,
  Briefcase,
  Smartphone,
  Youtube,
} from "lucide-react";

type Lang = "en" | "fr";

const CHECKOUT_URL =
  "https://checkout.lafabriknumerique.fr/checkout/buy/d04203ba-2117-403a-9dfb-b903bfd04587?checkout[discount_code]=LANCEMENT";
const STORE_URL = "https://apps.microsoft.com/detail/9PPBQSM1MFZ2";
// Main Windows CTA: Microsoft's Store installer, signed by Microsoft, so no SmartScreen
// warning (our .exe is unsigned). The .exe stays available as a secondary button.
const STORE_INSTALLER = "https://get.microsoft.com/installer/download/9PPBQSM1MFZ2?referrer=appbadge";
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.lafabriknumerique.inoneshot_android&referrer=utm_source%3Dinoneshot_site%26utm_medium%3Dweb%26utm_campaign%3Dhome";
const WINDOWS_INSTALLER_URL =
  "https://github.com/WgeorgeAssistantIA/InOneShot/releases/latest/download/InOneShot-Setup-2.0.2.exe";
const LINUX_URL =
  "https://github.com/WgeorgeAssistantIA/InOneShot/releases/latest/download/InOneShot-x86_64.AppImage";
const LINUX_TAR_URL =
  "https://github.com/WgeorgeAssistantIA/InOneShot/releases/latest/download/InOneShot_2.0.2_linux_x86_64.tar.gz";
const SNAP_URL = "https://snapcraft.io/inoneshot";
const YOUTUBE_URL = "https://www.youtube.com/@InOneShot-PDFMailMerge";
const CONTACT_EMAIL = "contact@inoneshot.fr";

export const t = {
  en: {
    metaTitle: "InOneShot — 1-Click PDF Mail Merge from Excel",
    metaDesc:
      "Generate hundreds of personalized PDFs from an Excel file in one click. 100% local, private, zero cloud data uploads.",
    nav: { features: "Features", pricing: "Pricing", faq: "FAQ", cta: "Download" },
    announce: {
      text: "Launch offer: 30% off for the first 20 customers — code",
      code: "LANCEMENT",
    },
    hero: {
      titleLead: "",
      title: "Generate hundreds of personalized PDFs in one click, from your Excel. 100% local.",
      subtitle:
        "From a single PDF template and an Excel file, place your fields by drag & drop, then generate one PDF per row plus a ready-to-send ZIP. No cloud, no subscription.",
      btnPrimary: "Download free for Windows",
      smartscreenNote:
        "Installs through the Microsoft Store: signed by Microsoft, so Windows shows no security warning. The classic .exe installer is just below.",
      btnPortable: "Portable version (.zip)",
      btnLinux: "Linux (.AppImage)",
      btnLinuxTar: "Linux (.tar.gz)",
      btnSnap: "Linux (Snap Store)",
      subText: "Free, via the Microsoft Store — no security warning, no credit card",
      stat: "Example: a batch of 150 personalized PDFs, generated in under a minute — versus nearly a full day of manual copy-pasting.",
      badges: [
        "100% local — GDPR",
        "One-time payment — no subscription",
        "Free up to 5 PDFs per batch",
      ],
      floating: { topLeft: "QR code & signature", bottomRight: "100% local — GDPR" },
      window: {
        title: "InOneShot",
        from: "Excel — 24 rows",
        to: "Generated PDFs",
        counter: "PDFs",
        zip: "merged.zip",
      },
    },
    video: { caption: "InOneShot in action — 1-minute demo", soon: "Demo video coming soon" },
    androidVideo: {
      tag: "Android App",
      title: "Fill a PDF from Excel on Android: InOneShot Tutorial",
      description:
        "How do you fill a PDF in bulk from an Excel or CSV sheet, right on your Android phone? In this tutorial, we create 3 certificates from one PDF template and a 3-row sheet: 1 row = 1 document. Your documents stay on your phone: they never go through a server. Free for up to 5 rows per run.",
      trackLabel: "English",
      keyPoints: [
        "1 row = 1 document",
        "Documents processed on your phone",
        "Free for up to 5 rows per run",
      ],
      playStoreAlt: "Get it on Google Play",
      playStoreAria: "Get InOneShot on Google Play",
      youtubeUrl: "https://youtube.com/shorts/7B_rw3zwfLY?feature=share",
      youtubeBtn: "Watch on YouTube",
    },
    pain: {
      title: "Is PDF mail merge eating your time?",
      text: "Copy-pasting each name into a template, exporting a PDF, renaming the file, doing it again a hundred times — it is the most thankless task there is, and a single typo means starting over.",
      solutionTitle: "Let InOneShot do the busywork in 3 steps:",
      steps: [
        "Import your PDF template and your Excel file",
        "Place your fields by drag & drop (columns, date, signature, QR code)",
        "Generate one PDF per row plus a ZIP — in a single click",
      ],
    },
    how: {
      title: "How it works",
      subtitle: "Three steps, zero hassle.",
      steps: [
        {
          title: "Import your files",
          desc: "One PDF template + one Excel sheet (.xlsx) as your data source.",
        },
        {
          title: "Place your fields",
          desc: "Drag & drop columns, today's date, a signature image or a QR code.",
        },
        {
          title: "Generate in one shot",
          desc: "One PDF per row, auto-named, bundled into a ready-to-send ZIP.",
        },
      ],
    },
    pricing: {
      title: "Simple, honest pricing",
      subtitle: "Start free. Upgrade when you need volume.",
      free: {
        name: "Free",
        price: "€0",
        features: [
          "Up to 5 PDFs per batch",
          "Unlimited templates",
          "Basic fields (columns, date)",
          "Windows",
        ],
        cta: "Download Free",
      },
      pro: {
        name: "Pro",
        price: "€39",
        priceNote: "one-time",
        tagline: "Pay once. Use forever.",
        features: [
          "Unlimited batches (hundreds of PDFs)",
          "Automatic ZIP export",
          "QR codes & signature images",
          "Automatic current date",
          "Automatic file naming",
          "Updates included for 12 months",
          "Priority support",
        ],
        cta: "Get InOneShot Pro →",
        guarantee: "30-day money-back guarantee",
        promo: {
          title: "Launch offer",
          detail: "30% off for the first 20 customers",
          code: "LANCEMENT",
          applied: "applied at checkout",
          priceHint: "≈ €27.30 instead of €39",
        },
      },
      comparison: "⭐ One-time payment: €39 once — instead of a recurring subscription.",
    },
    pillars: {
      title: "Why InOneShot?",
      cards: [
        {
          icon: "lock",
          title: "100% local, private & GDPR-compliant",
          desc: "Your PDFs and your data never leave your computer. No server, no cloud. Ideal for HR, notaries, invoices and any sensitive document.",
          badge: "Ideal for sensitive data",
        },
        {
          icon: "payment",
          title: "One-time payment, lifetime access",
          desc: "Tired of subscriptions for a tool you use now and then? Buy InOneShot once, use it forever.",
          badge: null,
        },
        {
          icon: "speed",
          title: "Everything in one shot",
          desc: "Hundreds of PDFs generated in seconds, automatically named and bundled into a ZIP — ready to send.",
          badge: "From batch to ZIP in 1 click",
        },
      ],
    },
    compare: {
      eyebrow: "Comparison · July 2026",
      title: "PDF mail merge, done right and kept local",
      subtitle:
        "Classic Word/Excel mail merge does not output native PDFs. Online tools upload your data to the cloud. InOneShot keeps everything on your machine — with advanced fields and a one-click batch.",
      cols: {
        local: "100% local",
        advanced: "Advanced fields (QR / signature)",
        batch: "Batch in 1 click",
        price: "Price",
      },
      rows: [
        {
          name: "InOneShot",
          badge: "Our app",
          sub: "PDF + ZIP, named automatically",
          highlight: true,
          local: "yes",
          localNote: "",
          advanced: "yes",
          advancedNote: "QR, signature, date",
          batch: "yes",
          batchNote: "PDF + ZIP",
          price: "€39 one-time",
        },
        {
          name: "Word/Excel mail merge",
          badge: "",
          sub: "classic merge",
          highlight: false,
          local: "yes",
          localNote: "",
          advanced: "warn",
          advancedNote: "no native PDF",
          batch: "warn",
          batchNote: "manual PDF export",
          price: "Office included",
        },
        {
          name: "Adobe Acrobat (+ plugin)",
          badge: "",
          sub: "",
          highlight: false,
          local: "yes",
          localNote: "",
          advanced: "yes",
          advancedNote: "",
          batch: "warn",
          batchNote: "paid plugin",
          price: "~€24/mo",
        },
        {
          name: "Online PDF tools",
          badge: "",
          sub: "",
          highlight: false,
          local: "no",
          localNote: "cloud upload",
          advanced: "warn",
          advancedNote: "plan-dependent",
          batch: "yes",
          batchNote: "",
          price: "subscription",
        },
      ],
      footnote:
        "Indicative comparison compiled in July 2026. Competitors' features, limits and prices may vary.",
      quote:
        "I used to spend hours merging my PDFs one by one and renaming each file by hand. InOneShot does the whole batch in one shot — exactly the tool I wanted.",
      quoteAuthor: "William — creator of InOneShot",
    },
    big: {
      tag: "Desktop optimized",
      title: "Hundreds of letters, certificates or invoices to produce?",
      desc: "InOneShot generates one PDF per row of your Excel and hands you a ready-to-send ZIP — in a single click, 100% on your computer.",
      cta: "Download InOneShot",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "Is the free version really free?",
          a: "Yes. There is no time limit. You can generate up to 5 PDFs per batch, forever, at no cost.",
        },
        {
          q: "What files do I need?",
          a: "A PDF template and an Excel file (.xlsx) as your data source.",
        },
        {
          q: "Are my files uploaded to the internet?",
          a: "No. Everything is processed locally on your computer. Your template and your data never leave your machine.",
        },
        {
          q: "Which fields can I place on the template?",
          a: "Any Excel column, the current date, a signature image and a QR code — all placed by drag & drop.",
        },
        {
          q: "How are the generated PDFs named?",
          a: "Automatically, based on a column of your choice (for example a name or an invoice number).",
        },
        {
          q: "Is there a Mac or Linux version?",
          a: "Windows is available now. A Linux version is on the way.",
        },
      ],
    },
    email: {
      title: "Stay in the loop",
      desc: "Be the first to know about new features and updates.",
      placeholder: "your@email.com",
      cta: "Notify me",
      sending: "Sending…",
      thanks: "Thanks! We'll be in touch.",
      error: "Something went wrong. Please try again later.",
      consent:
        "By subscribing, you agree to receive InOneShot news by email. You can unsubscribe at any time via the link in each email.",
      consentLink: "Privacy policy",
    },
    footer: {
      links: {
        download: "Download",
        pricing: "Pricing",
        faq: "FAQ",
        youtube: "YouTube",
        privacy: "Privacy",
        legal: "Legal notice",
        contact: "Contact",
      },
      copy: "© 2026 InOneShot — Local and private PDF mail merge",
      madeBy: "A La Fabrik Numérique product",
      alsoCheck: "Also check out VoxCut",
      alsoCheckVectorPop: "Also check out VectorPop",
    },
  },
  fr: {
    metaTitle: "InOneShot — Publipostage PDF en 1 clic depuis Excel",
    metaDesc:
      "Générez des centaines de PDF personnalisés depuis votre Excel en un clic. Solution 100% locale, privée et sans abonnement.",
    nav: { features: "Fonctionnalités", pricing: "Tarifs", faq: "FAQ", cta: "Télécharger" },
    announce: {
      text: "Offre de lancement : -30% pour les 20 premiers clients — code",
      code: "LANCEMENT",
    },
    hero: {
      // Accroche affichée en plus petit au-dessus du titre : le H1 complet faisait 7 lignes
      // et repoussait le bouton de téléchargement sous la ligne de flottaison.
      titleLead: "Vos données clients sont trop sensibles pour le Cloud.",
      title: "Générez vos documents PDF en masse, 100% hors-ligne.",
      subtitle:
        "La solution de publipostage sécurisée pour les RH, Notaires et PME. Générez des centaines de contrats, attestations et factures en un clic depuis votre Excel. 0% Cloud, sans abonnement.",
      btnPrimary: "Télécharger gratuitement pour Windows",
      smartscreenNote:
        "S'installe via le Microsoft Store : signé par Microsoft, donc aucun avertissement de sécurité Windows. L'installeur .exe classique est juste en dessous.",
      btnPortable: "Version portable (.zip)",
      btnLinux: "Linux (.AppImage)",
      btnLinuxTar: "Linux (.tar.gz)",
      btnSnap: "Linux (Snap Store)",
      subText: "Gratuit, via le Microsoft Store — sans avertissement de sécurité ni carte bancaire",
      stat: "Exemple : un lot de 150 PDF personnalisés généré en moins d'une minute — contre près d'une journée de copier-coller manuel.",
      badges: [
        "100% local — RGPD",
        "Paiement unique — sans abonnement",
        "Idéal pour données RGPD/Sensibles",
      ],
      floating: { topLeft: "QR code & signature", bottomRight: "100% local — RGPD" },
      window: {
        title: "InOneShot",
        from: "Excel RH / Clients",
        to: "Attestations PDF",
        counter: "PDF",
        zip: "documents_generes.zip",
      },
    },
    video: {
      caption: "InOneShot en action — démo d'une minute",
      soon: "Démo vidéo bientôt disponible",
    },
    androidVideo: {
      tag: "Application Android",
      title: "Remplir un PDF avec Excel sur Android : tutoriel InOneShot",
      description:
        "Comment remplir un PDF en série à partir d'un tableau Excel ou CSV, directement sur votre téléphone Android ? Dans ce tutoriel, on crée 3 attestations à partir d'un modèle PDF et d'un tableau de 3 lignes : 1 ligne = 1 document. Vos documents restent sur votre téléphone : ils ne passent par aucun serveur. Gratuit jusqu'à 5 lignes par génération.",
      trackLabel: "Français",
      keyPoints: [
        "1 ligne = 1 document",
        "Documents traités sur le téléphone",
        "Gratuit jusqu'à 5 lignes par génération",
      ],
      playStoreAlt: "Disponible sur Google Play",
      playStoreAria: "Télécharger InOneShot sur Google Play",
      youtubeUrl: "https://youtube.com/shorts/3bNX8YHWnIM?feature=share",
      youtubeBtn: "Voir sur YouTube",
    },
    pain: {
      title: "Le publipostage de données sensibles vous bloque ?",
      text: "Les outils en ligne obligent à envoyer les données confidentielles de vos clients ou employés sur le web (illégal ou risqué). InOneShot fait le travail répétitif 100% en local sur votre machine.",
      solutionTitle: "Idéal pour les professions exigeantes :",
      steps: [
        "Cabinets Juridiques & Notaires : Générez des actes et contrats sans enfreindre le secret professionnel.",
        "Ressources Humaines : Éditez vos fiches de paie et attestations avec une totale conformité RGPD.",
        "Indépendants & PME : Factures et devis en un seul tir, sans abonnement mensuel.",
      ],
    },
    how: {
      title: "Comment ça marche",
      subtitle: "Trois étapes, zéro complication.",
      steps: [
        {
          title: "Importez vos fichiers",
          desc: "Un modèle PDF + un fichier Excel (.xlsx) comme source de données.",
        },
        {
          title: "Placez vos champs",
          desc: "Glissez-déposez les colonnes, la date du jour, une image de signature ou un QR code.",
        },
        {
          title: "Générez d'un seul tir",
          desc: "Un PDF par ligne, nommé automatiquement, réuni dans un ZIP prêt à envoyer.",
        },
      ],
    },
    pricing: {
      title: "Tarifs simples et transparents",
      subtitle: "Commencez gratuitement. Passez à Pro quand vous montez en volume.",
      free: {
        name: "Gratuit",
        price: "0 €",
        features: [
          "Jusqu'à 5 PDF par lot",
          "Modèles illimités",
          "Champs de base (colonnes, date)",
          "Windows",
        ],
        cta: "Télécharger",
      },
      pro: {
        name: "Pro",
        price: "39 €",
        priceNote: "paiement unique",
        tagline: "Payez une fois. Utilisez à vie.",
        features: [
          "Lots illimités (des centaines de PDF)",
          "Export ZIP automatique",
          "QR code & image de signature",
          "Date du jour automatique",
          "Nommage automatique des fichiers",
          "Mises à jour incluses pendant 12 mois",
          "Support prioritaire",
        ],
        cta: "Obtenir InOneShot Pro →",
        guarantee: "30 jours satisfait ou remboursé",
        promo: {
          title: "Offre de lancement",
          detail: "-30% pour les 20 premiers clients",
          code: "LANCEMENT",
          applied: "appliqué au paiement",
          priceHint: "≈ 27,30 € au lieu de 39 €",
        },
      },
      comparison: "⭐ Paiement unique : 39 € une seule fois — au lieu d'un abonnement récurrent.",
    },
    pillars: {
      title: "Pourquoi InOneShot ?",
      cards: [
        {
          icon: "lock",
          title: "100% local, privé & RGPD",
          desc: "Vos PDF et vos données ne quittent jamais votre ordinateur. Pas de serveur, pas de cloud. Idéal pour les RH, les notaires, les factures et tout document sensible.",
          badge: "Idéal pour données sensibles",
        },
        {
          icon: "payment",
          title: "Paiement unique, à vie",
          desc: "Marre des abonnements pour un outil que vous utilisez ponctuellement ? Achetez InOneShot une fois, utilisez-le pour toujours.",
          badge: null,
        },
        {
          icon: "speed",
          title: "Tout en un seul tir",
          desc: "Des centaines de PDF générés en quelques secondes, nommés automatiquement et réunis dans un ZIP — prêt à envoyer.",
          badge: "Du lot au ZIP en 1 clic",
        },
      ],
    },
    compare: {
      eyebrow: "Comparatif · juillet 2026",
      title: "Le publipostage PDF, bien fait et 100% local",
      subtitle:
        "Le publipostage Word/Excel classique ne produit pas de vrais PDF. Les outils en ligne envoient vos données dans le cloud. InOneShot garde tout sur votre machine — avec des champs avancés et un lot en un clic.",
      cols: {
        local: "100% local",
        advanced: "Champs avancés (QR / signature)",
        batch: "Lot en 1 clic",
        price: "Prix",
      },
      rows: [
        {
          name: "InOneShot",
          badge: "Notre app",
          sub: "PDF + ZIP, nommés automatiquement",
          highlight: true,
          local: "yes",
          localNote: "",
          advanced: "yes",
          advancedNote: "QR, signature, date",
          batch: "yes",
          batchNote: "PDF + ZIP",
          price: "39 € une fois",
        },
        {
          name: "Publipostage Word/Excel",
          badge: "",
          sub: "fusion classique",
          highlight: false,
          local: "yes",
          localNote: "",
          advanced: "warn",
          advancedNote: "pas de PDF natif",
          batch: "warn",
          batchNote: "export PDF manuel",
          price: "inclus Office",
        },
        {
          name: "Adobe Acrobat (+ plugin)",
          badge: "",
          sub: "",
          highlight: false,
          local: "yes",
          localNote: "",
          advanced: "yes",
          advancedNote: "",
          batch: "warn",
          batchNote: "plugin payant",
          price: "~24 €/mois",
        },
        {
          name: "Outils PDF en ligne",
          badge: "",
          sub: "",
          highlight: false,
          local: "no",
          localNote: "upload cloud",
          advanced: "warn",
          advancedNote: "selon l'offre",
          batch: "yes",
          batchNote: "",
          price: "abonnement",
        },
      ],
      footnote:
        "Comparatif indicatif établi en juillet 2026. Les fonctionnalités, limites et tarifs des autres solutions sont susceptibles d'évoluer.",
      quote:
        "Je passais des heures à fusionner mes PDF un par un et à renommer chaque fichier à la main. InOneShot fait tout le lot d'un seul coup — c'est exactement l'outil que je voulais.",
      quoteAuthor: "William — créateur d'InOneShot",
    },
    big: {
      tag: "Optimisé desktop",
      title: "Des centaines de courriers, attestations ou factures à produire ?",
      desc: "InOneShot génère un PDF par ligne de votre Excel et vous livre un ZIP prêt à envoyer — en un seul clic, 100% sur votre ordinateur.",
      cta: "Télécharger InOneShot",
    },
    faq: {
      title: "Questions fréquentes",
      items: [
        {
          q: "La version gratuite est-elle vraiment gratuite ?",
          a: "Oui. Il n'y a aucune limite dans le temps. Vous pouvez générer jusqu'à 5 PDF par lot, sans limite, gratuitement.",
        },
        {
          q: "Quels fichiers faut-il en entrée ?",
          a: "Un modèle PDF et un fichier Excel (.xlsx) comme source de données.",
        },
        {
          q: "Mes fichiers sont-ils envoyés sur internet ?",
          a: "Non. Tout est traité localement sur votre ordinateur. Votre modèle et vos données ne quittent jamais votre machine.",
        },
        {
          q: "Quels champs puis-je placer sur le modèle ?",
          a: "N'importe quelle colonne Excel, la date du jour, une image de signature et un QR code — le tout par glisser-déposer.",
        },
        {
          q: "Comment sont nommés les PDF générés ?",
          a: "Automatiquement, selon une colonne de votre choix (par exemple un nom ou un numéro de facture).",
        },
        {
          q: "Existe-t-il une version Mac ou Linux ?",
          a: "Windows est disponible dès maintenant. Une version Linux est en préparation.",
        },
      ],
    },
    email: {
      title: "Restez informé",
      desc: "Soyez le premier informé des nouveautés et des mises à jour.",
      placeholder: "votre@email.com",
      cta: "Me prévenir",
      sending: "Envoi…",
      thanks: "Merci ! Nous vous tiendrons au courant.",
      error: "Une erreur est survenue. Merci de réessayer plus tard.",
      consent:
        "En vous inscrivant, vous acceptez de recevoir les actualités InOneShot par email. Vous pouvez vous désinscrire à tout moment via le lien présent dans chaque email.",
      consentLink: "Politique de confidentialité",
    },
    footer: {
      links: {
        download: "Télécharger",
        pricing: "Tarifs",
        faq: "FAQ",
        youtube: "YouTube",
        privacy: "Confidentialité",
        legal: "Mentions légales",
        contact: "Contact",
      },
      copy: "© 2026 InOneShot — Publipostage PDF local et privé",
      madeBy: "Un produit La Fabrik Numérique",
      alsoCheck: "Découvrez aussi VoxCut",
      alsoCheckVectorPop: "Découvrez aussi VectorPop",
    },
  },
} as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "InOneShot — Publipostage PDF en 1 clic depuis Excel" },
      {
        name: "description",
        content:
          "Publipostage PDF pour Windows. À partir d'un modèle PDF et d'un Excel, générez vos PDF personnalisés en un clic. 100% local et sécurisé.",
      },
      { property: "og:title", content: "InOneShot — Publipostage PDF en un clic" },
      {
        property: "og:description",
        content:
          "Générez des centaines de PDF personnalisés depuis votre Excel, en un clic. 100% local, sans abonnement.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.inoneshot.fr/" },
      { property: "og:image", content: "https://www.inoneshot.fr/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.inoneshot.fr/og-image.png" },
    ],
    links: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "canonical", href: "https://www.inoneshot.fr/" },
      { rel: "alternate", hrefLang: "fr", href: "https://www.inoneshot.fr/" },
      { rel: "alternate", hrefLang: "en", href: "https://www.inoneshot.fr/en" },
      { rel: "alternate", hrefLang: "x-default", href: "https://www.inoneshot.fr/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "InOneShot",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Windows, Linux, Android",
          description:
            "Publipostage PDF : générez un PDF personnalisé par ligne d'un fichier Excel, en un clic. 100% local.",
          url: "https://www.inoneshot.fr/",
          image: "https://www.inoneshot.fr/og-image.png",
          screenshot: "https://www.inoneshot.fr/og-image.png",
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            ratingCount: "28",
            bestRating: "5",
            worstRating: "1",
          },
          sameAs: [
            "https://www.wikidata.org/wiki/Q141656926",
            "https://apps.microsoft.com/detail/9PPBQSM1MFZ2",
            "https://play.google.com/store/apps/details?id=com.lafabriknumerique.inoneshot_android",
            "https://snapcraft.io/inoneshot",
          ],
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "EUR",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "La Fabrik Numérique",
          url: "https://www.lafabriknumerique.fr",
          founder: { "@type": "Person", name: "William GEORGE", jobTitle: "Founder", url: "https://www.lafabriknumerique.fr" },
          logo: "https://www.inoneshot.fr/inoneshot_logo.png",
          sameAs: [
            PLAY_STORE_URL,
            SNAP_URL,
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "InOneShot",
          url: "https://www.inoneshot.fr/",
          inLanguage: "fr",
          description: "Publipostage PDF : un PDF personnalisé par ligne d'un Excel, 100% local.",
          publisher: { "@type": "Organization", name: "La Fabrik Numérique", url: "https://www.lafabriknumerique.fr" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: t.fr.faq.items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: "Remplir un PDF avec Excel sur Android : tutoriel InOneShot",
          description:
            "Comment remplir un PDF en série à partir d'un tableau Excel ou CSV, directement sur votre téléphone Android. 1 ligne = 1 document, documents traités sur le téléphone, gratuit jusqu'à 5 lignes par génération.",
          thumbnailUrl: ["https://www.inoneshot.fr/videos/thumbnail_fr.webp"],
          contentUrl: "https://www.inoneshot.fr/videos/tutoriel_inoneshot_fr_16x9.mp4",
          embedUrl: "https://www.youtube.com/embed/3bNX8YHWnIM",
          sameAs: ["https://youtube.com/shorts/3bNX8YHWnIM?feature=share"],
          uploadDate: "2026-11-06T14:00:00+01:00",
          duration: "PT1M24S",
        }),
      },
    ],
  }),
  component: Index,
});

function Reveal({
  children,
  delay = 0,
  className,
  instant = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  instant?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || instant) return;
    const obs = new IntersectionObserver(([entry]) => entry.isIntersecting && setVisible(true), {
      threshold: 0,
      rootMargin: "0px 0px -10% 0px",
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [instant]);
  // Above-the-fold content is rendered visible straight from the server HTML
  // (no opacity:0 waiting for hydration), which is what delayed LCP/Speed Index on mobile.
  if (instant) return <div className={className}>{children}</div>;
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s ease-out ${delay}ms, transform 0.7s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <img
        src="/inoneshot_logo_72.webp"
        alt="InOneShot"
        width={36}
        height={36}
        className="h-9 w-9 rounded-lg"
      />
      <span className="text-lg font-semibold tracking-tight">InOneShot</span>
    </div>
  );
}

function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="inline-flex items-center rounded-full border border-border bg-secondary p-0.5 text-xs font-medium">
      {(["fr", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`cursor-pointer rounded-full px-3 py-1 transition ${
            lang === l
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function StatusIcon({ s }: { s: string }) {
  if (s === "yes") return <Check className="mx-auto h-5 w-5 text-green-600" aria-label="oui" />;
  if (s === "no") return <X className="mx-auto h-5 w-5 text-red-500" aria-label="non" />;
  return <TriangleAlert className="mx-auto h-5 w-5 text-amber-500" aria-label="partiel" />;
}

function CompareCell({ status, note }: { status: string; note: string }) {
  return (
    <td className="px-3 py-4 text-center align-middle">
      <StatusIcon s={status} />
      {note && <span className="mt-1 block text-xs text-muted-foreground">{note}</span>}
    </td>
  );
}

/** Démo animée : lignes Excel → PDF générés (équivalent InOneShot du WaveformDemo). */
function MergeDemo({ lang }: { lang: Lang }) {
  const c = t[lang].hero.window;
  const total = 24;
  const [count, setCount] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches) {
      setReduced(true);
      setCount(total);
      return;
    }
    const id = setInterval(() => setCount((n) => (n >= total ? 0 : n + 1)), 240);
    return () => clearInterval(id);
  }, []);

  const activeRow = reduced ? -1 : count % 5;
  const rows = [
    { name: "Marie Durand", tag: "FAC-001" },
    { name: "Léo Martin", tag: "FAC-002" },
    { name: "Awa Diallo", tag: "FAC-003" },
    { name: "Tom Bernard", tag: "FAC-004" },
    { name: "Lina Petit", tag: "FAC-005" },
  ];

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      {/* Source Excel */}
      <div className="flex w-full max-w-[320px] flex-col gap-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          <FileSpreadsheet className="h-4 w-4 text-green-600" /> {c.from}
        </span>
        <div className="overflow-hidden rounded-lg border border-border">
          {rows.map((r, i) => (
            <div
              key={i}
              className={`flex items-center justify-between gap-3 border-b border-border/70 px-4 py-3 text-sm transition-colors last:border-b-0 ${
                i === activeRow ? "bg-brand/10" : "bg-card"
              }`}
            >
              <span
                className={`font-medium ${i === activeRow ? "text-brand-deep" : "text-foreground/80"}`}
              >
                {r.name}
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">{r.tag}</span>
            </div>
          ))}
        </div>
      </div>

      <ArrowRight className="h-7 w-7 shrink-0 rotate-90 text-muted-foreground/50" />

      {/* PDF générés */}
      <div className="flex flex-col items-center gap-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-brand">
          <Files className="h-4 w-4" /> {c.to}
        </span>
        <div className="relative mt-4 h-[150px] w-[124px]">
          {[2, 1, 0].map((d) => (
            <div
              key={d}
              className="absolute inset-0 rounded-lg border border-border bg-card shadow-sm"
              style={{ transform: `translate(${d * 8}px, ${d * -8}px) rotate(${d * 3}deg)` }}
            >
              <div className="flex items-center gap-1.5 border-b border-border/70 px-3 py-2">
                <FileText className="h-4 w-4 text-brand" />
                <span className="h-1.5 w-10 rounded bg-border" />
              </div>
              <div className="space-y-1.5 p-3">
                <span className="block h-1.5 w-full rounded bg-border" />
                <span className="block h-1.5 w-3/4 rounded bg-border" />
                <span className="block h-1.5 w-5/6 rounded bg-border" />
                <span className="mt-3 inline-block h-6 w-6 rounded-sm bg-brand/15 ring-1 ring-brand/30" />
              </div>
            </div>
          ))}
        </div>
        <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-energy/10 px-3.5 py-1.5 text-sm font-bold text-energy tabular-nums">
          <Zap className="h-4 w-4" /> {count} / {total} {c.counter}
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
          <Layers className="h-3.5 w-3.5" /> {c.zip}
        </span>
      </div>
    </div>
  );
}

export function Index({ forcedLang }: { forcedLang?: Lang } = {}) {
  const [lang, setLangState] = useState<Lang>(forcedLang ?? "fr");
  const [isAndroid, setIsAndroid] = useState(false);
  useEffect(() => {
    setIsAndroid(/Android/i.test(navigator.userAgent));
  }, []);
  const [email, setEmail] = useState("");
  const [subscribeStatus, setSubscribeStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );
  const [reassuranceVariant, setReassuranceVariant] = useState<ReassuranceVariant>("a");

  useEffect(() => {
    const variant = getReassuranceVariant();
    setReassuranceVariant(variant);
    if (typeof gtag !== "undefined")
      gtag("event", `experiment_reassurance_impression_${variant}`, {
        event_category: "engagement",
      });
  }, []);

  useEffect(() => {
    // /en is a dedicated SSR route for English: keep it English regardless of
    // saved preference or browser language, so search engines see stable content.
    if (forcedLang) return;
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("inoneshot-lang") as Lang | null;
    if (saved === "en" || saved === "fr") {
      setLangState(saved);
    } else {
      const browserLang = navigator.language?.toLowerCase() ?? "";
      if (!browserLang.startsWith("fr")) setLangState("en");
    }
  }, [forcedLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t[lang].metaTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t[lang].metaDesc);
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("inoneshot-lang", l);
    } catch {
      // ignore
    }
  };

  const c = t[lang];

  // Installer isn't code-signed: show the Edge/SmartScreen steps right after the click
  const [installHelp, setInstallHelp] = useState(false);
  const onExeClick = () => {
    trackPortableDownload();
    setInstallHelp(true);
  };

  const pillarIcons: Record<string, React.ElementType> = {
    lock: Lock,
    payment: CreditCard,
    speed: Zap,
  };

  const navLinks = (
    <>
      <a href="#how" className="transition-colors hover:text-foreground">
        {c.nav.features}
      </a>
      <Link to="/publipostage-notaires" className="transition-colors hover:text-foreground">
        Notaires & Avocats
      </Link>
      <Link to="/attestations-rh" className="transition-colors hover:text-foreground">
        RH
      </Link>
      <a href="#pricing" className="transition-colors hover:text-foreground">
        {c.nav.pricing}
      </a>
      <a href="#faq" className="transition-colors hover:text-foreground">
        {c.nav.faq}
      </a>
      <Link to="/blog" className="transition-colors hover:text-foreground">
        Blog
      </Link>
    </>
  );

  return (
    <div className="min-h-screen">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        {c.announce && (
          <a
            href="#pricing"
            aria-label={`${c.announce.text} ${c.announce.code}`}
            className="group relative block overflow-hidden bg-primary text-primary-foreground"
          >
            <div className="relative mx-auto flex max-w-6xl items-center justify-center gap-2.5 px-6 py-2 text-center text-xs font-semibold sm:text-sm">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary-foreground opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary-foreground" />
              </span>
              <span>
                {c.announce.text}{" "}
                <span className="font-mono font-bold tracking-wider underline underline-offset-2">
                  {c.announce.code}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="hidden transition-transform group-hover:translate-x-0.5 sm:inline"
              >
                →
              </span>
            </div>
          </a>
        )}
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            {navLinks}
          </nav>
          <div className="flex items-center gap-3">
            <LangToggle lang={lang} setLang={setLang} />
            <MobileNav>{navLinks}</MobileNav>
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackStoreDownload}
              className="hidden cursor-pointer items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-brand-deep sm:inline-flex"
            >
              <Download className="h-4 w-4" /> {c.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main>
      {/* HERO (split) */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-stretch gap-12 px-6 pt-16 pb-20 md:grid-cols-2 md:pt-24 md:pb-28">
          {/* Left — copy */}
          <div>
            <Reveal instant>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-medium text-brand-deep">
                <FileText className="h-3.5 w-3.5" />{" "}
                {lang === "fr" ? "Publipostage PDF · Windows" : "PDF mail merge · Windows"}
              </span>
            </Reveal>
            <Reveal instant delay={60}>
              <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
                {c.hero.titleLead && (
                  <span className="mb-3 block text-xl font-semibold leading-snug tracking-normal text-muted-foreground md:text-2xl">
                    {c.hero.titleLead}
                  </span>
                )}
                {c.hero.title}
              </h1>
            </Reveal>
            <Reveal instant delay={120}>
              <p className="mt-5 max-w-xl text-balance text-lg text-muted-foreground">
                {c.hero.subtitle}
              </p>
            </Reveal>
            <Reveal instant delay={180}>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <div
                  className={`group/win relative col-span-2 inline-flex`}
                >
                  <a
                    href={STORE_INSTALLER}
                    onClick={trackStoreDownload}
                    className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition hover:bg-brand-deep hover:shadow-lg hover:shadow-primary/25"
                  >
                    <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                    {c.hero.btnPrimary}
                  </a>
                  <div className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 hidden w-72 -translate-x-1/2 rounded-lg border border-border bg-popover px-3 py-2 text-xs leading-relaxed text-popover-foreground opacity-0 shadow-lg transition-opacity duration-150 sm:block sm:group-hover/win:opacity-100">
                    {c.hero.smartscreenNote}
                  </div>
                </div>
                <a
                  href={WINDOWS_INSTALLER_URL}
                  onClick={onExeClick}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border px-6 py-3.5 text-sm font-semibold text-foreground transition hover:border-brand hover:text-brand-deep"
                >
                  <Download className="h-4 w-4" />
                  {lang === "fr" ? "Installeur .exe" : ".exe installer"}
                </a>
                <a
                  href={SNAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={trackSnapDownload}
                  aria-label={
                    lang === "fr"
                      ? "Télécharger InOneShot sur le Snap Store"
                      : "Get InOneShot from the Snap Store"
                  }
                  className="inline-flex items-center justify-center rounded-lg border border-border transition-opacity hover:opacity-90"
                >
                  <img
                    src="https://snapcraft.io/en/light/install.svg"
                    width={204}
                    height={60}
                    alt={
                      lang === "fr" ? "Disponible sur le Snap Store" : "Get it from the Snap Store"
                    }
                    loading="lazy"
                    className="h-[52px] w-auto"
                  />
                </a>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={trackPlayStoreDownload}
                  aria-label={
                    lang === "fr"
                      ? "Télécharger InOneShot sur Google Play"
                      : "Get InOneShot on Google Play"
                  }
                  className={`inline-flex items-center justify-center rounded-lg border border-border transition-opacity hover:opacity-90 ${isAndroid ? "order-first col-span-2" : ""}`}
                >
                  <img
                    src={`https://play.google.com/intl/en_us/badges/static/images/badges/${lang === "fr" ? "fr" : "en"}_badge_web_generic.png`}
                    width={200}
                    height={60}
                    alt={lang === "fr" ? "Disponible sur Google Play" : "Get it on Google Play"}
                    loading="lazy"
                    className="h-[52px] w-auto"
                  />
                </a>
                <a
                  href={LINUX_URL}
                  onClick={trackLinuxDownload}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border px-6 py-3.5 text-sm font-semibold text-foreground transition hover:border-brand hover:text-brand-deep"
                >
                  <Download className="h-4 w-4" />
                  {c.hero.btnLinux}
                </a>
                <a
                  href={LINUX_TAR_URL}
                  onClick={trackLinuxTarDownload}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border px-6 py-3.5 text-sm font-semibold text-foreground transition hover:border-brand hover:text-brand-deep"
                >
                  <Download className="h-4 w-4" />
                  {c.hero.btnLinuxTar}
                </a>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{c.hero.subText}</p>
              <DownloadCounter lang={lang} />
            </Reveal>
            <Reveal instant delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                {c.hero.badges.map((badge, i) => {
                  const Icon = [ShieldCheck, CreditCard, Zap][i] ?? ShieldCheck;
                  return (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-3 py-1.5 text-xs font-medium text-brand-deep"
                    >
                      <Icon className="h-3.5 w-3.5 text-brand" /> {badge}
                    </span>
                  );
                })}
              </div>
            </Reveal>
            <Reveal instant delay={280}>
              <p className="mt-4 max-w-xl text-sm font-medium text-brand-deep">{c.hero.stat}</p>
            </Reveal>
          </div>

          {/* Right — app window with merge demo */}
          {/* Natural height, centred against the copy: stretched to the column height the
              merge demo left a big empty white block in the middle */}
          <Reveal instant delay={160} className="md:self-center">
            <div className="relative">
              <div className="pointer-events-none absolute -top-3 right-4 z-20 hidden items-center gap-1.5 rounded-full border border-brand/30 bg-card px-3 py-1.5 text-xs font-medium text-brand-deep shadow-sm sm:inline-flex">
                <QrCode className="h-3.5 w-3.5" /> {c.hero.floating.topLeft}
              </div>
              <div className="pointer-events-none absolute -bottom-3 -right-3 z-20 hidden items-center gap-1.5 rounded-full border border-energy/30 bg-card px-3 py-1.5 text-xs font-medium text-energy shadow-sm sm:inline-flex">
                <ShieldCheck className="h-3.5 w-3.5" /> {c.hero.floating.bottomRight}
              </div>
              <div className="flex flex-col rounded-2xl border border-border bg-card shadow-xl shadow-slate-900/5">
                <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                  <span className="ml-2 text-xs font-medium text-muted-foreground">
                    {c.hero.window.title}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-8 sm:p-10">
                  <MergeDemo lang={lang} />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DEMO VIDEO (placeholder) */}
      <section className="border-t border-border bg-muted py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              {c.video.caption}
            </p>
            <div className="mx-auto aspect-video w-full overflow-hidden rounded-xl border border-border bg-card">
              <iframe
                className="h-full w-full"
                src={lang === "fr" ? "/video_promo_fr.html" : "/video_promo_en.html"}
                title={c.video.caption}
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ANDROID TUTORIAL VIDEO */}
      <section id="tutoriel-android" className="border-t border-border py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3.5 py-1.5 text-xs font-semibold text-brand-deep">
              <Smartphone className="h-4 w-4 text-brand" /> {c.androidVideo.tag}
            </div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              {c.androidVideo.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
              {c.androidVideo.description}
            </p>
            <div className="mx-auto mt-8 aspect-video w-full max-w-3xl overflow-hidden rounded-xl border border-border bg-black shadow-lg">
              <video
                key={lang}
                controls
                playsInline
                preload="none"
                poster={lang === "fr" ? "/videos/thumbnail_fr.webp" : "/videos/thumbnail_en.webp"}
                className="h-full w-full object-cover"
              >
                <source
                  src={
                    lang === "fr"
                      ? "/videos/tutoriel_inoneshot_fr_16x9.mp4"
                      : "/videos/tutoriel_inoneshot_en_16x9.mp4"
                  }
                  type="video/mp4"
                />
                <track
                  src={lang === "fr" ? "/videos/subtitles_fr.vtt" : "/videos/subtitles_en.vtt"}
                  kind="captions"
                  srcLang={lang}
                  label={c.androidVideo.trackLabel}
                />
                {lang === "fr"
                  ? "Votre navigateur ne prend pas en charge la lecture vidéo."
                  : "Your browser does not support the video tag."}
              </video>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              {c.androidVideo.keyPoints.map((point) => (
                <span
                  key={point}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-foreground"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand" /> {point}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackPlayStoreDownload}
                aria-label={c.androidVideo.playStoreAria}
                className="inline-flex items-center justify-center rounded-lg border border-border transition-opacity hover:opacity-90"
              >
                <img
                  src={`https://play.google.com/intl/en_us/badges/static/images/badges/${lang === "fr" ? "fr" : "en"}_badge_web_generic.png`}
                  width={200}
                  height={60}
                  alt={c.androidVideo.playStoreAlt}
                  loading="lazy"
                  className="h-[52px] w-auto"
                />
              </a>
              <a
                href={c.androidVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCrossLink("youtube_tutorial")}
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition hover:border-red-500 hover:text-red-600"
              >
                <Youtube className="h-5 w-5 text-red-600" />
                {c.androidVideo.youtubeBtn}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PAIN & SOLUTION */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.pain.title}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{c.pain.text}</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="mb-12 text-center">
              <h3 className="text-xl font-semibold tracking-tight">{c.pain.solutionTitle}</h3>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {/* FR lists professions here, EN lists the 3 steps: pick icons that match each */}
            {(lang === "fr" ? [Scale, Users, Briefcase] : [UploadCloud, MousePointerClick, Files]).map((Icon, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 ring-1 ring-brand/20">
                    <Icon className="h-7 w-7 text-brand" />
                  </div>
                  <p className="text-sm font-medium leading-relaxed">{c.pain.steps[i]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="border-t border-border bg-muted py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.how.title}</h2>
              <p className="mt-3 text-muted-foreground">{c.how.subtitle}</p>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {[FileSpreadsheet, MousePointerClick, Download].map((Icon, i) => {
              const s = c.how.steps[i];
              const num = String(i + 1).padStart(2, "0");
              return (
                <Reveal key={i} delay={i * 100}>
                  <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md">
                    {/* Real app screenshot for each step (public/steps/step-N.webp) */}
                    <img
                      src={`/steps/step-${i + 1}.webp`}
                      alt={s.title}
                      width={960}
                      height={600}
                      loading="lazy"
                      className="aspect-[16/10] w-full border-b border-border object-cover object-top"
                    />
                    <div className="relative p-6">
                      <div className="absolute right-6 top-5 text-4xl font-bold text-brand/10">
                        {num}
                      </div>
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 ring-1 ring-brand/20">
                        <Icon className="h-5 w-5 text-brand" />
                      </div>
                      <h3 className="text-lg font-semibold">{s.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="border-t border-border py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="mb-14 text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.pricing.title}</h2>
              <p className="mt-3 text-muted-foreground">{c.pricing.subtitle}</p>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {/* FREE */}
            <Reveal>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-8 shadow-sm">
                <div>
                  <h3 className="text-lg font-semibold">{c.pricing.free.name}</h3>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-5xl font-bold tracking-tight">
                      {c.pricing.free.price}
                    </span>
                  </div>
                </div>
                <ul className="mt-8 space-y-3 text-sm">
                  {c.pricing.free.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={trackStoreDownload}
                  className="mt-8 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold transition hover:border-brand/40 hover:bg-muted"
                >
                  <Download className="h-4 w-4" /> {c.pricing.free.cta}
                </a>
              </div>
            </Reveal>

            {/* PRO */}
            <Reveal delay={100}>
              <div className="relative flex h-full flex-col rounded-2xl border-2 border-primary/50 bg-gradient-to-br from-brand/5 via-card to-card p-8 shadow-xl shadow-primary/10">
                <div>
                  <h3 className="text-lg font-semibold">{c.pricing.pro.name}</h3>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-5xl font-bold tracking-tight">{c.pricing.pro.price}</span>
                    <span className="text-sm text-muted-foreground">{c.pricing.pro.priceNote}</span>
                  </div>
                  <p className="mt-2 text-sm text-brand-deep">{c.pricing.pro.tagline}</p>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand-deep">
                    <CheckCircle2 className="h-3 w-3" /> {REASSURANCE_COPY[lang][reassuranceVariant]}
                  </div>
                </div>
                {c.pricing.pro.promo && (
                  <div className="mt-5 rounded-xl border border-dashed border-energy/50 bg-energy/5 p-4 text-center">
                    <p className="text-sm font-bold text-energy">
                      {c.pricing.pro.promo.title} — {c.pricing.pro.promo.detail}
                    </p>
                    <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                      <span className="rounded-md bg-energy/15 px-2 py-0.5 font-mono text-sm font-bold tracking-wider text-energy">
                        {c.pricing.pro.promo.code}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {c.pricing.pro.promo.applied}
                      </span>
                    </p>
                    <p className="mt-1 text-xs font-medium text-foreground/80">
                      {c.pricing.pro.promo.priceHint}
                    </p>
                  </div>
                )}
                <ul className="mt-8 space-y-3 text-sm">
                  {c.pricing.pro.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    track("begin_checkout", { variant: reassuranceVariant });
                    if (typeof gtag !== "undefined")
                      gtag("event", `begin_checkout_${reassuranceVariant}`, {
                        event_category: "engagement",
                        value: 39,
                        currency: "EUR",
                      });
                  }}
                  className="mt-8 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition hover:bg-brand-deep"
                >
                  {c.pricing.pro.cta}
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <p className="mt-8 text-center text-sm text-muted-foreground">{c.pricing.comparison}</p>
          </Reveal>
        </div>
      </section>

      {/* 3 PILLARS */}
      <section id="pillars" className="border-t border-border bg-muted py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.pillars.title}</h2>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {c.pillars.cards.map((card, i) => {
              const Icon = pillarIcons[card.icon];
              return (
                <Reveal key={i} delay={i * 100}>
                  <div className="group relative h-full rounded-2xl border border-border bg-card p-8 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 ring-1 ring-brand/20">
                      <Icon className="h-6 w-6 text-brand" />
                    </div>
                    <h3 className="text-lg font-semibold">{card.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{card.desc}</p>
                    {card.badge && (
                      <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-energy/10 px-3 py-1 text-xs font-medium text-energy">
                        <Sparkles className="h-3 w-3" /> {card.badge}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPARE */}
      <section id="compare" className="border-t border-border py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="mb-10 text-center">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-deep">
                {c.compare.eyebrow}
              </p>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.compare.title}</h2>
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">{c.compare.subtitle}</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            {/* Phones: one card per tool instead of a 680px-wide table that scrolls sideways */}
            <div className="space-y-3 md:hidden">
              {c.compare.rows.map((row, i) => (
                <div
                  key={i}
                  className={`rounded-2xl border p-4 shadow-sm ${row.highlight ? "border-primary/50 bg-brand/5" : "border-border bg-background"}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold" translate="no">{row.name}</span>
                        {row.badge && (
                          <span className="rounded-md bg-primary px-2 py-0.5 text-[10px] font-medium text-primary-foreground">
                            {row.badge}
                          </span>
                        )}
                      </div>
                      {row.sub && (
                        <span className={`mt-0.5 block text-xs ${row.highlight ? "text-brand-deep" : "text-muted-foreground"}`}>
                          {row.sub}
                        </span>
                      )}
                    </div>
                    <span className={`shrink-0 text-sm ${row.highlight ? "font-semibold text-brand-deep" : "text-muted-foreground"}`}>
                      {row.price}
                    </span>
                  </div>
                  <dl className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                    {[
                      { label: c.compare.cols.local, s: row.local, n: row.localNote },
                      { label: c.compare.cols.advanced, s: row.advanced, n: row.advancedNote },
                      { label: c.compare.cols.batch, s: row.batch, n: row.batchNote },
                    ].map((cell) => (
                      <div key={cell.label} className="rounded-lg bg-muted/60 px-1 py-2">
                        <dt className="text-muted-foreground">{cell.label}</dt>
                        <dd className="mt-1 flex flex-col items-center">
                          <StatusIcon s={cell.s} />
                          {cell.n && <span className="mt-0.5 text-[11px] leading-tight text-muted-foreground">{cell.n}</span>}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            <div className="hidden overflow-x-auto rounded-2xl border border-border shadow-sm md:block">
              <table className="w-full min-w-[680px] text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted">
                    <th className="px-4 py-4 text-left font-semibold"></th>
                    <th className="px-3 py-4 text-center font-semibold text-muted-foreground">
                      {c.compare.cols.local}
                    </th>
                    <th className="px-3 py-4 text-center font-semibold text-muted-foreground">
                      {c.compare.cols.advanced}
                    </th>
                    <th className="px-3 py-4 text-center font-semibold text-muted-foreground">
                      {c.compare.cols.batch}
                    </th>
                    <th className="px-3 py-4 text-center font-semibold text-muted-foreground">
                      {c.compare.cols.price}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {c.compare.rows.map((row, i) => (
                    <tr
                      key={i}
                      className={`border-b border-border/70 last:border-b-0 ${row.highlight ? "bg-brand/5" : i % 2 === 0 ? "bg-background" : "bg-muted/40"}`}
                    >
                      <td
                        className={`px-4 py-4 ${row.highlight ? "border-l-2 border-primary" : ""}`}
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold" translate="no">
                            {row.name}
                          </span>
                          {row.badge && (
                            <span className="rounded-md bg-primary px-2 py-0.5 text-[10px] font-medium text-primary-foreground">
                              {row.badge}
                            </span>
                          )}
                        </div>
                        {row.sub && (
                          <span
                            className={`mt-1 block text-xs ${row.highlight ? "text-brand-deep" : "text-muted-foreground"}`}
                          >
                            {row.sub}
                          </span>
                        )}
                      </td>
                      <CompareCell status={row.local} note={row.localNote} />
                      <CompareCell status={row.advanced} note={row.advancedNote} />
                      <CompareCell status={row.batch} note={row.batchNote} />
                      <td className="px-3 py-4 text-center align-middle">
                        <span
                          className={
                            row.highlight
                              ? "font-semibold text-brand-deep"
                              : "text-muted-foreground"
                          }
                        >
                          {row.price}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="mx-auto mt-4 max-w-3xl text-center text-xs text-muted-foreground">
              {c.compare.footnote}
            </p>
            <figure className="mx-auto mt-10 max-w-2xl border-l-2 border-primary pl-5">
              <blockquote className="text-base italic text-foreground/90">
                “{c.compare.quote}”
              </blockquote>
              <figcaption className="mt-2 text-sm text-muted-foreground">
                {c.compare.quoteAuthor}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* BIG CTA */}
      <section className="px-6 py-24">
        <Reveal>
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-brand/20 bg-gradient-to-br from-brand/8 via-card to-card p-10 shadow-sm md:p-14">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand-deep">
                  <ShieldCheck className="h-3.5 w-3.5" /> {c.big.tag}
                </div>
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.big.title}</h2>
                <p className="mt-4 max-w-xl text-muted-foreground">{c.big.desc}</p>
              </div>
              <a
                href={STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackStoreDownload}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition hover:bg-brand-deep"
              >
                <Download className="h-4 w-4" /> {c.big.cta}
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-border bg-muted py-24">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.faq.title}</h2>
            </div>
          </Reveal>
          <div className="space-y-3">
            {c.faq.items.map((item, i) => (
              <Reveal key={i} delay={i * 60}>
                <details className="group rounded-xl border border-border bg-card shadow-sm transition hover:border-brand/30">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium">
                    {item.q}
                    <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-5 text-sm text-muted-foreground">{item.a}</div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EMAIL CAPTURE */}
      <section id="newsletter" className="border-t border-border py-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <Reveal>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{c.email.title}</h2>
            <p className="mt-3 text-muted-foreground">{c.email.desc}</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!email || subscribeStatus === "sending") return;
                setSubscribeStatus("sending");
                subscribeNewsletter({ data: { email } })
                  .then((res) => setSubscribeStatus(res.ok ? "done" : "error"))
                  .catch(() => setSubscribeStatus("error"));
              }}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                {c.email.placeholder}
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={c.email.placeholder}
                className="flex-1 rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"
              />
              <button
                type="submit"
                disabled={subscribeStatus === "sending"}
                className="cursor-pointer rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-brand-deep disabled:opacity-60"
              >
                {subscribeStatus === "sending" ? c.email.sending : c.email.cta}
              </button>
            </form>
            <p className="mx-auto mt-4 max-w-md text-xs text-muted-foreground">
              {c.email.consent}{" "}
              <Link to="/privacy" className="underline transition-colors hover:text-foreground">
                {c.email.consentLink}
              </Link>
            </p>
            {subscribeStatus === "done" && (
              <p className="mt-4 text-sm text-brand-deep">{c.email.thanks}</p>
            )}
            {subscribeStatus === "error" && (
              <p className="mt-4 text-sm text-destructive">{c.email.error}</p>
            )}
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      </main>
      <footer className="border-t border-border py-12">
        <div className="mx-auto flex max-w-6xl flex-col flex-wrap items-center justify-between gap-6 px-6 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Logo />
            <a
              href="https://www.saashub.com/inoneshot?utm_source=badge&utm_campaign=badge&utm_content=inoneshot&badge_variant=color&badge_kind=approved"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCrossLink("saashub")}
              className="shrink-0"
            >
              <img
                src="https://cdn-b.saashub.com/img/badges/approved-color.png?v=1"
                alt="InOneShot.fr badge"
                width={150}
                height={60}
                loading="lazy"
                style={{ maxWidth: "150px" }}
              />
            </a>
            <a
              href="https://fazier.com/launches/inoneshot"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCrossLink("fazier")}
              className="shrink-0"
            >
              <img
                src="https://fazier.com/api/v1/public/badges/embed_image.svg?launch_id=12719&badge_type=daily&theme=light"
                alt="InOneShot - Fazier Product of the Day"
                width={255}
                height={54}
                loading="lazy"
                style={{ maxWidth: "255px" }}
              />
            </a>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackStoreDownload}
              className="transition-colors hover:text-foreground"
            >
              {c.footer.links.download}
            </a>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackPlayStoreDownload}
              className="transition-colors hover:text-foreground"
            >
              Android
            </a>
            <a href="#pricing" className="transition-colors hover:text-foreground">
              {c.footer.links.pricing}
            </a>
            <a href="#faq" className="transition-colors hover:text-foreground">
              {c.footer.links.faq}
            </a>
            <Link to="/blog" className="transition-colors hover:text-foreground">
              Blog
            </Link>
            <Link to="/publipostage-notaires" className="transition-colors hover:text-foreground">
              Cas d'usage : Notaires
            </Link>
            <Link to="/attestations-rh" className="transition-colors hover:text-foreground">
              Cas d'usage : RH
            </Link>
            <Link
              to="/organismes-formation-qualiopi"
              className="transition-colors hover:text-foreground"
            >
              {lang === "fr" ? "Cas d'usage : Formation Qualiopi" : "Use case: Training Certificates"}
            </Link>
            <Link to="/inspecteur-champs-pdf" className="transition-colors hover:text-foreground">
              {lang === "fr"
                ? "Outil gratuit : Inspecteur de champs PDF"
                : "Free tool: PDF Field Inspector"}
            </Link>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCrossLink("youtube")}
              className="transition-colors hover:text-foreground"
            >
              {c.footer.links.youtube}
            </a>
            <Link to="/privacy" className="transition-colors hover:text-foreground">
              {c.footer.links.privacy}
            </Link>
            <Link to="/legal" className="transition-colors hover:text-foreground">
              {c.footer.links.legal}
            </Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-foreground">
              {c.footer.links.contact}
            </a>
          </nav>
          <p className="text-xs text-muted-foreground">{c.footer.copy}</p>
          <p className="text-xs text-muted-foreground">
            <a
              href="https://www.lafabriknumerique.fr"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCrossLink("lafabriknumerique")}
              className="underline transition-colors hover:text-foreground"
            >
              {c.footer.madeBy}
            </a>
            {" · "}
            <a
              href="https://voxcutpro.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCrossLink("voxcut")}
              className="underline transition-colors hover:text-foreground"
            >
              {c.footer.alsoCheck}
            </a>
            {" · "}
            <a
              href="https://vectorpop.fr"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCrossLink("vectorpop")}
              className="underline transition-colors hover:text-foreground"
            >
              {c.footer.alsoCheckVectorPop}
            </a>
            {" · "}
            <a
              href="https://nyctale.fr"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCrossLink("nyctale")}
              className="underline transition-colors hover:text-foreground"
            >
              Nyctale
            </a>
            {" · "}
            <a
              href="https://www.vidscope.fr"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCrossLink("vidscope")}
              className="underline transition-colors hover:text-foreground"
            >
              VidScope
            </a>
            {" · "}
            <a
              href="https://votreassistantia.fr"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCrossLink("votreassistantia")}
              className="underline transition-colors hover:text-foreground"
            >
              VotreAssistantIA
            </a>
          </p>
          <a
            href="https://fazier.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fazier"
          >
            <img
              src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=light"
              alt="Launched on Fazier"
              className="h-10 w-auto"
              loading="lazy"
            />
          </a>
        </div>
      </footer>
      {installHelp && (
        <InstallHelp lang={lang} storeUrl={STORE_URL} onClose={() => setInstallHelp(false)} />
      )}
    </div>
  );
}
