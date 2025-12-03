import React, { useState } from 'react';
import { ROUTES } from '../constants';
import { BookingDetails } from '../types';
import { Calendar, Users, MapPin, Phone, User, CheckCircle } from 'lucide-react';

const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState<BookingDetails>({
    routeId: ROUTES[0].id,
    date: '',
    passengers: 2,
    name: '',
    phone: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({ ...formData, name: '', phone: '', date: '' });
  };

  const selectedRoute = ROUTES.find(r => r.id === formData.routeId);

  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden p-8 text-center" id="booking">
        <div className="flex justify-center mb-6">
          <CheckCircle className="text-teal-500 w-24 h-24" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Booking Successful!</h2>
        <p className="text-lg text-slate-600 mb-8">
          Thank you, <span className="font-semibold">{formData.name}</span>. We have received your request for a Toto from 
          <br/>
          <span className="text-teal-600 font-bold">{selectedRoute?.from}</span> to <span className="text-teal-600 font-bold">{selectedRoute?.to}</span>.
        </p>
        <div className="bg-teal-50 p-6 rounded-xl inline-block text-left mb-8">
          <p className="text-sm text-slate-500 uppercase tracking-wide font-semibold mb-2">Order Summary</p>
          <p className="text-slate-800"><strong>Date:</strong> {formData.date}</p>
          <p className="text-slate-800"><strong>Passengers:</strong> {formData.passengers}</p>
          <p className="text-slate-800"><strong>Estimated Price:</strong> ₹{selectedRoute?.price}</p>
          <p className="text-slate-800 mt-2 text-sm">We will call you at <strong>{formData.phone}</strong> shortly to confirm.</p>
        </div>
        <div>
            <button 
                onClick={handleReset}
                className="px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg transition-colors"
            >
                Book Another Ride
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row" id="booking">
      {/* Left Info Panel */}
      <div className="md:w-1/3 bg-teal-800 p-8 text-white flex flex-col justify-between">
        <div>
            <h3 className="text-2xl font-bold mb-6">Start Your Journey</h3>
            <p className="mb-6 opacity-90">
                Book a reliable Toto (E-Rickshaw) from Namkhana Station directly to your hotel or destination in Bakkhali or Mousuni.
            </p>
            <ul className="space-y-4 text-sm opacity-80">
                <li className="flex items-center gap-2">
                    <CheckCircle size={16} /> Clean & Safe Vehicles
                </li>
                <li className="flex items-center gap-2">
                    <CheckCircle size={16} /> Verified Local Drivers
                </li>
                <li className="flex items-center gap-2">
                    <CheckCircle size={16} /> Fixed Reasonable Rates
                </li>
                <li className="flex items-center gap-2">
                    <CheckCircle size={16} /> 24/7 Support
                </li>
            </ul>
        </div>
        <div className="mt-8">
            <p className="text-xs uppercase tracking-widest opacity-60">Selected Route Price</p>
            <p className="text-4xl font-bold mt-2">₹{selectedRoute?.price}</p>
            <p className="text-sm opacity-75">per vehicle (max 4 pax)</p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="md:w-2/3 p-8 md:p-12">
        <h2 className="text-3xl font-bold text-slate-800 mb-8 font-bengali">Book Your Toto <span className="text-teal-600">(বুকিং করুন)</span></h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Route Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                <MapPin size={18} /> Select Route
            </label>
            <div className="grid grid-cols-1 gap-4">
                {ROUTES.map((route) => (
                    <div 
                        key={route.id}
                        onClick={() => setFormData({...formData, routeId: route.id})}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex justify-between items-center ${
                            formData.routeId === route.id 
                            ? 'border-teal-500 bg-teal-50' 
                            : 'border-slate-200 hover:border-teal-300'
                        }`}
                    >
                        <div>
                            <p className="font-semibold text-slate-800">{route.from} → {route.to}</p>
                            <p className="text-xs text-slate-500">{route.duration}</p>
                        </div>
                        <p className="font-bold text-teal-700">₹{route.price}</p>
                    </div>
                ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Date */}
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                    <Calendar size={18} /> Date of Travel
                </label>
                <input 
                    type="date" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
            </div>

            {/* Passengers */}
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                    <Users size={18} /> Passengers
                </label>
                <select 
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    value={formData.passengers}
                    onChange={(e) => setFormData({...formData, passengers: Number(e.target.value)})}
                >
                    {[1, 2, 3, 4, 5].map(num => (
                        <option key={num} value={num}>{num} Person{num > 1 ? 's' : ''}</option>
                    ))}
                </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                    <User size={18} /> Full Name
                </label>
                <input 
                    type="text" 
                    required
                    placeholder="e.g. Rahul Chatterjee"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
            </div>

            {/* Phone */}
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                    <Phone size={18} /> Mobile Number
                </label>
                <input 
                    type="tel" 
                    required
                    placeholder="10 digit number"
                    pattern="[0-9]{10}"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            Confirm Booking Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;