import { useState, useEffect } from "react";
import { personal } from "../data/profile";
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiLoader } from "react-icons/fi";
import { downloadCVAsPDF, setLoadingCallback } from "../utils/downloadCV";

export default function Contact() {
  const [isLoading, setIsLoading] = useState(false);

  // Configurer le callback de chargement
  useEffect(() => {
    setLoadingCallback(setIsLoading);
  }, []);

  const handleDownload = async () => {
    setIsLoading(true);
    try {
      await downloadCVAsPDF();
    } finally {
      // Le callback sera appelé par downloadCVAsPDF
    }
  };

  return (
    <section id="contact" className="container-section py-20">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Contact</h2>
      <div className="mt-12 grid gap-8 md:grid-cols-[1.1fr_1fr]">
        <div className="surface-card px-6 py-8">
          <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-200">
            <li className="flex items-center gap-3">
              <FiMail className="text-blue-500 dark:text-sky-300" />{" "}
              <a href={`mailto:${personal.email}`} className="font-medium text-slate-800 hover:text-blue-600 dark:text-white">
                {personal.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FiPhone className="text-blue-500 dark:text-sky-300" />{" "}
              <a href={`tel:${personal.phone}`} className="font-medium text-slate-800 hover:text-blue-600 dark:text-white">
                {personal.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FiMapPin className="text-blue-500 dark:text-sky-300" /> {personal.location}
            </li>
            <li className="flex items-center gap-3">
              <FiLinkedin className="text-blue-500 dark:text-sky-300" />{" "}
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="font-medium text-slate-800 hover:text-blue-600 dark:text-white">
                LinkedIn
              </a>
            </li>
          </ul>
          <button 
            id="cv"
            className="btn-primary mt-6 inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed" 
            onClick={handleDownload}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <FiLoader className="animate-spin" />
                Génération du PDF...
              </>
            ) : (
              "Télécharger le CV"
            )}
          </button>
        </div>
        <div className="surface-card px-6 py-8">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Discutons de votre besoin</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Disponible immédiatement pour une alternance (1 semaine école / 3 semaines entreprise).
          </p>
          <form className="mt-6 grid gap-3">
            <input className="contact-field" placeholder="Votre nom" />
            <input type="email" className="contact-field" placeholder="Votre email" />
            <textarea rows="4" className="contact-field" placeholder="Votre message" />
            <button type="button" className="btn-primary justify-center">Envoyer</button>
          </form>
        </div>
      </div>
    </section>
  );
}


