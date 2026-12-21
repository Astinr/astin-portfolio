import { portfolio } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30 px-6 py-8 text-sm text-gray-300">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5">
        <span>© {portfolio.name}</span>
        <nav aria-label="Footer" className="flex flex-wrap gap-6">
          <a className="hover:text-cyan-300" href={portfolio.github}>GitHub</a>
          <a className="hover:text-cyan-300" href={portfolio.linkedin}>LinkedIn</a>
          <a className="hover:text-cyan-300" href="#home">Back to top ↑</a>
        </nav>
      </div>
    </footer>
  );
}
