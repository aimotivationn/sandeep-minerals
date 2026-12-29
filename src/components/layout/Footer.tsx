import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Linkedin, Facebook, Instagram, Award } from "lucide-react";
import { products, CONTACT, COMPANY } from "@/lib/site-data";

import logo from "@/assets/logo.png";

const CERTIFICATE_URL = "/certificates/iso-9001-2015-sandeep-mineral-industries.pdf";

export function Footer() {
  return (
    <footer className="bg-navy text-primary-foreground/80">
      <div className="container-px grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Sandeep Mineral Industries"
              className="h-11 w-11 object-contain"
            />
            <span className="font-display text-base font-bold text-primary-foreground">
              Sandeep Mineral Industries
            </span>
          </Link>

          <p className="mt-4 text-sm leading-relaxed">
            A family-run mineral manufacturing and processing business founded in Alwar, Rajasthan in {COMPANY.founded}, serving industrial customers across India.
          </p>

          <Link
            to="/quality"
            className="mt-5 inline-flex items-center gap-2 rounded-lg border border-gold/40 bg-primary-foreground/5 px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-gold/15"
          >
            <Award className="h-4 w-4 text-gold" />
            ISO 9001:2015 Certified
          </Link>

          <div className="mt-5 flex gap-3">
            {[
              { Icon: Linkedin, link: "https://www.linkedin.com/company/sandeep-mineral-industries/" },
              { Icon: Facebook, link: "https://www.facebook.com/SandeepMineralIndusteries" },
              { Icon: Instagram, link: "https://www.instagram.com/sandeepmineralindusteries?igsh=MWZrMWcydTNmbWU2ag==" },
            ].map(({ Icon, link }, i) => (
              <a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Social link"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-gold hover:text-secondary-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { label: "About Us", to: "/about" },
              { label: "Quality & ISO Certificate", to: "/quality" },
              { label: "Manufacturing", to: "/manufacturing" },
              { label: "Our Goal", to: "/our-goal" },
              { label: "Export & Packaging", to: "/export-packaging" },
              { label: "Download Center", to: "/downloads" },
              { label: "Blog", to: "/blog" },
              { label: "FAQ", to: "/faq" },
              { label: "Careers", to: "/careers" },
              { label: "Contact", to: "/contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={CERTIFICATE_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">
                Open ISO Certificate PDF
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground">
            Products
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {products.map((p) => (
              <li key={p.slug}>
                <Link
                  to="/products/$slug"
                  params={{ slug: p.slug }}
                  className="transition-colors hover:text-gold"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground">
            Contact
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold" />
              <span>{CONTACT.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="h-4 w-4 flex-shrink-0 text-gold" />
              <a href={`tel:${CONTACT.phone.replace(/\\s/g, "")}`} className="hover:text-gold">
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="h-4 w-4 flex-shrink-0 text-gold" />
              <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-gold">
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container-px flex flex-col items-center justify-between gap-2 py-5 text-xs text-primary-foreground/60 md:flex-row">
          <p>© 2026 Sandeep Mineral Industries. All Rights Reserved.</p>
          <p>Premium Industrial Minerals · Rajasthan, India</p>
        </div>
      </div>
    </footer>
  );
}
