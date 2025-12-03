import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 font-bengali">What Our Customers Say <span className="text-teal-600">(কাস্টমার ফিডব্যাক)</span></h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
                We pride ourselves on providing safe, reliable, and friendly Toto services across the Sundarbans region.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((review) => (
                <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
                    <Quote className="absolute top-6 right-6 text-teal-100 w-12 h-12 rotate-180" />
                    
                    <div className="flex items-center gap-4 mb-6">
                        <img 
                            src={review.avatar} 
                            alt={review.name} 
                            className="w-14 h-14 rounded-full object-cover border-2 border-teal-500"
                        />
                        <div>
                            <h4 className="font-bold text-slate-800">{review.name}</h4>
                            <p className="text-xs text-slate-500 uppercase tracking-wide">{review.role}</p>
                        </div>
                    </div>

                    <div className="flex mb-4 text-amber-400">
                        {[...Array(5)].map((_, i) => (
                            <Star 
                                key={i} 
                                size={16} 
                                fill={i < review.rating ? "currentColor" : "none"} 
                                stroke={i < review.rating ? "none" : "currentColor"}
                                className={i < review.rating ? "" : "text-slate-300"}
                            />
                        ))}
                    </div>

                    <p className="text-slate-600 italic leading-relaxed">"{review.text}"</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;