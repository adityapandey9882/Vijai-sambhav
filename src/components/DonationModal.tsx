"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, Heart, Sparkles, User, Mail, Phone, MapPin, IndianRupee, CheckCircle2, ArrowRight, Coins } from "lucide-react";
import Image from "next/image";
import {
  formatPhoneWithCountryCode,
  isPhoneWithTenDigits,
  phonePattern,
} from "@/utils/phone";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

const PREDEFINED_AMOUNTS = ["500", "1000", "2000", "5000"];

export default function DonationModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState("1000");
  const [currency, setCurrency] = useState("INR");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [error, setError] = useState<string | null>(null);

  const sanitizeText = (value: string) => value.replace(/[0-9]/g, "");
  const sanitizeNumber = (value: string) => value.replace(/[^0-9]/g, "");
  useLockBodyScroll(isOpen);

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const customEvent = event as CustomEvent<{ amount?: string }>;
      if (customEvent.detail?.amount) setAmount(customEvent.detail.amount);
      setIsOpen(true);
      setStep(1);
      setError(null);
    };

    window.addEventListener("open-donation-modal", handleOpen);
    return () => window.removeEventListener("open-donation-modal", handleOpen);
  }, []);

  const closeModal = () => {
    setIsOpen(false);
    setStep(1);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isPhoneWithTenDigits(formData.phone)) {
      setError("Phone number must include +91 and exactly 10 digits.");
      return;
    }

    setError(null);
    setStep(2); // Success step
  };

  const progressPercentage = 75;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 lg:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
          className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          className="relative grid h-[calc(100svh-1rem)] max-h-[calc(100svh-1rem)] w-full max-w-6xl overflow-hidden rounded-xl border border-white/20 bg-white shadow-2xl sm:rounded-xl lg:h-[calc(100svh-2rem)] lg:max-h-[700px] lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)] xl:max-h-[650px]"
        >
          {/* Close Button */}
          <button
            onClick={closeModal}
            className="absolute right-4 top-4 z-50 rounded-full bg-slate-100/50 p-2.5 text-slate-400 transition-all backdrop-blur-md hover:bg-slate-200 hover:text-slate-900 sm:right-6 sm:top-6 sm:p-3"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Side: Enhanced Form Layout (60%) */}
          <div className="min-h-0 overflow-y-auto bg-white p-4 custom-scrollbar sm:p-7 lg:p-10 xl:p-12">
            {step === 1 ? (
              <div className="mx-auto max-w-2xl">
                <header className="mb-6 text-center lg:mb-8 lg:text-left">
                  <div className="mb-4 flex justify-center lg:justify-start">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/10 bg-primary/10 p-2.5 shadow-sm">
                      <Image src="/logo.png" alt="Logo" width={40} height={40} />
                    </div>
                  </div>
                  <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">Complete Your Donation</h2>
                  <p className="mt-2 text-slate-500 font-medium">Your support provides education and hope.</p>
                </header>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Step 1: Contribution */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                       <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-black text-white">1</span>
                       <h3 className="text-sm font-black uppercase tracking-widest text-slate-800">Support Amount</h3>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
                      {PREDEFINED_AMOUNTS.map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setAmount(amt)}
                          className={`group relative overflow-hidden rounded-xl border-2 py-3 text-sm font-black transition-all sm:py-3.5 ${
                            amount === amt
                              ? "border-primary bg-primary/10 text-primary shadow-md"
                              : "border-slate-50 bg-slate-50 text-slate-400 hover:border-primary/30 hover:bg-white"
                          }`}
                        >
                          {currency === "INR" ? "₹" : "$"}{amt}
                          {amount === amt && (
                            <motion.div layoutId="activeAmount" className="absolute bottom-0 left-0 h-1 w-full bg-primary" />
                          )}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                      <div className="sm:col-span-1">
                        <div className="relative">
                          <Coins className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                          <select 
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value)}
                            className="w-full min-w-0 cursor-pointer appearance-none rounded-xl border-2 border-slate-50 bg-slate-50 py-3.5 pl-10 pr-4 text-sm font-bold text-slate-700 transition-all focus:border-primary focus:bg-white focus:outline-none"
                          >
                            <option value="INR">INR / ₹</option>
                            <option value="USD">USD / $</option>
                            <option value="EUR">EUR / €</option>
                          </select>
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <div className="relative">
                          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-lg font-black text-primary">
                            {currency === "INR" ? "₹" : "$"}
                          </span>
                          <input
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            placeholder="Custom amount..."
                            value={amount}
                            onChange={(e) => setAmount(sanitizeNumber(e.target.value))}
                            className="w-full min-w-0 rounded-xl border-2 border-slate-50 bg-slate-50 py-3.5 pl-10 pr-6 text-lg font-black text-slate-900 transition-all placeholder:text-slate-300 focus:border-primary focus:bg-white focus:outline-none"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Personal Info */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                       <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-black text-white">2</span>
                       <h3 className="text-sm font-black uppercase tracking-widest text-slate-800">Donor Information</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="relative group">
                          <User className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-300 group-focus-within:text-primary transition-colors" />
                          <input
                            type="text"
                            placeholder="Your Full Name"
                            className="w-full min-w-0 rounded-xl border-2 border-slate-50 bg-slate-50 py-3.5 pl-12 pr-6 text-sm font-semibold text-slate-700 transition-all placeholder:text-slate-400 focus:border-primary focus:bg-white focus:outline-none"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: sanitizeText(e.target.value)})}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="relative group">
                          <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-300 group-focus-within:text-primary transition-colors" />
                          <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full min-w-0 rounded-xl border-2 border-slate-50 bg-slate-50 py-3.5 pl-12 pr-6 text-sm font-semibold text-slate-700 transition-all placeholder:text-slate-400 focus:border-primary focus:bg-white focus:outline-none"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-1">
                        <div className="relative group">
                          <Phone className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-300 group-focus-within:text-primary transition-colors" />
                          <input
                            type="tel"
                            inputMode="tel"
                            pattern={phonePattern}
                            maxLength={14}
                            placeholder="+91 9876543210"
                            className="w-full min-w-0 rounded-xl border-2 border-slate-50 bg-slate-50 py-3.5 pl-12 pr-6 text-sm font-semibold text-slate-700 transition-all placeholder:text-slate-400 focus:border-primary focus:bg-white focus:outline-none"
                            required
                            value={formData.phone}
                            onFocus={() => {
                              if (!formData.phone) {
                                setFormData((current) => ({ ...current, phone: "+91 " }));
                              }
                            }}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                phone: formatPhoneWithCountryCode(e.target.value),
                              })
                            }
                          />
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <div className="relative group">
                          <MapPin className="absolute left-5 top-5 h-4 w-4 text-slate-300 group-focus-within:text-primary transition-colors" />
                          <textarea
                            placeholder="Home Address or City/Province"
                            rows={2}
                            className="w-full min-w-0 resize-none rounded-xl border-2 border-slate-50 bg-slate-50 py-3.5 pl-12 pr-6 text-sm font-semibold text-slate-700 transition-all placeholder:text-slate-400 focus:border-primary focus:bg-white focus:outline-none"
                            value={formData.address}
                            onChange={(e) => setFormData({...formData, address: sanitizeText(e.target.value)})}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Submit Section */}
                  <div className="border-t border-slate-50 pt-4">
                    {error ? (
                      <p className="mb-3 text-sm font-semibold text-red-600">{error}</p>
                    ) : null}
                    <button
                      type="submit"
                      className="group relative w-full overflow-hidden rounded-xl bg-slate-900 p-px shadow-2xl shadow-slate-900/20 active:scale-[0.98] transition-all"
                    >
                      <div className="relative flex flex-wrap items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-primary to-primary-dark px-5 py-4 transition-all hover:opacity-90 sm:px-8">
                        <span className="min-w-0 text-center text-sm font-black uppercase tracking-[0.14em] text-white sm:text-base sm:tracking-[0.2em]">
                          Donate {currency === "INR" ? "₹" : "$"}{amount} Now
                        </span>
                        <ArrowRight className="h-5 w-5 text-white transition-transform group-hover:translate-x-1" />
                      </div>
                    </button>
                    <div className="mt-6 flex flex-wrap justify-center gap-4 opacity-40 sm:gap-6">
                       <div className="flex items-center gap-2">
                         <ShieldCheck className="h-4 w-4" />
                         <span className="text-[10px] font-bold uppercase tracking-widest text-slate-900">Encrypted</span>
                       </div>
                       <div className="flex items-center gap-2">
                         <Heart className="h-4 w-4" />
                         <span className="text-[10px] font-bold uppercase tracking-widest text-slate-900">Tax Exempt</span>
                       </div>
                    </div>
                  </div>
                </form>
              </div>
            ) : (
              /* Success UI Remains similar but with new styling tokens */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-8 text-center sm:py-10"
              >
                <div className="mb-8 rounded-xl bg-primary/10 p-6 text-primary animate-bounce sm:p-8">
                  <CheckCircle2 className="h-20 w-20" />
                </div>
                <h3 className="mb-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl">
                  Blessings Received, <br /> {formData.name || "Generous Heart"}!
                </h3>
                <p className="mb-10 max-w-md text-lg font-medium leading-relaxed text-slate-600 sm:text-xl">
                  We&apos;ve successfully processed your gift of <span className="font-black text-primary">{currency === "INR" ? "₹" : "$"}{amount}</span>. It&apos;s because of people like you that we keep going.
                </p>
                <div className="mb-10 w-full rounded-xl border border-slate-100 bg-slate-50/50 p-6 backdrop-blur-sm sm:p-8">
                  <p className="text-sm text-slate-500 font-semibold italic max-w-sm mx-auto">
                    A secure receipt link and your 80G tax document have been dispatched to <strong>{formData.email}</strong>.
                  </p>
                </div>
                <button
                  onClick={closeModal}
                  className="rounded-xl bg-slate-900 px-10 py-4 font-black uppercase tracking-[0.2em] text-white shadow-2xl transition-all active:scale-95 hover:bg-slate-800 sm:px-12 sm:py-5"
                >
                  Return Home
                </button>
              </motion.div>
            )}
          </div>

          {/* Right Side: Visual/Motivational Panel (40%) - Visual Pass Only */}
          <div className="relative hidden min-h-0 flex-col justify-center overflow-hidden border-l border-slate-50 bg-gradient-to-br from-primary/5 via-white to-primary/5 p-7 lg:flex xl:p-9">
            <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none overflow-hidden">
               <Image
                 src="/education1.jpg"
                 alt="Impact"
                 fill
                 sizes="40vw"
                 className="object-cover scale-150 rotate-12"
               />
            </div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <motion.div 
                animate={{ rotate: [3, -3, 3] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="mb-4 rounded-xl bg-white p-3 shadow-[0_20px_50px_rgba(0,0,0,0.1)] xl:mb-5"
              >
                <div className="relative h-32 w-52 overflow-hidden rounded-xl xl:h-36 xl:w-56">
                  <Image src="/education1.jpg" alt="Helping children" fill sizes="224px" className="object-contain" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                </div>
              </motion.div>

              <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-[10px] font-black uppercase tracking-[0.25em] text-white shadow-lg shadow-primary/30">
                <Sparkles className="h-3 w-3" />
                Transformation Map
              </span>

              <h3 className="mb-4 text-3xl font-black leading-[1.1] tracking-tight text-slate-900 xl:text-4xl">
                Kindness is <br /> <span className="text-primary">Contagious.</span>
              </h3>

              <div className="relative mb-4 w-full rounded-xl border border-slate-50 bg-white p-5 shadow-[0_20px_50px_rgba(0,0,0,0.05)] xl:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Impact Goal</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-black">{progressPercentage}%</span>
                </div>
                
                <div className="mb-5 h-4 w-full overflow-hidden rounded-full bg-slate-100 p-1">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-primary to-primary-dark rounded-full shadow-inner"
                  />
                </div>
                
                <div className="flex items-center gap-4 rounded-xl border border-slate-100/50 bg-slate-50/50 p-4 text-left">
                   <div className="h-12 w-12 flex-shrink-0 bg-white rounded-xl shadow-sm flex items-center justify-center">
                     <IndianRupee className="h-6 w-6 text-primary" />
                   </div>
                   <div className="space-y-1">
                     <p className="text-sm font-black text-slate-900">₹834 ($10)</p>
                     <p className="text-[10px] font-bold text-slate-400 leading-snug uppercase tracking-wider">
                       Provides nutritious meals for a week.
                     </p>
                   </div>
                </div>
              </div>

              <div className="flex items-center gap-6 text-slate-300">
                <ShieldCheck className="h-8 w-8 hover:text-primary transition-colors cursor-help" />
                <Heart className="h-8 w-8 hover:text-primary transition-colors cursor-help" />
                <div className="h-8 w-px bg-slate-100" />
                <div className="text-[24px] font-black text-slate-100 flex flex-col leading-none">
                  80G <span className="text-[8px] tracking-[0.2em] text-slate-300">ELIGIBLE</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
