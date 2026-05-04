/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useState } from "react";
import { 
  Stamp, 
  CreditCard, 
  Printer, 
  Paintbrush, 
  Gift, 
  Monitor, 
  Wrench, 
  CheckCircle2,
  ArrowRight,
  Instagram,
  MessageCircle,
  X
} from "lucide-react";

const WHATSAPP_URL = "https://wa.me/message/M44ARMOCN6XPJ1";
const INSTAGRAM_URL = "https://www.instagram.com/banijcorp";

const SERVICES = [
  {
    icon: Stamp,
    title: "Stamps & Seals",
    items: "Rubber, Flash, Pre-inked, Company Seal, Doctor Seal, Date Stamp, etc."
  },
  {
    icon: CreditCard,
    title: "Name Plates",
    items: "Steel, Brass, Granite, Marble, Acrylic, Engraved & Embossed"
  },
  {
    icon: Printer,
    title: "Printing Services",
    items: "Digital, Offset, Flex, Vinyl, Eco Solvent, Canvas, Fabric, 3D"
  },
  {
    icon: Paintbrush,
    title: "Design & DTP",
    items: "Visiting Cards, Invitations, Certificates, Banner Design"
  },
  {
    icon: Gift,
    title: "Personalized Gifts",
    items: "Photo Mug, T-Shirt, Frames, Keychains, Cushions, Trophies"
  },
  {
    icon: Monitor,
    title: "Signage & Display",
    items: "Glow Sign, LED Boards, ACP Boards, Banners"
  },
  {
    icon: Wrench,
    title: "Special Work",
    items: "Thermocol Design, Stickers, FRP Frames"
  }
];

export default function App() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <div className="min-h-screen selection:bg-black selection:text-white flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-border-grey bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-12 py-6">
          <a href="#" className="font-display text-2xl font-black tracking-tighter uppercase whitespace-nowrap">
            Banij Corp<span className="text-accent">.</span>
          </a>
        </div>
      </nav>

      <main className="flex-1 lg:flex pt-20">
        {/* Left Column: Hero & About */}
        <section className="lg:fixed lg:w-[45%] lg:h-[calc(100vh-80px)] lg:border-r border-border-grey overflow-y-auto px-12 py-12 lg:py-24 flex flex-col justify-between">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="mb-8 text-7xl leading-[0.9] md:text-8xl xl:text-[100px] font-black">
                Precision.<br />
                Durability.<br />
                Customization.
              </h1>
              <p className="mb-12 text-lg text-accent font-medium max-w-sm leading-relaxed">
                Your complete solution for stamps, signage, printing & personalized products for industrial excellence.
              </p>
              <div className="flex flex-wrap gap-4 mb-16">
                <a href="#services" className="minimal-button bg-light-grey border-border-grey hover:border-black">
                  View Services
                </a>
              </div>
            </motion.div>
          </div>

          <div id="about" className="pt-12 border-t border-border-grey">
            <span className="mb-4 block text-[10px] font-black uppercase tracking-[0.4em] text-accent italic">About the Corp</span>
            <p className="text-sm italic font-serif leading-relaxed text-accent max-w-md">
              Banij Corp delivers heavy-duty metal and acrylic solutions through precision engineering. From company seals to LED boards, we blend traditional craftsmanship with modern technology to create lasting impressions.
            </p>
          </div>
        </section>

        {/* Right Column: Services & More */}
        <div className="lg:ml-[45%] lg:w-[55%] flex-1">
          {/* Services Grid */}
          <section id="services" className="bg-light-grey p-8 md:p-12 lg:p-20">
            <div className="mb-12">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.4em] text-accent">Our Capabilities</span>
              <h2 className="text-3xl md:text-5xl font-black">Expert Services</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-px bg-border-grey border border-border-grey">
              {SERVICES.map((service, index) => (
                <button 
                  key={index} 
                  onClick={() => setSelectedService(service.title)}
                  className="bg-white p-8 group hover:bg-light-grey transition-all duration-300 text-left w-full cursor-pointer"
                >
                  <span className="text-[10px] font-black text-accent block mb-2">0{index + 1}</span>
                  <h4 className="text-lg font-black uppercase mb-3 tracking-tighter group-hover:translate-x-1 transition-transform">{service.title}</h4>
                  <p className="text-xs text-accent leading-relaxed font-medium">{service.items}</p>
                </button>
              ))}
            </div>

            {/* Contact Overlay Modal */}
            {selectedService && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-white/90 backdrop-blur-sm">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white border-4 border-black p-8 md:p-12 max-w-lg w-full relative shadow-[20px_20px_0px_0px_rgba(0,0,0,1)]"
                >
                  <button 
                    onClick={() => setSelectedService(null)}
                    className="absolute top-4 right-4 hover:scale-110 transition-transform"
                  >
                    <X size={24} />
                  </button>
                  
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-4 block">Inquiry for</span>
                  <h3 className="text-3xl md:text-4xl font-black uppercase mb-8 leading-none tracking-tighter">{selectedService}</h3>
                  
                  <div className="grid gap-4">
                    <a 
                      href={WHATSAPP_URL} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="minimal-button bg-black text-white hover:bg-white hover:text-black flex items-center justify-center space-x-3 py-6"
                    >
                      <MessageCircle size={20} />
                      <span className="text-sm">Chat on WhatsApp</span>
                    </a>
                    <a 
                      href={INSTAGRAM_URL} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="minimal-button border-border-grey hover:border-black flex items-center justify-center space-x-3 py-6"
                    >
                      <Instagram size={20} />
                      <span className="text-sm">View on Instagram</span>
                    </a>
                  </div>
                </motion.div>
              </div>
            )}

            {/* Industrial Metrics */}
            <div className="mt-20 flex flex-wrap gap-12 items-end border-t border-border-grey pt-12">
              <div>
                <div className="text-4xl font-black">99%</div>
                <div className="text-[10px] uppercase font-black text-accent tracking-tighter">Precision Accuracy</div>
              </div>
              <div>
                <div className="text-4xl font-black">24h</div>
                <div className="text-[10px] uppercase font-black text-accent tracking-tighter">Fast Turnaround</div>
              </div>
              <div>
                <div className="text-4xl font-black">∞</div>
                <div className="text-[10px] uppercase font-black text-accent tracking-tighter">Customization</div>
              </div>
              <div className="ml-auto text-right">
                <p className="text-[10px] font-black uppercase tracking-[.3em] text-accent mb-1">Industrial Standard</p>
                <p className="text-xs font-black">CERTIFIED QUALITY CONTROL</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Sticky Footer */}
      <footer className="z-50 px-12 py-8 bg-black text-white flex flex-col md:flex-row justify-between items-center gap-6 border-t border-accent/20">
        <div className="text-[10px] tracking-[0.4em] font-black uppercase">
          &copy; 2026 Banij Corp. All rights reserved.
        </div>
        <div className="text-[10px] font-black text-accent uppercase italic">
          Industrial Precision Since 1998
        </div>
      </footer>
    </div>
  );
}
