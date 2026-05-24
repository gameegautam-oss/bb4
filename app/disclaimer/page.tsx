'use client';

import React from 'react';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function Disclaimer() {
  const lastUpdated = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="bg-offwhite min-h-screen pb-20">
      <Breadcrumbs />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-16 border border-gray-100">
          <div className="mb-12 border-b border-gray-100 pb-12">
            <h1 className="text-4xl md:text-5xl font-bold font-serif text-navy mb-4">Disclaimer</h1>
            <p className="text-gray-500 italic">Last Updated: {lastUpdated}</p>
          </div>

          <article className="prose prose-navy max-w-none prose-headings:font-serif prose-headings:text-navy text-gray-600 space-y-8">
            <section>
              <h2>1. General Information</h2>
              <p>The information provided by BookBoss (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) on bookboss.in (the &quot;Site&quot;) is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.</p>
            </section>

            <section>
              <h2>2. AI-Generated Content</h2>
              <p>BookBoss utilizes Artificial Intelligence (specifically the Google Gemini API) to generate book summaries, genre classifications, literary quotes, and book names. Please be aware that AI-generated content may sometimes contain inaccuracies, hallucinations, or biased information. </p>
              <p>Under no circumstances should the results provided by our AI tools be considered definitive, expert advice, or a substitute for reading the actual source material. We are not responsible for any decisions made based on AI-generated content.</p>
            </section>

            <section>
              <h2>3. Tool-Specific Disclaimers</h2>
              <h3>3.1 Plagiarism Checker</h3>
              <p>Our Text Similarity Tool is designed to check for common phrases and similarities between two blocks of text provided by the user locally. It is not connected to a global database of published works, academic journals, or web content. It should not be used as a final verification of academic integrity. For professional or academic plagiarism checking, please use verified industry-standard software.</p>
              <h3>3.2 Book Summaries</h3>
              <p>Summaries are generated based on patterns in the AI&apos;s training data. They may contain spoilers or misinterpretations of complex plot points. Users are encouraged to use these summaries as a general guide rather than a complete replacement for the original book.</p>
              <h3>3.3 Reading Tracker</h3>
              <p>The Reading Tracker stores data locally on your device. We do not backup this data on our servers. If you clear your browser cache or change devices, your data will be lost unless you have exported it previously using our &quot;Export CSV&quot; feature.</p>
            </section>

            <section>
              <h2>4. External Links Disclaimer</h2>
              <p>The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.</p>
              <p>We do not warrant, endorse, guarantee, or assume responsibility for the accuracy or reliability of any information offered by third-party websites linked through the site. We will not be a party to or in any way be responsible for monitoring any transaction between you and third-party providers of products or services.</p>
            </section>

            <section>
              <h2>5. Errors and Omissions</h2>
              <p>While we have made every attempt to ensure that the information contained in this site has been obtained from reliable sources, BookBoss is not responsible for any errors or omissions, or for the results obtained from the use of this information.</p>
            </section>

            <section>
              <h2>6. Fair Use</h2>
              <p>This site may contain copyrighted material the use of which has not always been specifically authorized by the copyright owner. We are making such material available in our efforts to advance understanding of literary works and educational purposes. We believe this constitutes a &quot;fair use&quot; of any such copyrighted material as provided for in section 107 of the US Copyright Law.</p>
            </section>

            <section>
              <h2>7. Professional Disclaimer</h2>
              <p>The site cannot and does not contain legal/academic/professional advice. Use of or reliance on any information contained on this site is solely at your own risk.</p>
            </section>

            <section>
              <h2>8. Contact Us</h2>
              <p>If you require any more information or have any questions about our site&apos;s disclaimer, please feel free to contact us by email at contact@bookboss.in.</p>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
