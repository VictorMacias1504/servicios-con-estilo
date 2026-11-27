/**
 * Golden seam that separates two page sections: a thin metallic gold band
 * with a bright sheen in the middle and a small diamond jewel on the centre line.
 */
export function SectionDivider() {
  return (
    <div aria-hidden className="bg-edu-gold-seam relative z-10 h-1.5 w-full shrink-0">
      <span className="absolute inset-x-0 top-0 h-px bg-edu-dark/50" />
      <span className="absolute inset-x-0 bottom-0 h-px bg-edu-dark/60" />
      <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-edu-dark/45 bg-edu-gold-bright shadow-edu-gold" />
    </div>
  );
}
