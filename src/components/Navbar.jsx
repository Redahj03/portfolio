import { useEffect, useState } from "react";
import { FiMenu, FiX, FiDownload, FiLoader } from "react-icons/fi";
import { downloadCVAsPDF, setLoadingCallback } from "../utils/downloadCV";

const links = [
  { href: "#accueil", label: "Accueil" },
  { href: "#experiences", label: "Expériences" },
  { href: "#formations", label: "Formations" },
  { href: "#competences", label: "Compétences" },
  { href: "#projets", label: "Projets" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isLoadingCV, setIsLoadingCV] = useState(false);

  useEffect(() => {
    // Forcer le mode sombre
    document.documentElement.classList.add('dark');
    // Configurer le callback de chargement
    setLoadingCallback(setIsLoadingCV);
  }, []);

  const handleDownload = async () => {
    setIsLoadingCV(true);
    try {
      await downloadCVAsPDF();
    } finally {
      // Le callback sera appelé par downloadCVAsPDF
    }
  };

  return (
    <header
      className="dark sticky top-0 z-50 border-b border-white/10 bg-slate-900/60 backdrop-blur-xl transition duration-500"
    >
      <nav className="container-section flex items-center justify-between py-4">
        <a
          href="#accueil"
          className="text-lg font-semibold tracking-tight text-slate-900 transition hover:text-blue-600 dark:text-white"
        >
          Mohamed EL HAJJAJI
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-slate-100"
            >
              {l.label}
            </a>
          ))}
          <button 
            className="btn-primary text-sm inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleDownload}
            disabled={isLoadingCV}
          >
            {isLoadingCV ? (
              <>
                <FiLoader className="animate-spin" />
                Génération...
              </>
            ) : (
              "Télécharger CV"
            )}
          </button>
        </div>
        <button
          className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-2 text-slate-100 transition hover:border-sky-400/70"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden border-t border-white/10 bg-slate-900/70 px-4 py-3 backdrop-blur">
          <div className="container-section flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-2xl px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <button 
              className="btn-primary w-full justify-center text-sm inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleDownload}
              disabled={isLoadingCV}
            >
              {isLoadingCV ? (
                <>
                  <FiLoader className="animate-spin" />
                  Génération...
                </>
              ) : (
                <>
                  <FiDownload /> CV
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}


