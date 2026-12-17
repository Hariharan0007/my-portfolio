type SectionProps = {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

const Section = ({ id, title, subtitle, children }: SectionProps) => (
  <section id={id} className="relative w-full border-t border-white/10 px-5 py-20 sm:px-8 md:py-28">
    <div className="mx-auto w-full max-w-6xl">
      <header className="mb-12 md:mb-16">
        <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h2>
        {subtitle && <p className="mt-4 max-w-[60ch] text-base text-gray-400 md:text-lg">{subtitle}</p>}
      </header>
      {children}
    </div>
  </section>
);

export default Section;
