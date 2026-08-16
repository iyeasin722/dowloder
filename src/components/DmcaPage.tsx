import React from 'react';
import { ShieldAlert, ArrowLeft, FileText } from 'lucide-react';

interface DmcaPageProps {
  onBackToHome: () => void;
  onNavigateContact: () => void;
}

export const DmcaPage: React.FC<DmcaPageProps> = ({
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
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              DMCA & Copyright Compliance Policy
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Digital Millennium Copyright Act Notice & Takedown Protocol
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">1. Copyright Statement</h2>
          <p>
            DownloadHub respects the intellectual property rights of software developers, digital publishers, and copyright owners. It is our policy to respond with urgency to notices of alleged infringement that comply with the Digital Millennium Copyright Act (17 U.S.C. § 512) and other applicable international intellectual property laws.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">2. Filing a DMCA Takedown Notice</h2>
          <p>
            If you are a copyright owner or an authorized agent thereof and believe that any binary, mirror link, screenshot, or text indexed on DownloadHub infringes upon your copyrights, you may submit a formal notification with the following elements:
          </p>
          <ul className="list-disc list-inside space-y-2 text-xs text-slate-600 dark:text-slate-400">
            <li>A physical or electronic signature of a person authorized to act on behalf of the owner of the copyright interest.</li>
            <li>A clear identification of the copyrighted work claimed to have been infringed.</li>
            <li>Identification of the material that is claimed to be infringing and URL links enabling us to locate the material on DownloadHub.</li>
            <li>Information reasonably sufficient to permit DownloadHub to contact you, such as an address, telephone number, and email address.</li>
            <li>A statement that you have a good-faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law.</li>
            <li>A statement that the information in the notification is accurate, and under penalty of perjury, that you are authorized to act on behalf of the owner.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">3. Designated Copyright Agent</h2>
          <p>
            Please send your complete DMCA notice to our designated copyright agent via our Contact page or direct email:
          </p>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1 text-xs">
            <div><strong>Designated Agent:</strong> DownloadHub Legal & Copyright Officer</div>
            <div><strong>Email:</strong> <span className="font-mono text-blue-600 dark:text-blue-400">dmca@downloadhub.netlify.app</span></div>
            <div><strong>Standard Takedown Turnaround:</strong> Within 24-48 business hours</div>
          </div>
        </section>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button
            onClick={onNavigateContact}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95"
          >
            <FileText className="w-4 h-4" />
            <span>Submit DMCA Takedown Notice</span>
          </button>
        </div>

      </div>
    </div>
  );
};
