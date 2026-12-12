import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle2, MessageCircle, Mail } from 'lucide-react';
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
  defaultCategory = 'Work & Tactical Gloves',
  defaultProductTitle = ''
}: InquiryLoadingModalProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState(defaultCategory);
  const [orderType, setOrderType] = useState('Private Label / OEM Order');
  const [notes, setNotes] = useState(
    defaultProductTitle ? `Inquiry regarding: ${defaultProductTitle}` : ''
  );

  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle');

  useEffect(() => {
    setCategory(defaultCategory);
    setNotes(defaultProductTitle ? `Inquiry regarding: ${defaultProductTitle}` : '');
  }, [defaultCategory, defaultProductTitle, isOpen]);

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
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#041615]/75 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-xl bg-[#072422] text-white rounded-2xl border border-white/15 shadow-2xl overflow-hidden z-10"
      >
        <button
          onClick={onClose}
          aria-label="Close inquiry modal"
          className="absolute top-5 right-5 p-2 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors duration-150 cursor-pointer z-20"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 sm:p-8 pb-4 border-b border-white/10">
          <p className="text-[11px] font-mono text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 font-black">
              <span className="text-[#EA2227]">SAFETY</span> <span className="text-black [text-shadow:0_0_1px_rgba(255,255,255,0.45)]">LINE</span>
            </span>
            <span>· Sialkot, Pakistan</span>
          </p>
          <h3 className="text-xl sm:text-2xl font-display font-bold tracking-tight text-white">
            Request a Quote or Sample
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Fill in your order details and send directly to our team via WhatsApp or email.
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {submissionState === 'idle' && (
              <motion.form
                key="form-idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                onSubmit={handleSubmit}
                className="space-y-4 text-xs font-sans"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 text-[11px] font-semibold mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full bg-white/5 border border-white/15 focus:border-[#5EEAD4] rounded-xl px-3.5 py-2.5 text-white placeholder-slate-400 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 text-[11px] font-semibold mb-1.5">
                      Company or Brand
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Your company or brand"
                      className="w-full bg-white/5 border border-white/15 focus:border-[#5EEAD4] rounded-xl px-3.5 py-2.5 text-white placeholder-slate-400 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 text-[11px] font-semibold mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-white/5 border border-white/15 focus:border-[#5EEAD4] rounded-xl px-3.5 py-2.5 text-white placeholder-slate-400 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 text-[11px] font-semibold mb-1.5">
                      WhatsApp / Phone
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 0000000"
                      className="w-full bg-white/5 border border-white/15 focus:border-[#5EEAD4] rounded-xl px-3.5 py-2.5 text-white placeholder-slate-400 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 text-[11px] font-semibold mb-1.5">
                      Product Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-[#051C1A] border border-white/15 focus:border-[#5EEAD4] rounded-xl px-3.5 py-2.5 text-white outline-none transition-colors cursor-pointer"
                    >
                      <option value={defaultCategory}>{defaultCategory}</option>
                      <option value="Work & Tactical Gloves">Work &amp; Tactical Gloves</option>
                      <option value="Golf Gloves">Golf Gloves</option>
                      <option value="Fishing Apparel">Fishing Apparel</option>
                      <option value="Car Racing & Cycling Gloves">Car Racing &amp; Cycling Gloves</option>
                      <option value="Weight Lifting & Cycling Apparel">Weight Lifting &amp; Cycling Apparel</option>
                      <option value="GymWear">GymWear</option>
                      <option value="Fitness Apparel">Fitness Apparel</option>
                      <option value="T-Shirts">T-Shirts</option>
                      <option value="Jackets">Jackets</option>
                      <option value="Hoodies">Hoodies</option>
                      <option value="Tracksuits">Tracksuits (Summer &amp; Winter)</option>
                      <option value="Custom OEM Collection">Custom OEM Collection</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 text-[11px] font-semibold mb-1.5">
                      Inquiry Type
                    </label>
                    <select
                      value={orderType}
                      onChange={(e) => setOrderType(e.target.value)}
                      className="w-full bg-[#051C1A] border border-white/15 focus:border-[#5EEAD4] rounded-xl px-3.5 py-2.5 text-white outline-none transition-colors cursor-pointer"
                    >
                      <option value="Sample Request">Sample Request</option>
                      <option value="Private Label / OEM Order">Private Label / OEM Order</option>
                      <option value="Wholesale Quote">Wholesale Quote</option>
                      <option value="Custom Branding & Packaging">Custom Branding &amp; Packaging</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 text-[11px] font-semibold mb-1.5">
                    Order Details
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share target quantities, sizes, materials, or custom branding notes..."
                    className="w-full bg-white/5 border border-white/15 focus:border-[#5EEAD4] rounded-xl p-3 text-white placeholder-slate-400 outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-[#FF5A36] hover:bg-[#e44e2b] text-white font-semibold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer"
                  >
                    <span>Continue</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.form>
            )}

            {submissionState === 'success' && (
              <motion.div
                key="form-success"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
                className="py-5 text-center space-y-6"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/15 border border-emerald-400/50 text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>

                <div className="space-y-2 max-w-md mx-auto">
                  <h4 className="font-display font-bold text-xl text-white">
                    Inquiry Ready to Send
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Your details for <strong className="text-white">{category}</strong> are prepared. Choose WhatsApp or email to send directly to our team.
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-xs uppercase tracking-wider py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <a
                    href={emailDirectUrl}
                    className="flex-1 bg-[#FF5A36] hover:bg-[#e44e2b] text-white font-semibold text-xs uppercase tracking-wider py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </a>

                  <button
                    onClick={handleReset}
                    className="bg-white/10 hover:bg-white/20 text-white font-semibold text-xs uppercase tracking-wider py-3 px-4 rounded-xl inline-flex items-center justify-center transition-colors duration-200 cursor-pointer"
                  >
                    <span>Close</span>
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
