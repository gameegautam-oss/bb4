'use client';

import React from 'react';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function TermsOfUse() {
  const lastUpdated = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="bg-offwhite min-h-screen pb-20">
      <Breadcrumbs />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-16 border border-gray-100">
          <div className="mb-12 border-b border-gray-100 pb-12">
            <h1 className="text-4xl md:text-5xl font-bold font-serif text-navy mb-4">Terms of Use</h1>
            <p className="text-gray-500 italic">Last Updated: {lastUpdated}</p>
          </div>

          <article className="prose prose-navy max-w-none prose-headings:font-serif prose-headings:text-navy text-gray-600 space-y-8">
            <section>
              <h2>1. Agreement to Terms</h2>
              <p>By accessing and using BookBoss (accessible at bookboss.in), you agree to be bound by these Terms of Use and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>
            </section>

            <section>
              <h2>2. Use License</h2>
              <p>Permission is granted to temporarily use the tools and information on BookBoss&apos;s website for personal, non-commercial transitory viewing and utility only. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
              <ul>
                <li>Modify or copy the materials for commercial gain.</li>
                <li>Attempt to decompile or reverse engineer any software contained on BookBoss&apos;s website.</li>
                <li>Remove any copyright or other proprietary notations from the materials.</li>
                <li>Transfer the materials to another person or &quot;mirror&quot; the materials on any other server.</li>
              </ul>
              <p>This license shall automatically terminate if you violate any of these restrictions and may be terminated by BookBoss at any time.</p>
            </section>

            <section>
              <h2>3. Disclaimer and Limitations</h2>
              <p>The materials on BookBoss&apos;s website are provided on an &apos;as is&apos; basis. BookBoss makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
              <p>In no event shall BookBoss or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on BookBoss&apos;s website, even if BookBoss or a BookBoss authorized representative has been notified orally or in writing of the possibility of such damage.</p>
            </section>

            <section>
              <h2>4. Accuracy of Materials</h2>
              <p>The materials appearing on BookBoss&apos;s website could include technical, typographical, or photographic errors. BookBoss does not warrant that any of the materials on its website are accurate, complete or current. BookBoss may make changes to the materials contained on its website at any time without notice. However BookBoss does not make any commitment to update the materials.</p>
            </section>

            <section>
              <h2>5. Links</h2>
              <p>BookBoss has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by BookBoss of the site. Use of any such linked website is at the user&apos;s own risk.</p>
            </section>

            <section>
              <h2>6. AI Usage and Conduct</h2>
              <p>You agree not to use our AI-powered tools to generate content that is illegal, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, invasive of another&apos;s privacy, or otherwise objectionable. BookBoss reserves the right to block access to users who abuse the automated tools.</p>
            </section>

            <section>
              <h2>7. Governing Law</h2>
              <p>These terms and conditions are governed by and construed in accordance with the laws of India and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.</p>
            </section>

            <section>
              <h2>8. Contact</h2>
              <p>For any questions regarding these Terms, please contact us at contact@bookboss.in.</p>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
