import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Copy, Check, MessageSquare, Mail, MapPin, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

export const ContactSection: React.FC = () => {
  const { t, isFrench } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: isFrench ? 'Plateforme Web & Expérience' : 'Web Platform & Experience',
    budget: '$15k - $30k',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const projectTypes = isFrench
    ? [
        'Plateforme Web & Expérience',
        'Application Mobile (iOS / Android)',
        'MVP Produit Digital',
        'Design System UI/UX',
        'Infrastructure Cloud Sur-Mesure',
      ]
    : [
        'Web Platform & Experience',
        'Mobile Application (iOS / Android)',
        'Digital Product MVP',
        'UI/UX Design System',
        'Custom Cloud Infrastructure',
      ];

  const budgetRanges = ['< $10k', '$10k - $25k', '$25k - $50k', '$50k+'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate reliable studio submission feedback
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 900);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('contact@alt-code.studio');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section
      id="contact"
      className="relative py-14 sm:py-24 lg:py-36 bg-[#f6f7f9] dark:bg-[#08080a] border-t border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300"
    >
      <div className="container-fluid">
        {/* Massive Editorial Climax Header */}
        <div className="pb-8 sm:pb-16 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-6">
            <span className="w-2 h-2 rounded-full bg-[#0066ff]" />
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4]">
              {t.contact.sectionNumber}
            </span>
          </div>

          <h2 className="text-mobile-section-title sm:text-fluid-section-title font-display font-extrabold uppercase tracking-tighter text-[#0a0b0e] dark:text-white leading-[0.95] sm:leading-[0.9]">
            {isFrench ? (
              <>
                UNE IDÉE ? <br />
                <span className="text-[#0066ff]">CONSTRUISONS-LA.</span>
              </>
            ) : (
              <>
                HAVE AN IDEA? <br />
                <span className="text-[#0066ff]">LET'S BUILD IT.</span>
              </>
            )}
          </h2>

          <p className="text-xs sm:text-base lg:text-xl text-neutral-600 dark:text-[#8e92a4] font-light max-w-2xl mt-4 sm:mt-8 leading-relaxed">
            {t.contact.description}
          </p>
        </div>

        {/* Contact Grid: Direct Coordinates (Left) + Streamlined Brief Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8 sm:pt-16">
          {/* Direct Coordinates & Channels (Left) */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div className="space-y-4 sm:space-y-6">
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4] block">
                {isFrench ? 'CANAUX DIRECTS' : 'DIRECT CHANNELS'}
              </span>

              {/* Email Copy Card */}
              <div
                onClick={copyEmail}
                className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-black/[0.08] dark:border-white/[0.08] hover:border-[#0066ff]/50 cursor-pointer transition-all group shadow-sm dark:shadow-none"
              >
                <div className="flex items-center justify-between text-xs font-mono text-neutral-500 dark:text-[#8e92a4] mb-2">
                  <span className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#0066ff]" />
                    <span>{isFrench ? 'EMAIL DU STUDIO' : 'STUDIO EMAIL'}</span>
                  </span>
                  <span className="text-[#0066ff] flex items-center gap-1">
                    {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedEmail ? (isFrench ? 'Copié !' : 'Copied!') : isFrench ? 'Copier' : 'Copy'}
                  </span>
                </div>
                <div className="text-base sm:text-xl font-display font-bold text-[#0a0b0e] dark:text-white group-hover:text-[#0066ff] transition-colors break-all sm:break-normal">
                  contact@alt-code.studio
                </div>
              </div>

              {/* WhatsApp Direct */}
              <a
                href={
                  isFrench
                    ? "https://wa.me/33600000000?text=Bonjour%20ALT-code%2C%20je%20souhaite%20discuter%20d%27un%20projet%20digital."
                    : "https://wa.me/33600000000?text=Hello%20ALT-code%2C%20I%20would%20like%20to%20discuss%20a%20digital%20project."
                }
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#101116] border border-black/[0.08] dark:border-white/[0.08] hover:border-emerald-500/50 transition-all block group shadow-sm dark:shadow-none"
              >
                <div className="flex items-center justify-between text-xs font-mono text-emerald-600 dark:text-emerald-400 mb-2">
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    <span>{isFrench ? 'WHATSAPP DIRECT' : 'DIRECT WHATSAPP'}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <div className="text-sm sm:text-lg font-display font-bold text-[#0a0b0e] dark:text-white">
                  {isFrench ? 'Échanger sur WhatsApp avec un Partner' : 'Chat on WhatsApp with a Studio Partner'}
                </div>
                <div className="text-[11px] sm:text-xs text-neutral-500 dark:text-[#8e92a4] mt-1 font-mono">
                  {isFrench ? 'Réponse rapide en direct • Studio Abidjan' : 'Fast direct response • Studio Abidjan'}
                </div>
              </a>

              {/* Location */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-black/[0.08] dark:border-white/[0.08] shadow-sm dark:shadow-none">
                <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono text-neutral-500 dark:text-[#8e92a4] mb-3">
                  <MapPin className="w-4 h-4 text-[#0066ff]" />
                  <span>{isFrench ? 'SIÈGE DU STUDIO' : 'STUDIO HEADQUARTERS'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[#0a0b0e] dark:text-white font-display font-bold text-sm">Abidjan, Côte d'Ivoire</div>
                    <div className="text-xs text-neutral-500 dark:text-[#8e92a4] font-mono mt-0.5">Cocody • GMT / UTC+0</div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                    {isFrench ? 'OUVERT' : 'OPEN'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Streamlined Brief Form (Right) */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-12 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#0f1015] border border-black/[0.08] dark:border-white/[0.08] shadow-2xl relative transition-colors">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#0066ff]/20 border border-[#0066ff] mx-auto flex items-center justify-center text-[#0066ff]">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-3xl font-display font-bold text-[#0a0b0e] dark:text-white uppercase">
                      {isFrench ? 'Brief reçu avec succès' : 'Brief Received Successfully'}
                    </h3>
                    <p className="text-neutral-600 dark:text-[#8e92a4] text-sm max-w-md mx-auto leading-relaxed">
                      {isFrench ? (
                        <>
                          Merci <strong className="text-[#0a0b0e] dark:text-white">{formData.name}</strong>. Un lead partner
                          d’ALT-code analyse votre demande et vous recontacte à l’adresse{' '}
                          <strong className="text-[#0a0b0e] dark:text-white">{formData.email}</strong> d’ici 24 heures.
                        </>
                      ) : (
                        <>
                          Thank you <strong className="text-[#0a0b0e] dark:text-white">{formData.name}</strong>. An ALT-code
                          lead partner is analyzing your brief and will contact you at{' '}
                          <strong className="text-[#0a0b0e] dark:text-white">{formData.email}</strong> within 24 hours.
                        </>
                      )}
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2.5 rounded-full text-xs font-mono text-neutral-600 dark:text-[#8e92a4] hover:text-[#0a0b0e] dark:hover:text-white bg-black/[0.05] dark:bg-white/[0.05] border border-black/10 dark:border-white/10"
                    >
                      {isFrench ? 'Envoyer un autre message' : 'Send another message'}
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Project Type Selector */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4] mb-3">
                        {isFrench ? 'TYPE DE PROJET :' : 'PROJECT TYPE :'}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {projectTypes.map((type) => (
                          <button
                            type="button"
                            key={type}
                            onClick={() => setFormData({ ...formData, projectType: type })}
                            className={`px-3.5 py-2 rounded-xl text-xs transition-all ${
                              formData.projectType === type
                                ? 'bg-[#0066ff] text-white font-semibold shadow-md shadow-[#0066ff]/30'
                                : 'bg-black/[0.03] text-neutral-600 hover:bg-black/[0.06] hover:text-[#0a0b0e] border border-black/[0.06] dark:bg-white/[0.03] dark:text-[#8e92a4] dark:hover:bg-white/[0.07] dark:hover:text-white dark:border-white/[0.06]'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Name & Email Inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4] mb-2">
                          {isFrench ? 'VOTRE NOM *' : 'YOUR NAME *'}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Alexandre Vance"
                          className="w-full px-4 py-3.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/[0.08] text-[#0a0b0e] dark:text-white placeholder-neutral-400 dark:placeholder-white/20 focus:outline-none focus:border-[#0066ff] focus:ring-1 focus:ring-[#0066ff] text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4] mb-2">
                          {isFrench ? 'EMAIL PROFESSIONNEL *' : 'WORK EMAIL *'}
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="alex@company.com"
                          className="w-full px-4 py-3.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/[0.08] text-[#0a0b0e] dark:text-white placeholder-neutral-400 dark:placeholder-white/20 focus:outline-none focus:border-[#0066ff] focus:ring-1 focus:ring-[#0066ff] text-sm"
                        />
                      </div>
                    </div>

                    {/* Company */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4] mb-2">
                        {isFrench ? 'ENTREPRISE / ORGANISATION' : 'COMPANY / ORGANIZATION'}
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Vance Capital / Studio Alpha"
                        className="w-full px-4 py-3.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/[0.08] text-[#0a0b0e] dark:text-white placeholder-neutral-400 dark:placeholder-white/20 focus:outline-none focus:border-[#0066ff] text-sm"
                      />
                    </div>

                    {/* Budget Range Selection */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4] mb-3">
                        {isFrench ? 'ENVELOPPE BUDGÉTAIRE ESTIMÉE :' : 'ESTIMATED BUDGET RANGE :'}
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {budgetRanges.map((range) => (
                          <button
                            type="button"
                            key={range}
                            onClick={() => setFormData({ ...formData, budget: range })}
                            className={`py-2 px-3 rounded-xl text-xs font-mono text-center transition-all ${
                              formData.budget === range
                                ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-bold shadow-sm'
                                : 'bg-black/[0.03] text-neutral-600 hover:bg-black/[0.06] border border-black/[0.06] dark:bg-white/[0.03] dark:text-[#8e92a4] dark:hover:bg-white/[0.06] dark:border-white/[0.06]'
                            }`}
                          >
                            {range}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Project Message */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-[#8e92a4] mb-2">
                        {isFrench ? 'DÉTAILS DU PROJET OU ENJEUX *' : 'PROJECT DETAILS OR CHALLENGES *'}
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder={
                          isFrench
                            ? 'Décrivez votre vision, vos objectifs clés, les utilisateurs cibles et vos échéances idéales...'
                            : 'Describe your vision, key goals, target audience, and ideal timeline...'
                        }
                        className="w-full px-4 py-3.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/[0.08] text-[#0a0b0e] dark:text-white placeholder-neutral-400 dark:placeholder-white/20 focus:outline-none focus:border-[#0066ff] text-sm resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#0066ff] hover:bg-[#1a75ff] disabled:opacity-50 transition-all flex items-center justify-center gap-3 shadow-xl shadow-[#0066ff]/30"
                    >
                      {isSubmitting ? (
                        <span>{isFrench ? 'Transmission au studio...' : 'Transmitting to studio...'}</span>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          <span>{isFrench ? 'Soumettre mon projet au studio' : 'Submit project brief to studio'}</span>
                          <Send className="w-3.5 h-3.5 ml-1" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
