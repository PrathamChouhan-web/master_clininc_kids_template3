/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  MessageCircle, 
  ChevronRight, 
  ArrowRight,
  Star,
  Play,
  Sparkles,
  Heart,
  Gift,
  Stethoscope
} from 'lucide-react';
import { clinicData } from './config/clinicData';
import { StatCard } from './components/StatCard';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { ServiceModal } from './components/ServiceModal';
import { AdventureQuiz } from './components/AdventureQuiz';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isChestOpen, setIsChestOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${clinicData.whatsappNumber}?text=${encodeURIComponent(clinicData.whatsappMessage)}`;

  return (
    <div className="min-h-screen selection:bg-primary selection:text-white overflow-x-hidden">
      {/* Modals */}
      <ServiceModal 
        isOpen={!!selectedService} 
        onClose={() => setSelectedService(null)} 
        service={selectedService} 
      />
      <AdventureQuiz 
        isOpen={isQuizOpen} 
        onClose={() => setIsQuizOpen(false)} 
      />

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-4 bg-surface/90 backdrop-blur-sm border-b-3 border-on-surface' : 'py-6 bg-transparent'
      }`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-12 h-12 bg-primary rounded-xl comic-border sticker-shadow-sm flex items-center justify-center text-white group-hover:-rotate-6 transition-transform">
              <Sparkles size={24} />
            </div>
            <span className="font-headline text-2xl font-black tracking-tighter text-on-surface">
              {clinicData.name.split(' ')[0]}<span className="text-primary">{clinicData.name.split(' ')[1]}</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {['Treatments', 'Fun Zone', 'Meet the Wizard', 'Results'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="font-headline font-bold text-on-surface hover:text-primary transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-1 bg-primary transition-all group-hover:w-full" />
              </a>
            ))}
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white font-headline font-black px-8 py-3 rounded-xl comic-border sticker-shadow press-interaction"
            >
              BOOK NOW
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-on-surface"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-surface pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {['Treatments', 'Fun Zone', 'Meet the Wizard', 'Results'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="font-headline text-3xl font-black text-on-surface"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a 
                href={whatsappUrl}
                className="w-full bg-primary text-white font-headline font-black py-5 rounded-2xl comic-border sticker-shadow mt-4 text-center"
              >
                BOOK MAGIC VISIT
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block bg-secondary-container comic-border px-4 py-1.5 rounded-full text-sm font-black text-on-surface mb-6 sticker-shadow-sm">
                {clinicData.hero.est}
              </div>
              <h1 className="font-headline text-6xl md:text-8xl font-black text-on-surface leading-[0.9] mb-8 tracking-tighter">
                {clinicData.hero.title} <br />
                <span className="text-primary italic">{clinicData.hero.titleAccent}</span> <br />
                {clinicData.hero.titleSuffix}
              </h1>
              <p className="text-xl text-on-surface/80 font-medium max-w-lg mb-10 leading-relaxed">
                {clinicData.hero.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <button 
                  onClick={() => setIsQuizOpen(true)}
                  className="bg-primary text-white font-headline font-black text-lg px-10 py-5 rounded-2xl comic-border sticker-shadow press-interaction flex items-center justify-center gap-3 group"
                >
                  START ADVENTURE <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <a 
                  href="#treatments"
                  className="bg-white text-on-surface font-headline font-black text-lg px-10 py-5 rounded-2xl comic-border sticker-shadow press-interaction flex items-center justify-center gap-3"
                >
                  VIEW SERVICES
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-[2rem] overflow-hidden comic-border sticker-shadow bg-white p-3">
                <img 
                  src={clinicData.hero.image} 
                  alt="Happy Patient" 
                  className="w-full h-full object-cover rounded-[1.5rem]"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-10 -left-10 z-20 bg-tertiary-container comic-border p-6 rounded-2xl sticker-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full comic-border flex items-center justify-center text-tertiary">
                    <Heart size={24} fill="currentColor" />
                  </div>
                  <div>
                    <p className="font-headline font-black text-on-surface leading-none">{clinicData.hero.badge}</p>
                    <p className="text-xs font-bold text-on-surface/60 uppercase mt-1">Verified Smiles</p>
                  </div>
                </div>
              </motion.div>

              {/* Decorative Elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary-fixed rounded-full comic-border -z-10 opacity-50" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white border-y-3 border-on-surface">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {clinicData.stats.map((stat, index) => (
              <StatCard key={index} {...stat} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="treatments" className="py-32">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-headline text-5xl md:text-6xl font-black text-on-surface mb-6 tracking-tight">
              Magical <span className="text-gradient">Treatments</span>
            </h2>
            <p className="text-lg font-medium text-on-surface/70">
              We use the latest wizardry to keep your smile sparkling and strong. No scary stuff, just pure magic!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {clinicData.services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className={`rounded-3xl comic-border sticker-shadow overflow-hidden bg-white p-4 h-full flex flex-col`}>
                  <div className="relative h-64 rounded-2xl overflow-hidden mb-6 comic-border">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className={`absolute top-4 left-4 ${service.color} comic-border p-3 rounded-xl sticker-shadow-sm`}>
                      {service.id === 'cleaning' && <Sparkles size={24} />}
                      {service.id === 'sealants' && <Heart size={24} />}
                      {service.id === 'ortho' && <Gift size={24} />}
                    </div>
                  </div>
                  <h3 className="font-headline text-2xl font-black text-on-surface mb-4">{service.title}</h3>
                  <p className="text-on-surface/70 font-medium mb-8 flex-grow leading-relaxed">
                    {service.description}
                  </p>
                  <button 
                    onClick={() => setSelectedService(service)}
                    className="flex items-center gap-2 font-headline font-black text-primary group-hover:gap-4 transition-all"
                  >
                    LEARN MORE <ChevronRight size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fun Zone Section */}
      <section id="fun-zone" className="py-32 bg-tertiary-container border-y-3 border-on-surface">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="font-headline text-5xl md:text-6xl font-black text-on-surface mb-8 tracking-tight leading-tight">
                The Coolest <br />
                <span className="text-white italic">Fun Zone</span> in Town!
              </h2>
              <div className="space-y-8">
                {clinicData.funZone.map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="flex gap-6 items-start"
                  >
                    <div className="w-12 h-12 shrink-0 bg-white rounded-xl comic-border sticker-shadow-sm flex items-center justify-center font-black text-xl">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-headline text-xl font-black text-on-surface mb-2">{item.title}</h4>
                      <p className="text-on-surface/70 font-medium">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6 pt-12">
                <div className="rounded-2xl overflow-hidden comic-border sticker-shadow aspect-square">
                  <img src={clinicData.funZone[0].image} alt="Fun Zone" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="rounded-2xl overflow-hidden comic-border sticker-shadow aspect-[3/4] bg-primary-container flex items-center justify-center p-8 text-center cursor-pointer group" onClick={() => setIsChestOpen(!isChestOpen)}>
                  <div className="relative z-10">
                    <motion.div animate={isChestOpen ? { rotate: [0, 10, -10, 0] } : {}} transition={{ repeat: Infinity, duration: 2 }}>
                      <Gift size={48} className="mx-auto mb-4 text-primary" />
                    </motion.div>
                    <p className="font-headline font-black text-on-surface leading-tight">
                      {isChestOpen ? "YOU FOUND THE PRIZES!" : "CLICK TO OPEN TREASURE CHEST"}
                    </p>
                    <AnimatePresence>
                      {isChestOpen && (
                        <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="mt-4 flex flex-wrap justify-center gap-2">
                          {["Toys", "Stickers", "Medals"].map(p => (
                            <span key={p} className="bg-white px-2 py-1 rounded-lg text-[10px] font-black comic-border sticker-shadow-sm">{p}</span>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="rounded-2xl overflow-hidden comic-border sticker-shadow aspect-[3/4]">
                  <img src={clinicData.funZone[1].image} alt="Fun Zone" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="rounded-2xl overflow-hidden comic-border sticker-shadow aspect-square">
                  <img src={clinicData.funZone[2].image} alt="Fun Zone" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="results" className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-headline text-5xl font-black text-on-surface mb-4">Magic Transformations</h2>
            <p className="text-lg font-medium text-on-surface/60">Real results from our brave little heroes.</p>
          </div>
          <BeforeAfterSlider 
            before={clinicData.beforeAfter[0].before}
            after={clinicData.beforeAfter[0].after}
            title={clinicData.beforeAfter[0].title}
          />
        </div>
      </section>

      {/* Doctor Section */}
      <section id="meet-the-wizard" className="py-32 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="bg-primary-container rounded-[3rem] comic-border sticker-shadow overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 md:p-20">
                <div className="inline-block bg-white comic-border px-4 py-1.5 rounded-full text-sm font-black text-primary mb-8 sticker-shadow-sm">
                  MEET THE WIZARD
                </div>
                <h2 className="font-headline text-5xl md:text-6xl font-black text-on-surface mb-8 tracking-tight">
                  {clinicData.doctor.name}
                </h2>
                <p className="text-2xl font-headline font-black text-primary mb-6 italic">
                  "{clinicData.doctor.role}"
                </p>
                <p className="text-xl text-on-surface/80 font-medium mb-10 leading-relaxed">
                  {clinicData.doctor.bio}
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="bg-white p-6 rounded-2xl comic-border sticker-shadow-sm">
                    <p className="text-primary font-black text-3xl mb-1">{clinicData.doctor.experience.split(' ')[0]}</p>
                    <p className="text-xs font-bold text-on-surface/60 uppercase tracking-wider">Years of Magic</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl comic-border sticker-shadow-sm">
                    <p className="text-secondary font-black text-3xl mb-1">100%</p>
                    <p className="text-xs font-bold text-on-surface/60 uppercase tracking-wider">Kid Approved</p>
                  </div>
                </div>
              </div>
              <div className="relative h-[500px] lg:h-auto">
                <img 
                  src={clinicData.doctor.image} 
                  alt={clinicData.doctor.name} 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-container/40 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-surface">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-headline text-5xl font-black text-on-surface mb-4">Happy Campers</h2>
            <p className="text-lg font-medium text-on-surface/60">What parents are saying about their magic visits.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            {clinicData.testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className={`${t.color} p-10 rounded-3xl comic-border sticker-shadow relative`}
              >
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-white rounded-full comic-border flex items-center justify-center sticker-shadow-sm">
                  <Star size={32} fill="#FFD700" color="#FFD700" />
                </div>
                <p className="text-xl font-bold text-on-surface mb-8 leading-relaxed italic">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full comic-border" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-headline font-black text-on-surface">{t.name}</h4>
                    <p className="text-sm font-bold text-on-surface/60">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-headline text-5xl font-black text-on-surface mb-4">Common <span className="text-primary">Questions</span></h2>
            <p className="text-on-surface/70 font-medium">Everything you need to know for your hero's mission.</p>
          </div>
          <div className="max-w-3xl mx-auto grid gap-6">
            {clinicData.faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl comic-border sticker-shadow-sm p-8"
              >
                <h4 className="font-headline text-xl font-black text-on-surface mb-3">{faq.question}</h4>
                <p className="text-on-surface/70 font-medium leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-on-surface text-white pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-primary rounded-xl comic-border flex items-center justify-center text-white">
                  <Sparkles size={24} />
                </div>
                <span className="font-headline text-3xl font-black tracking-tighter">
                  {clinicData.name.split(' ')[0]}<span className="text-primary">{clinicData.name.split(' ')[1]}</span>
                </span>
              </div>
              <p className="text-white/60 text-lg max-w-md mb-10">
                {clinicData.description}
              </p>
              <div className="flex gap-4">
                {['facebook', 'instagram', 'twitter'].map(social => (
                  <div key={social} className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">
                    <div className="w-5 h-5 bg-white/40 rounded-sm" />
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-headline text-xl font-black mb-8">Adventure Map</h4>
              <ul className="space-y-4 text-white/60 font-bold">
                <li><a href="#treatments" className="hover:text-primary transition-colors">Treatments</a></li>
                <li><a href="#fun-zone" className="hover:text-primary transition-colors">Fun Zone</a></li>
                <li><a href="#meet-the-wizard" className="hover:text-primary transition-colors">Meet the Wizard</a></li>
                <li><a href="#results" className="hover:text-primary transition-colors">Results</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-headline text-xl font-black mb-8">Contact Info</h4>
              <ul className="space-y-6 text-white/60 font-bold">
                <li className="flex gap-4">
                  <Phone size={20} className="text-primary shrink-0" />
                  <span>{clinicData.phone}</span>
                </li>
                <li className="flex gap-4">
                  <Mail size={20} className="text-primary shrink-0" />
                  <span>{clinicData.email}</span>
                </li>
                <li className="flex gap-4">
                  <MapPin size={20} className="text-primary shrink-0" />
                  <span>{clinicData.address}</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 font-bold text-sm">
            <p>© 2026 {clinicData.name}. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-2xl comic-border sticker-shadow press-interaction group"
      >
        <div className="flex items-center gap-3">
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-headline font-black whitespace-nowrap">
            CHAT WITH US
          </span>
          <MessageCircle size={32} fill="currentColor" />
        </div>
      </a>
    </div>
  );
};

export default App;
