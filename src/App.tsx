/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { BentoGallery } from './components/BentoGallery';
import { TemplateShop } from './components/TemplateShop';
import { InteractivePlayground } from './components/InteractivePlayground';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { NewsletterPopup } from './components/NewsletterPopup';

export default function App() {
  return (
    <div className="relative min-h-screen bg-charcoal selection:bg-accent selection:text-onyx">
      <CustomCursor />
      <Navbar />
      
      <main>
        <Hero />
        <SocialProof />
        <BentoGallery />
        <TemplateShop />
        <InteractivePlayground />
        <Process />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>

      <Footer />
      <NewsletterPopup />

      {/* Floating Hire Me for Mobile Only */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
         <button className="w-full bg-accent text-onyx py-4 rounded-xl font-bold shadow-2xl flex items-center justify-center gap-2">
           Hire Me Now
         </button>
      </div>
    </div>
  );
}
