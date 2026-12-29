import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Microscope,
  Palette,
  Droplets,
  Scale,
  FlaskConical,
  Sun,
  Lightbulb,
  CloudDrizzle,
  Layers,
  Gauge,
  TestTube,
  Award,
  Download,
  ExternalLink,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CTABand } from "@/components/CTABand";
import { IsoBadge } from "@/components/IsoBadge";
import { ProcessFlow } from "@/components/ProcessFlow";
import { labTests } from "@/lib/site-data";
import qualityImg from "@/assets/product-white-pigment.jpg";

const CERTIFICATE_URL = "/certificates/iso-9001-2015-sandeep-mineral-industries.pdf";

export const Route = createFileRoute("/quality")({
  head: () => ({
    meta: [
      { title: "ISO 9001:2015 Certification & Quality | Sandeep Mineral Industries" },
      {
        name: "description",
        content:
          "Explore the ISO 9001:2015 Quality Management System certification of Sandeep Mineral Industries, independently assessed by QRO, alongside our production quality checks.",
      },
      { property: "og:title", content: "ISO 9001:2015 Certification & Quality | Sandeep Mineral Industries" },
      { property: "og:description", content: "Our quality commitment, ISO 9001:2015 certification and production-batch quality checks." },
      { property: "og:url", content: "/quality" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/quality" }],
  }),
  component: Quality,
});

const testIcons = [
  Microscope,
  Palette,
  Droplets,
  Scale,
  FlaskConical,
  Sun,
  Lightbulb,
  CloudDrizzle,
  Layers,
  Gauge,
  TestTube,
];

function Quality() {
  return (
    <>
      <PageHero
        eyebrow="Quality"
        crumb="Quality"
        title="Quality Checks for Consistent Production"
        subtitle="Every production batch is subject to quality checks designed to maintain consistency and meet customer requirements."
        backgroundImage={qualityImg}
      />

      {/* QUALITY ASSURANCE */}
      <section className="bg-background py-16 md:py-20">
        <div className="container-px grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Quality Assurance</span>
            <h2 className="mt-3 text-3xl md:text-4xl">Quality Checks at Each Production Stage</h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Every production batch is subject to quality checks designed to maintain consistency
              and meet customer requirements.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex lg:justify-end">
            <IsoBadge />
          </Reveal>
        </div>
      </section>

      {/* ISO CERTIFICATE */}
      <section id="iso-certificate" className="bg-muted py-20 md:py-24">
        <div className="container-px">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="eyebrow">Independent Certification</span>
              <h2 className="mt-3 text-3xl md:text-4xl">ISO 9001:2015 Quality Management System</h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Sandeep Mineral Industries has been independently assessed by QRO and certified
                against the requirements of ISO 9001:2015 for its quality management system.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <div className="card-elegant p-7 md:p-9">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                  <Award className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-2xl">Certified by QRO</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  The certification covers the Quality Management System for the manufacture and
                  supply of minerals.
                </p>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Certified organisation
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-navy">
                    Sandeep Mineral Industries
                  </p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Scope of certification
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    Manufacturer &amp; Supplier of Minerals
                  </p>
                  <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                    Certificate lists the Rajgarh, Alwar and Maval, Abu Road, Rajasthan locations.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={CERTIFICATE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy/90"
                  >
                    <ExternalLink className="h-4 w-4" />
                    View Certificate
                  </a>
                  <a
                    href={CERTIFICATE_URL}
                    download="Sandeep-Mineral-Industries-ISO-9001-2015-Certificate.pdf"
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-background"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-elevated">
                <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
                  <div>
                    <p className="font-semibold text-navy">Certificate of Registration</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">ISO 9001:2015 · QRO</p>
                  </div>
                  <span className="rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold text-navy">
                    Official PDF
                  </span>
                </div>
                <iframe
                  src={`${CERTIFICATE_URL}#view=FitH`}
                  title="Sandeep Mineral Industries ISO 9001:2015 certificate issued by QRO"
                  className="h-[520px] w-full bg-white sm:h-[620px]"
                  loading="lazy"
                />
                <div className="border-t border-border px-5 py-3 text-center text-xs text-muted-foreground">
                  If the preview does not load in your browser, use View Certificate or Download PDF.
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* LAB TESTS */}
      <section className="bg-background py-20 md:py-28">
        <div className="container-px">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <span className="eyebrow">Quality Assurance</span>
              <h2 className="mt-3 text-3xl md:text-4xl">Batch Checks for Consistent Supply</h2>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {labTests.map((t, i) => {
              const Icon = testIcons[i] ?? Microscope;
              return (
                <Reveal key={t.name} delay={i * 0.05}>
                  <div className="card-elegant group h-full p-7 hover:-translate-y-1.5 hover:shadow-elevated">
                    <motion.div
                      whileHover={{ rotate: -8, scale: 1.08 }}
                      transition={{ type: "spring", stiffness: 260, damping: 16 }}
                      className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold"
                    >
                      <Icon className="h-6 w-6" />
                    </motion.div>
                    <h3 className="mt-5 text-base">{t.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS FLOW */}
      <section className="bg-navy py-20 md:py-28">
        <div className="container-px">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <span className="eyebrow">Controlled Process</span>
              <h2 className="mt-3 text-3xl text-primary-foreground md:text-4xl">
                Quality Checkpoints from Mining to Dispatch
              </h2>
            </Reveal>
          </div>
          <ProcessFlow dark />
        </div>
      </section>

      <CTABand />
    </>
  );
}
