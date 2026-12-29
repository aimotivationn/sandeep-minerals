import { Award, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const CERTIFICATE_URL = "/certificates/iso-9001-2015-sandeep-mineral-industries.pdf";

export function IsoBadge({ compact = false }: { compact?: boolean }) {
  return (
    <motion.a
      href={CERTIFICATE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View Sandeep Mineral Industries ISO 9001:2015 certificate"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -2 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-flex items-center gap-4 rounded-2xl border border-gold/40 bg-gold/10 transition-colors hover:bg-gold/15 ${
        compact ? "px-5 py-3" : "px-7 py-5"
      }`}
    >
      <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gold text-secondary-foreground">
        <Award className="h-6 w-6" />
      </span>
      <span className="text-left">
        <span className="block font-display text-lg font-extrabold text-navy">ISO 9001:2015</span>
        <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Quality Management System · View Certificate
        </span>
      </span>
      <ExternalLink className="h-4 w-4 flex-shrink-0 text-navy" />
    </motion.a>
  );
}
