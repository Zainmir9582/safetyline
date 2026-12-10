import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Sparkles, Send, CheckCircle2, 
  MessageCircle, Mail
} from 'lucide-react';
import { Settings } from '../types';

interface InquiryLoadingModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  defaultCategory?: string;
  defaultProductTitle?: string;
}

type SubmissionState = 'idle' | 'success';

export default function InquiryLoadingModal({
  isOpen,
  onClose,
  settings,
  defaultCategory = 'Tactical Gearwear & Handwear',
  defaultProductTitle = ''
}: InquiryLoadingModalProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState(defaultCategory);
  const [orderType, setOrderType] = useState('OEM / Private Label Production');
  const [notes, setNotes] = useState(
    defaultProductTitle ? `Inquiry regarding: ${defaultProductTitle}` : ''
  );

  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !contactName) return;
    setSubmissionState('success');
  };

  const handleReset = () => {
    setSubmissionState('idle');
    onClose();
  };

  const inquiryBody = `Hello Safety Line Sales Team,\n\nName: ${contactName}\nCompany: ${companyName || 'N/A'}\nEmail: ${email}\nPhone/WhatsApp: ${phone || 'N/A'}\nProduct Category: ${category}\nInquiry Type: ${orderType}\nDetails: ${notes || 'Requesting product details, MOQ, and pricing.'}`;

  const whatsappDirectUrl = `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(inquiryBody)}`;
  const emailDirectUrl = `mailto:${settings.salesEmail || settings.contactEmail}?subject=${encodeURIComponent(`Safety Line Inquiry — ${category}`)}&body=${encodeURIComponent(inquiryBody)}`;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#041615]/80 backdrop-blur-md transition-opacity"
      />

      {/* Modal Dialog Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-xl bg-[#072422] text-white rounded-3xl border border-white/20 shadow-[0_0_50px_rgba(45,212,191,0.25)] overflow-hidden z-10"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#FF5A36] via-[#5EEAD4] via-[#FFE27D] to-[#FF5A36]" />

        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-all cursor-pointer z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="p-6 sm:p-8 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-300 uppercase tracking-widest mb-1.5">
            <Sparkles className="w-4 h-4 text-[#FF5A36]" />
            <span>Safety Line • Sialkot, Pakistan</span>
          </div>
          <h3 className="text-2xl font-display font-black tracking-tight text-white">
            Direct OEM &amp; Sample Inquiry
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Prepare your inquiry details and send directly to our team via WhatsApp or Email.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {submissionState === 'idle' && (
              <motion.form
                key="form-idle"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                onSubmit={handleSubmit}
                className="space-y-4 text-xs font-sans"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-mono text-[11px] uppercase tracking-wider mb-1 font-bold">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full bg-white/5 border border-white/15 focus:border-[#5EEAD4] focus:ring-2 focus:ring-[#5EEAD4]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-400 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-mono text-[11px] uppercase tracking-wider mb-1 font-bold">
                      Company / Brand Name
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Your company or brand"
                      className="w-full bg-white/5 border border-white/15 focus:border-[#5EEAD4] focus:ring-2 focus:ring-[#5EEAD4]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-400 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-mono text-[11px] uppercase tracking-wider mb-1 font-bold">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-white/5 border border-white/15 focus:border-[#5EEAD4] focus:ring-2 focus:ring-[#5EEAD4]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-400 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-mono text-[11px] uppercase tracking-wider mb-1 font-bold">
                      WhatsApp / Phone
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 0000000"
                      className="w-full bg-white/5 border border-white/15 focus:border-[#5EEAD4] focus:ring-2 focus:ring-[#5EEAD4]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-400 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-mono text-[11px] uppercase tracking-wider mb-1 font-bold">
                      Product Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-[#051C1A] border border-white/15 focus:border-[#5EEAD4] rounded-xl px-3.5 py-2.5 text-white outline-none transition-all cursor-pointer"
                    >
                      <option value="Tactical Gloves (Golf, Fish, Police, Mechanics)">Tactical Gloves (Golf, Police, Mechanics)</option>
                      <option value="Car & Motorsport Gloves (Motorcars, Cycling)">Car Racing &amp; Cycling Gloves</option>
                      <option value="Weight Lifting & Road Cycling Apparel">Weight Lifting &amp; Cycling Apparel</option>
                      <option value="Performance GymWear">Performance GymWear</option>
                      <option value="Technical T-shirts">T-shirts</option>
                      <option value="Weatherproof Jackets">Jackets</option>
                      <option value="Performance Hoodies">Hoodies</option>
                      <option value="Dual-Season Tracksuits">Tracksuits (Summer &amp; Winter)</option>
                      <option value="Full OEM Product Line">Full Custom OEM Collection</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-mono text-[11px] uppercase tracking-wider mb-1 font-bold">
                      Inquiry Type
                    </label>
                    <select
                      value={orderType}
                      onChange={(e) => setOrderType(e.target.value)}
                      className="w-full bg-[#051C1A] border border-white/15 focus:border-[#5EEAD4] rounded-xl px-3.5 py-2.5 text-white outline-none transition-all cursor-pointer"
                    >
                      <option value="Sample Evaluation Request">Sample Evaluation Request</option>
                      <option value="OEM / Private Label Production">OEM / Private Label Production</option>
                      <option value="Wholesale Order Inquiry">Wholesale Order Inquiry</option>
                      <option value="Custom Branding & Packaging">Custom Branding &amp; Packaging</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-mono text-[11px] uppercase tracking-wider mb-1 font-bold">
                    Specifications &amp; Requirements
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Provide details on target quantities, materials, sizing, or custom branding..."
                    className="w-full bg-white/5 border border-white/15 focus:border-[#5EEAD4] focus:ring-2 focus:ring-[#5EEAD4]/30 rounded-xl p-3 text-white placeholder-slate-400 outline-none transition-all resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full btn-glow-shine bg-gradient-to-r from-[#FF5A36] to-[#FF7A59] hover:from-[#e44e2b] hover:to-[#FF5A36] text-white font-bold text-xs uppercase tracking-widest py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-[#FF5A36]/30 active:scale-[0.98] transition-all cursor-pointer border border-[#FF7A59]/40"
                  >
                    <span>Prepare Inquiry</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </motion.form>
            )}

            {submissionState === 'success' && (
              <motion.div
                key="form-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-6 text-center space-y-6"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border-2 border-emerald-400 text-emerald-400 flex items-center justify-center shadow-[0_0_30px_rgba(52,211,153,0.4)]">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div className="space-y-2 max-w-md mx-auto">
                  <h4 className="font-display font-black text-2xl text-white">
                    Inquiry Ready to Send
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Your details for <strong className="text-emerald-300">{category}</strong> are ready. Send directly via WhatsApp or Email to reach our team in Sialkot.
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-glow-shine bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl inline-flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20 transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <a
                    href={emailDirectUrl}
                    className="flex-1 btn-glow-shine bg-[#FF5A36] hover:bg-[#e44e2b] text-white font-bold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </a>

                  <button
                    onClick={handleReset}
                    className="btn-glow-shine bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <span>Done</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
