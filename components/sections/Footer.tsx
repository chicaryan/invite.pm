export default function Footer() {
  const year = new Date().getFullYear();
  const links = [
    ["About", "#about"], ["Journey", "#journey"], ["Skills", "#skills"],
    ["Teachings", "#teachings"], ["Gallery", "#gallery"], ["Contact", "#contact"],
  ];

  return (
    <footer className="border-t border-border py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <p className="text-xs text-muted-foreground">
          © {year} Ryan Jr. A. Chica — Ethical Hacking Educator & AI Systems Architect
        </p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-xs text-muted-foreground hover:text-white transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
