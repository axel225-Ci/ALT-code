import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Send, Sparkles, Shield, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectInquiryModal: React.FC<ProjectInquiryModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Plateforme Web & Expérience Immersive',
    timeline: '1 à 3 mois',
    budget: '$15k - $30k',
    details: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setStep('form');
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep('success');
    }, 800);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl bg-white dark:bg-[#101116] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl z-10 my-auto text-[#0a0b0e] dark:text-white overflow-hidden transition-colors"
        >
          {/* Subtle Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#0066ff]/15 rounded-full blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-black/[0.08] dark:border-white/[0.08]">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0066ff] animate-ping" />
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4]">
                NOUVEAU PROJET // ALT-CODE STUDIO
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-black/[0.06] hover:bg-black/10 dark:bg-white/[0.06] dark:hover:bg-white/10 text-neutral-800 dark:text-white transition-colors"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {step === 'success' ? (
            <div className="py-12 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#0066ff]/20 border border-[#0066ff] mx-auto flex items-center justify-center text-[#0066ff]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-display font-bold uppercase">Brief validé</h3>
              <p className="text-sm text-neutral-600 dark:text-[#8e92a4] max-w-md mx-auto leading-relaxed">
                Merci <strong className="text-[#0a0b0e] dark:text-white">{formData.name}</strong>. Nos directeurs de
                création et architectes techniques étudient votre projet et vous transmettent un
                retour sous 24h ouvrées.
              </p>
              <button
                onClick={onClose}
                className="px-8 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#0066ff] hover:bg-[#1a75ff] transition-all shadow-lg shadow-[#0066ff]/25"
              >
                Fermer
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 pt-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight">
                  Construisons quelque chose de grand.
                </h2>
                <p className="text-xs text-neutral-500 dark:text-[#8e92a4] mt-1">
                  Remplissez ce brief concis pour planifier notre premier call technique.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#8e92a4] mb-1.5">
                    Votre nom *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Marc Dubois"
                    className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/[0.08] text-sm text-[#0a0b0e] dark:text-white placeholder-neutral-400 dark:placeholder-white/20 focus:outline-none focus:border-[#0066ff]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#8e92a4] mb-1.5">
                    Email professionnel *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="marc@entreprise.com"
                    className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/[0.08] text-sm text-[#0a0b0e] dark:text-white placeholder-neutral-400 dark:placeholder-white/20 focus:outline-none focus:border-[#0066ff]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#8e92a4] mb-1.5">
                  Nature de l’intervention
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-neutral-100 dark:bg-[#14151d] border border-black/[0.08] dark:border-white/[0.08] text-sm text-[#0a0b0e] dark:text-white focus:outline-none focus:border-[#0066ff]"
                >
                  <option value="Plateforme Web & Expérience Immersive">
                    Plateforme Web &amp; Expérience Immersive
                  </option>
                  <option value="Application Mobile (iOS / Android)">
                    Application Mobile (iOS / Android)
                  </option>
                  <option value="Conception & Développement Produit (MVP)">
                    Conception &amp; Développement Produit (MVP)
                  </option>
                  <option value="UI/UX & Design System modulaire">
                    UI/UX &amp; Design System modulaire
                  </option>
                  <option value="Refonte d’architecture Cloud & Performance">
                    Refonte d’architecture Cloud &amp; Performance
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#8e92a4] mb-1.5">
                  Objectifs et contexte du projet *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  placeholder="Quels sont les objectifs clés, les utilisateurs cibles et vos exigences particulières ?"
                  className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/[0.08] text-sm text-[#0a0b0e] dark:text-white placeholder-neutral-400 dark:placeholder-white/20 focus:outline-none focus:border-[#0066ff] resize-none"
                />
              </div>

              {/* Guarantees row */}
              <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 dark:text-[#8e92a4] pt-2 border-t border-black/[0.06] dark:border-white/[0.06]">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#0066ff]" /> Réponse garantie sous 24h
                </span>
                <span className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> Accord NDA de confidentialité
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#0066ff] hover:bg-[#1a75ff] disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-xl shadow-[#0066ff]/30"
              >
                {isSubmitting ? (
                  <span>Transmission...</span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Envoyer le brief au studio</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
