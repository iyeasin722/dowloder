import React from 'react';
import { ShieldCheck, Eye, ArrowLeft, Mail } from 'lucide-react';

interface PrivacyPolicyProps {
  onBackToHome: () => void;
  onNavigateContact: () => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({
  onBackToHome,
  onNavigateContact
}) => {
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
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Last Updated: August 14, 2026 • Compliant with GDPR, CCPA & Adsterra Network Guidelines
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">1. Introduction</h2>
          <p>
            At <strong>DownloadHub</strong> (accessible from <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">https://downloadhub.netlify.app</code>), one of our main priorities is the privacy of our visitors. This Privacy Policy document details the types of information that is collected and recorded by DownloadHub and how we utilize it.
          </p>
          <p>
            If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact our team.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">2. Log Files & Analytics</h2>
          <p>
            DownloadHub follows a standard procedure of utilizing log files. These files log visitors when they visit websites. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and the number of clicks. These are not linked to any personally identifiable information. The purpose of this information is for analyzing download trends, administering the site, tracking users’ movement on the website, and gathering demographic intelligence to optimize download server bandwidth.
          </p>
        </section>

        <section className="space-y-3 p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-900/60">
          <h2 className="text-base font-bold text-blue-900 dark:text-blue-200 flex items-center gap-2">
            <Eye className="w-4 h-4 text-blue-600" />
            3. Cookies & Advertising Partners (Adsterra & Third-Party Ad Networks)
          </h2>
          <p className="text-xs text-blue-900/90 dark:text-blue-300/90 leading-relaxed">
            DownloadHub uses cookies to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited.
          </p>
          <p className="text-xs text-blue-900/90 dark:text-blue-300/90 leading-relaxed">
            Third-party ad servers or ad networks like <strong>Adsterra</strong> use technologies like cookies, JavaScript, or Web Beacons that are used in their respective advertisements and links that appear on DownloadHub. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content that you see on websites that you visit.
          </p>
          <p className="text-xs text-blue-900/90 dark:text-blue-300/90 leading-relaxed">
            Note that <strong>DownloadHub has no access to or control over these cookies</strong> that are used by third-party advertisers. You may consult the respective Privacy Policies of these third-party ad servers for more detailed information.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">4. Software Downloads & Antivirus Verification</h2>
          <p>
            DownloadHub provides links to verified, free, open-source, and freemium applications. We rigorously calculate MD5 and SHA-256 integrity checksums and run files through multi-engine VirusTotal scanners. However, users are encouraged to verify hashes on their local machines before execution. DownloadHub does not bundle third-party spyware, adware, or silent background toolbars with any hosted binaries.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">5. CCPA Privacy Rights (Do Not Sell My Personal Information)</h2>
          <p>Under the CCPA, among other rights, California consumers have the right to:</p>
          <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-400">
            <li>Request that a business that collects personal data disclose the categories and specific pieces of personal data collected.</li>
            <li>Request that a business delete any personal data about the consumer that has been collected.</li>
            <li>Request that a business that sells a consumer’s personal data, not sell the consumer’s personal data.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">6. GDPR Data Protection Rights</h2>
          <p>We would like to make sure you are fully aware of all of your data protection rights. Every user is entitled to:</p>
          <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-400">
            <li><strong>The right to access</strong> – You have the right to request copies of your personal data.</li>
            <li><strong>The right to rectification</strong> – You have the right to request that we correct any information you believe is inaccurate.</li>
            <li><strong>The right to erasure</strong> – You have the right to request that we erase your personal data, under certain conditions.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">7. Children's Information</h2>
          <p>
            Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity. DownloadHub does not knowingly collect any Personal Identifiable Information from children under the age of 13.
          </p>
        </section>

        {/* Contact CTA */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-xs">Questions or Data Inquiries?</h4>
            <p className="text-xs text-slate-500">Reach out directly to our Data Protection Officer.</p>
          </div>
          <button
            onClick={onNavigateContact}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all active:scale-95 whitespace-nowrap"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Privacy Officer</span>
          </button>
        </div>

      </div>
    </div>
  );
};
