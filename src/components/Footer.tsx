import { ExternalLink, Mail, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="text-center sm:text-left">
          <h3 className="font-bold text-slate-900">Final Year Project Ideas</h3>
          <p className="text-sm text-slate-500">
            Curated for students ready to build something amazing.
          </p>
        </div>
        <div className="flex items-center gap-4 text-slate-400">
          <a
            href="#"
            className="transition-colors hover:text-slate-600"
            aria-label="Website"
          >
            <Globe className="h-5 w-5" />
          </a>
          <a
            href="#"
            className="transition-colors hover:text-slate-600"
            aria-label="Contact"
          >
            <Mail className="h-5 w-5" />
          </a>
          <a
            href="#"
            className="transition-colors hover:text-slate-600"
            aria-label="External"
          >
            <ExternalLink className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
