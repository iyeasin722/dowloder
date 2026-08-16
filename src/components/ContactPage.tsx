import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, HelpCircle, ArrowLeft, ChevronDown, ChevronUp, ShieldCheck, Zap } from 'lucide-react';
import { ContactSubmission } from '../types';

interface ContactPageProps {
  onBackToHome: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onBackToHome }) => {
  const [formData, setFormData] = useState<ContactSubmission>({
    name: '',
    email: '',
    subject: 'general',
    targetApp: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    // Remember the address for the confirmation screen before clearing the form,
    // otherwise the "we'll reply to ..." line ends up blank.
    setSubmittedEmail(formData.email);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: 'general',
      targetApp: '',
      message: ''
    });
  };

  const faqs = [
    {
      q: 'Are all downloads on DownloadHub 100% free and safe from viruses?',
      a: 'Yes. Every binary, installer, and APK listed on DownloadHub undergoes automated hash verification (MD5/SHA-256) and multi-engine VirusTotal analysis. We do not package installers with third-party toolbars or adware.'
    },
    {
      q: 'How do I report a broken or offline mirror link?',
      a: 'Select "Report Broken Download Link" in the contact form below and include the software title or download URL. Our server administrators update broken mirrors within 12 hours.'
    },
    {
      q: 'Can I advertise my app or run custom Adsterra campaigns on DownloadHub?',
      a: 'Yes! We support Adsterra network units, direct sponsorships, sticky mobile banners, and native content features. Select "Advertising & Partnerships" in the form below.'
    },
    {
      q: 'How can I submit my own software or indie game to be featured?',
      a: 'Send us the official download repository (GitHub, official domain, or signed package), version details, and license info via the form below.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
      
      {/* Header */}
      <div>
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Downloads Home</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-600/20">
            <Mail className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Contact DownloadHub Support
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Broken links, DMCA inquiries, advertising opportunities, and software suggestions
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Contact Form (2 cols) */}
        <div className="md:col-span-2 p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          {submitted ? (
            <div className="py-12 text-center space-y-3 animate-fade-in">
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Message Sent Successfully!</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Thank you for reaching out. Our support team will review your ticket and reply to <strong>{submittedEmail}</strong> within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-4 py-2 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Your Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sarah@example.com"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Inquiry Reason / Topic *
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="general">General Question</option>
                  <option value="broken_link">Report Broken Download Link</option>
                  <option value="dmca">DMCA Copyright / Takedown Request</option>
                  <option value="advertising">Advertising & Adsterra Sponsorship</option>
                  <option value="software_submit">Submit Software or Game for Indexing</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Related Download Name / URL (Optional)
                </label>
                <input
                  type="text"
                  value={formData.targetApp}
                  onChange={(e) => setFormData({ ...formData, targetApp: e.target.value })}
                  placeholder="e.g. VLC Media Player / 7-Zip"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Your Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Please describe your inquiry or report in detail..."
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Submit Ticket</span>
              </button>
            </form>
          )}
        </div>

        {/* Support Highlights Sidebar (1 col) */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Direct Contact Channels
            </h4>
            
            <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
              <Mail className="w-4 h-4 text-blue-500 shrink-0" />
              <span>support@downloadhub.netlify.app</span>
            </div>

            <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>dmca@downloadhub.netlify.app</span>
            </div>

            <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
              <Zap className="w-4 h-4 text-amber-500 shrink-0" />
              <span>ads@downloadhub.netlify.app</span>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
              Average response turnaround time: <strong>under 4 hours</strong> on weekdays.
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-blue-100">
              Netlify Production Ready
            </h4>
            <p className="text-xs text-blue-100/90 leading-relaxed">
              Fast static edge routing powered by Netlify CDN with instant caching and SSL security.
            </p>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-blue-600" />
          Frequently Asked Questions
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {faqs.map((faq, idx) => (
            <div key={idx} className="py-3">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between text-left gap-2 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-blue-600 transition-colors"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? (
                  <ChevronUp className="w-4 h-4 text-blue-600 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </button>
              {openFaq === idx && (
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed animate-fade-in pl-2 border-l-2 border-blue-500">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
