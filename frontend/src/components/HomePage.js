import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Wrench, Droplets, Flame, Star, MapPin, Phone, Mail, Calendar } from 'lucide-react';
import { mockData } from '../data/mock';
import ParticleEffect from './ParticleEffect';
import { useToast } from '../hooks/use-toast';

const HomePage = () => {
  const [garageOpen, setGarageOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' });
  const { toast } = useToast();

  useEffect(() => {
    // Auto-open garage door after 1 second
    const timer = setTimeout(() => setGarageOpen(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Auto-rotate testimonials
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % mockData.testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Message envoyé !",
      description: "Nous vous contacterons rapidement pour votre projet custom.",
    });
    setContactForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <ParticleEffect />
      
      {/* Header */}
      <header className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-red-500/30">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center shadow-lg shadow-red-500/30">
              <span className="text-white font-bold text-xl">B</span>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wider neon-text">BENNY'S</h1>
              <p className="text-xs text-gray-400 tracking-widest">CUSTOM MOTORS</p>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {['Accueil', 'Services', 'Galerie', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} 
                 className="text-gray-300 hover:text-red-400 transition-all duration-300 hover:drop-shadow-lg hover:shadow-red-400/50">
                {item}
              </a>
            ))}
          </div>
          
          <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-300">
            <Calendar className="w-4 h-4 mr-2" />
            Rendez-vous
          </Button>
        </nav>
      </header>

      {/* Hero Section - Garage Door Effect */}
      <section id="accueil" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>
        
        {/* Garage Door */}
        <div className={`garage-door ${garageOpen ? 'open' : ''} absolute inset-0 z-20`}>
          <div className="garage-door-panel bg-gradient-to-b from-gray-700 via-gray-800 to-gray-900 h-full w-full relative">
            <div className="absolute inset-0 garage-texture"></div>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
              <div className="w-16 h-2 bg-gray-600 rounded-full garage-handle shadow-inner"></div>
            </div>
          </div>
        </div>

        {/* Workshop Behind Door */}
        <div className={`workshop-reveal ${garageOpen ? 'revealed' : ''} absolute inset-0 z-10`}>
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-red-900/30"></div>
          <img 
            src="https://images.unsplash.com/photo-1570129476815-ba368ac77013?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxnYXJhZ2UlMjB3b3Jrc2hvcHxlbnwwfHx8fDE3NTQ5MTQyMzV8MA&ixlib=rb-4.1.0&q=85"
            alt="Workshop"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60"></div>
        </div>

        {/* Hero Content */}
        <div className={`hero-content ${garageOpen ? 'visible' : ''} relative z-30 text-center px-6`}>
          <div className="space-y-6">
            <h1 className="text-6xl md:text-8xl font-black tracking-wider neon-glow">
              BENNY'S
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold text-red-400 tracking-widest chrome-text">
              CUSTOM MOTORS
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Depuis 1993, nous transformons vos véhicules en œuvres uniques. 
              <span className="text-red-400 font-semibold"> Rien n'est standard, tout est sur mesure.</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-xl px-8 py-4 shadow-2xl shadow-red-500/40 hover:shadow-red-500/60 transition-all duration-300 hover:scale-105">
                <Wrench className="w-6 h-6 mr-3" />
                Nos Services
              </Button>
              <Button variant="outline" className="border-2 border-red-500 text-red-400 hover:bg-red-500 hover:text-white text-xl px-8 py-4 backdrop-blur-sm transition-all duration-300 hover:scale-105">
                <Phone className="w-6 h-6 mr-3" />
                Nous Contacter
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30">
          <div className="scroll-indicator animate-bounce">
            <div className="w-1 h-16 bg-gradient-to-b from-red-500 to-transparent rounded-full"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold neon-glow">
                Passion & Expertise
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Depuis toujours, <span className="text-red-400 font-semibold">Marc White</span> vit pour le custom. 
                Des jantes chromées aux peintures folles, des moteurs surboostés aux finitions de compétition, 
                il transforme chaque véhicule en œuvre unique.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Chez Benny's Custom Motors, rien n'est standard, tout est sur mesure. 
                Chaque projet est une nouvelle aventure, chaque véhicule une nouvelle création.
              </p>
              <div className="flex space-x-4">
                <Badge className="bg-red-600/20 border-red-500 text-red-400 px-4 py-2">30+ ans d'expérience</Badge>
                <Badge className="bg-blue-600/20 border-blue-500 text-blue-400 px-4 py-2">1000+ véhicules customisés</Badge>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-red-500/20 to-blue-500/20 rounded-xl blur-lg group-hover:blur-xl transition-all duration-300"></div>
              <img 
                src="https://images.unsplash.com/photo-1615906655593-ad0386982a0f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHxtZWNoYW5pY3xlbnwwfHx8fDE3NTQ5MTQyMjl8MA&ixlib=rb-4.1.0&q=85"
                alt="Marc White - Founder"
                className="relative w-full rounded-xl shadow-2xl hover:scale-105 transition-all duration-500"
              />
              <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg p-3">
                <p className="text-red-400 font-semibold">Marc White</p>
                <p className="text-sm text-gray-300">Founder & Master Tuner</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 relative bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold neon-glow mb-4">Nos Services</h2>
            <p className="text-xl text-gray-400">Excellence et passion dans chaque intervention</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {mockData.services.map((service, index) => (
              <Card key={index} className="service-card bg-gray-900/50 border-gray-700 hover:border-red-500/50 transition-all duration-500 group hover:scale-105">
                <CardContent className="p-8 text-center space-y-4">
                  <div className="service-icon-container mb-6">
                    {service.icon === 'wrench' && <Wrench className="w-16 h-16 mx-auto text-red-400 group-hover:text-red-300 transition-colors duration-300" />}
                    {service.icon === 'droplets' && <Droplets className="w-16 h-16 mx-auto text-blue-400 group-hover:text-blue-300 transition-colors duration-300" />}
                    {service.icon === 'flame' && <Flame className="w-16 h-16 mx-auto text-yellow-400 group-hover:text-yellow-300 transition-colors duration-300" />}
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-red-400 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">{service.description}</p>
                  <div className="pt-4">
                    <Badge className="bg-red-600/20 border-red-500 text-red-400">
                      {service.price}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-sm text-gray-500 italic">
              * Nous ne travaillons pas sur les bateaux, avions ou hélicoptères
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galerie" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold neon-glow mb-4">Galerie Avant/Après</h2>
            <p className="text-xl text-gray-400">Nos transformations les plus spectaculaires</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockData.gallery.map((item, index) => (
              <div key={index} className="gallery-item group relative overflow-hidden rounded-xl">
                <div className="before-after-container relative">
                  <img 
                    src={item.before}
                    alt={`${item.title} - Avant`}
                    className="w-full h-64 object-cover transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-300">{item.description}</p>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-red-600/80 border-red-500 text-white">
                      {item.type}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold neon-glow mb-4">Témoignages</h2>
            <p className="text-xl text-gray-400">Ce que disent nos clients</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Card className="testimonial-card bg-gray-900/50 border-gray-700 p-8">
              <CardContent className="text-center space-y-6">
                <div className="flex justify-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-xl md:text-2xl text-gray-300 italic leading-relaxed">
                  "{mockData.testimonials[currentTestimonial].text}"
                </blockquote>
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xl">
                      {mockData.testimonials[currentTestimonial].name.charAt(0)}
                    </span>
                  </div>
                  <div className="text-left">
                    <p className="text-lg font-semibold text-white">
                      {mockData.testimonials[currentTestimonial].name}
                    </p>
                    <p className="text-gray-400">
                      {mockData.testimonials[currentTestimonial].vehicle}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="flex justify-center space-x-2 mt-8">
              {mockData.testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? 'bg-red-500 shadow-lg shadow-red-500/50' : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                  onClick={() => setCurrentTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold neon-glow mb-4">Contact</h2>
            <p className="text-xl text-gray-400">Prêt à transformer votre véhicule ?</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="bg-gray-900/50 border-gray-700">
              <CardContent className="p-8">
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="input-group">
                      <input
                        type="text"
                        placeholder="Votre nom"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all duration-300"
                        required
                      />
                    </div>
                    <div className="input-group">
                      <input
                        type="email"
                        placeholder="Votre email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all duration-300"
                        required
                      />
                    </div>
                  </div>
                  <div className="input-group">
                    <input
                      type="tel"
                      placeholder="Votre téléphone"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                      className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all duration-300"
                    />
                  </div>
                  <div className="input-group">
                    <textarea
                      placeholder="Décrivez votre projet custom..."
                      rows={5}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all duration-300 resize-none"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-xl py-4 shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-300 hover:scale-105">
                    <Mail className="w-5 h-5 mr-3" />
                    Envoyer le Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-8">
              <Card className="bg-gray-900/50 border-gray-700">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-red-400 mb-4">Informations</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-red-400" />
                      <span className="text-gray-300">123 Rue du Tuning, 75020 Paris</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-red-400" />
                      <span className="text-gray-300">01 23 45 67 89</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-red-400" />
                      <span className="text-gray-300">contact@bennyscustom.fr</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gray-900/50 border-gray-700">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-blue-400 mb-4">Horaires</h3>
                  <div className="space-y-2 text-gray-300">
                    <p>Lundi - Vendredi: 8h - 18h</p>
                    <p>Samedi: 9h - 16h</p>
                    <p className="text-red-400">Dimanche: Fermé</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">B</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold neon-text">BENNY'S</h3>
                  <p className="text-xs text-gray-400">CUSTOM MOTORS</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Votre partenaire custom depuis 1993. Transformons ensemble votre véhicule en œuvre unique.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-red-400">Services Rapides</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>• Réparation express</p>
                <p>• Nettoyage premium</p>
                <p>• Custom sur mesure</p>
                <p>• Devis gratuit</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-blue-400">Suivez-nous</h4>
              <p className="text-sm text-gray-400">
                Découvrez nos dernières créations et transformations sur nos réseaux sociaux.
              </p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-500 text-sm">
              © 2025 Benny's Custom Motors. Tous droits réservés. | Depuis 1993, nous customisons vos rêves.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;