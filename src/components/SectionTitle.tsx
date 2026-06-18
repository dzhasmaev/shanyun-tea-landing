type SectionTitleProps = {
  title: string;
  subtitle?: string;
};

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-8 text-center">
      <p className="gold-divider mb-2 text-xs uppercase tracking-[0.28em] text-gold">
        {title}
      </p>
      {subtitle ? <p className="text-sm text-mist">{subtitle}</p> : null}
    </div>
  );
}
