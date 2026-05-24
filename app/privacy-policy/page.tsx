'use client';

import React from 'react';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function PrivacyPolicy() {
  const lastUpdated = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="bg-offwhite min-h-screen pb-20">
      <Breadcrumbs />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-16 border border-gray-100">
          <div className="mb-12 border-b border-gray-100 pb-12">
            <h1 className="text-4xl md:text-5xl font-bold font-serif text-navy mb-4">Privacy Policy</h1>
            <p className="text-gray-500 italic">Last Updated: {lastUpdated}</p>
          </div>

          <article className="prose prose-navy max-w-none prose-headings:font-serif prose-headings:text-navy text-gray-600 space-y-8">
            <section>
              <h2>1. Introduction</h2>
              <p>Welcome to BookBoss (the &quot;Service,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), accessible via bookboss.in. We are committed to protecting the privacy of our users. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our book-related tools.</p>
              <p>Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.</p>
            </section>

            <section>
              <h2>2. Information We Collect</h2>
              <p>We believe in data minimization. In contrast to most modern web applications, BookBoss does not require user accounts. As such, we collect very little personal information.</p>
              <h3>2.1 Personal Data</h3>
              <p>We do not collect personal identifiers such as names, email addresses, or physical addresses unless you explicitly provide them to us via our contact form. Any information submitted via the contact form is used solely to respond to your inquiry and is not shared with third parties.</p>
              <h3>2.2 Usage Data</h3>
              <p>When you use our AI tools (Book Summary, Genre Detector, Quote Generator, Book Name Generator), the text or data you enter is processed in real-time. We do not store the text you enter in our permanent databases. Our Reading Tracker tool uses your browser&apos;s &quot;LocalStorage&quot; to store data locally on your device; we do not have access to this data.</p>
              <h3>2.3 Log Files</h3>
              <p>Like most websites, we use log files. These files log visitors to the site—usually a standard procedure for hosting companies and a part of hosting services&apos; analytics. The information inside the log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date/time stamp, referring/exit pages, and possibly the number of clicks.</p>
            </section>

            <section>
              <h2>3. Use of Cookies and Web Beacons</h2>
              <p>BookBoss uses &quot;cookies&quot; to store information including visitors&apos; preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users&apos; experience by customizing our web page content based on visitors&apos; browser type and/or other information.</p>
              <h3>3.1 Google DoubleClick DART Cookie</h3>
              <p>Google is one of the third-party vendors on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to www.website.com and other sites on the internet. However, visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the following URL – https://policies.google.com/technologies/ads</p>
            </section>

            <section>
              <h2>4. Gemini AI Integration</h2>
              <p>Our AI-powered tools leverage the Google Gemini API. When you use these tools, the content you provide (title, author, description, keywords) is sent to Google&apos;s servers for processing. Processing is governed by Google&apos;s Privacy Policy. We do not maintain any logs of the input provided to the API or the resulting output produced by the AI.</p>
            </section>

            <section>
              <h2>5. Advertising and Third-Party Tools</h2>
              <p>We use third-party advertising companies to serve ads when you visit our Website. These companies may use information about your visits to this and other Web sites in order to provide advertisements about goods and services of interest to you.</p>
              <ul>
                <li><strong>Google AdSense:</strong> We display Google AdSense advertisements. Google uses cookies to serve ads based on a user&apos;s prior visits to our website or other websites.</li>
                <li><strong>Google Analytics:</strong> We use Google Analytics to monitor and analyze the use of our Service. Google Analytics is a web analytics service offered by Google that tracks and reports website traffic.</li>
              </ul>
            </section>

            <section>
              <h2>6. Data Security</h2>
              <p>We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.</p>
            </section>

            <section>
              <h2>7. Children&apos;s Information</h2>
              <p>Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity.</p>
              <p>BookBoss does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you think that your child provided this kind of information on our website, we strongly encourage you to contact us immediately and we will do our best efforts to promptly remove such information from our records.</p>
            </section>

            <section>
              <h2>8. Your GDPR and CCPA Rights</h2>
              <p>Under the GDPR (General Data Protection Regulation) and CCPA (California Consumer Privacy Act), users have the right to request access to their data, request deletion of their data, and object to the processing of their data. Since we do not store user accounts or personal text inputs, most of these rights are inherent in the design of our &quot;no-login&quot; platform. However, if you have concerns, you may contact us to exercise your rights.</p>
            </section>

            <section>
              <h2>9. Changes to This Privacy Policy</h2>
              <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.</p>
            </section>

            <section>
              <h2>10. Contact Us</h2>
              <p>If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us at contact@bookboss.in.</p>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
