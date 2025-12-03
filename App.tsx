import React from 'react';
import HeroSlider from './components/HeroSlider';
import BookingForm from './components/BookingForm';
import Testimonials from './components/Testimonials';
import ChatAssistant from './components/ChatAssistant';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
                <span className="bg-teal-600 text-white p-2 rounded-lg font-bold text-xl">ST</span>
                <span className="text-xl font-bold text-slate-800 tracking-tight">Sagar<span className="text-teal-600">Toto</span></span>
            </div>
            <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
                <a href="#" className="hover:text-teal-600 transition-colors">Home</a>
                <a href="#about" className="hover:text-teal-600 transition-colors">Routes</a>
                <a href="#reviews" className="hover:text-teal-600 transition-colors">Reviews</a>
                <a href="#contact" className="hover:text-teal-600 transition-colors">Contact</a>
            </div>
            <a 
                href="#booking"
                className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2 rounded-full font-medium transition-colors text-sm"
            >
                Book Now
            </a>
        </div>
      </nav>

      {/* Hero Section */}
      <HeroSlider />

      {/* Main Content Area */}
      <main className="flex-grow">
        
        {/* About / Intro */}
        <section className="py-16 bg-teal-50" id="about">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Explore the Beauty of South Bengal</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
                    <div className="p-6 bg-white rounded-xl shadow-sm hover:-translate-y-2 transition-transform">
                        <div className="h-40 bg-slate-200 rounded-lg mb-4 overflow-hidden">
                            <img src="https://picsum.photos/400/300?random=20" alt="Namkhana" className="w-full h-full object-cover" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Namkhana</h3>
                        <p className="text-slate-600 text-sm">The gateway to the delta. We provide pickup directly from the railway station.</p>
                    </div>
                    <div className="p-6 bg-white rounded-xl shadow-sm hover:-translate-y-2 transition-transform">
                        <div className="h-40 bg-slate-200 rounded-lg mb-4 overflow-hidden">
                            <img src="https://picsum.photos/400/300?random=21" alt="Bakkhali" className="w-full h-full object-cover" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Bakkhali</h3>
                        <p className="text-slate-600 text-sm">Enjoy the serene beaches. Our Totos take you to all the major sightseeing spots.</p>
                    </div>
                    <div className="p-6 bg-white rounded-xl shadow-sm hover:-translate-y-2 transition-transform">
                        <div className="h-40 bg-slate-200 rounded-lg mb-4 overflow-hidden">
                            <img src="https://picsum.photos/400/300?random=22" alt="Mousuni" className="w-full h-full object-cover" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Mousuni Island</h3>
                        <p className="text-slate-600 text-sm">Adventure awaits. We drop you at the exact ferry point for your island camp.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Booking Section */}
        <section className="py-20 bg-white relative">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-slate-100 skew-y-3 origin-top-left -z-10"></div>
            <div className="container mx-auto px-4">
                <div className="text-center mb-10">
                    <span className="text-teal-600 font-bold tracking-wider uppercase text-sm">Easy Reservation</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Book Your Ride Online</h2>
                </div>
                <BookingForm />
            </div>
        </section>

        {/* Testimonials */}
        <div id="reviews">
            <Testimonials />
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12" id="contact">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                    <h3 className="text-white text-2xl font-bold mb-4">Sagar<span className="text-teal-500">Toto</span></h3>
                    <p className="mb-6 max-w-sm text-slate-400">
                        Connecting travelers to the heart of Sundarbans. Reliable, affordable, and safe electric rickshaw services for Namkhana, Bakkhali, and Mousuni.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-teal-600 transition-colors"><Facebook size={20} /></a>
                        <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-teal-600 transition-colors"><Instagram size={20} /></a>
                    </div>
                </div>
                
                <div>
                    <h4 className="text-white font-bold mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-teal-400">Home</a></li>
                        <li><a href="#booking" className="hover:text-teal-400">Book a Ride</a></li>
                        <li><a href="#reviews" className="hover:text-teal-400">Reviews</a></li>
                        <li><a href="#" className="hover:text-teal-400">Terms of Service</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-4">Contact Us</h4>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-start gap-3">
                            <MapPin size={18} className="text-teal-500 mt-0.5" />
                            <span>Station Road, Namkhana<br/>South 24 Parganas, WB 743347</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone size={18} className="text-teal-500" />
                            <span>+91 98765 43210</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail size={18} className="text-teal-500" />
                            <span>support@sagartoto.com</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
                &copy; {new Date().getFullYear()} SagarToto. All rights reserved. Made with ❤️ for Sundarbans.
            </div>
        </div>
      </footer>

      {/* AI Assistant */}
      <ChatAssistant />
    </div>
  );
};

export default App;