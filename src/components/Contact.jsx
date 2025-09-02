import { useState } from 'react';
import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, ChevronRight, Send, MessageSquare, Users, HelpCircle } from 'lucide-react';

function Contact() {
  const [activeTab, setActiveTab] = useState('general');
  const [selectedFaq, setSelectedFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const faqs = [
    {
      question: "How can I track my booking?",
      answer: "You can track your booking by logging into your account and navigating to 'My Bookings'. Alternatively, you can use the booking reference number sent to your email to track your booking status."
    },
    {
      question: "What is your cancellation policy?",
      answer: "We offer full refunds for cancellations made at least 24 hours before departure. Cancellations made less than 24 hours before departure are subject to a cancellation fee of 25% of the ticket price."
    },
    {
      question: "Can I change my travel date after booking?",
      answer: "Yes, you can change your travel date up to 12 hours before departure. A small rescheduling fee may apply depending on the fare difference and availability."
    },
    {
      question: "How early should I arrive before departure?",
      answer: "We recommend arriving at least 30 minutes before scheduled departure to allow time for check-in and boarding. For peak travel seasons, arriving 45-60 minutes early is advisable."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-slate-800 opacity-90"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.h1 
              variants={fadeIn}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              Get in <span className="text-red-500">Touch</span> With Us
            </motion.h1>
            <motion.p 
              variants={fadeIn}
              className="text-xl mb-8 text-slate-300"
            >
              Our dedicated support team is here to assist you with any inquiries, feedback, or concerns you may have.
            </motion.p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 container mx-auto px-4 relative -mt-20">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <motion.div 
            variants={fadeIn}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
          >
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Phone className="text-red-500" size={24} />
            </div>
            <h3 className="font-semibold text-xl mb-2">Call Us</h3>
            <p className="text-slate-600 mb-3">Our support team is available 24/7</p>
            <a href="tel:+918001234567" className="text-red-500 font-medium">+91 80012 34567</a>
          </motion.div>

          <motion.div 
            variants={fadeIn}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
          >
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Mail className="text-red-500" size={24} />
            </div>
            <h3 className="font-semibold text-xl mb-2">Email Us</h3>
            <p className="text-slate-600 mb-3">Send us an email and we'll respond within 24 hours</p>
            <a href="mailto:support@journeycomfort.in" className="text-red-500 font-medium">support@journeycomfort.in</a>
          </motion.div>

          <motion.div 
            variants={fadeIn}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
          >
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <MapPin className="text-red-500" size={24} />
            </div>
            <h3 className="font-semibold text-xl mb-2">Visit Us</h3>
            <p className="text-slate-600 mb-3">Come to our office for in-person assistance</p>
            <p className="text-red-500 font-medium">42, MG Road, Bengaluru</p>
          </motion.div>

          <motion.div 
            variants={fadeIn}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
          >
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <MessageSquare className="text-red-500" size={24} />
            </div>
            <h3 className="font-semibold text-xl mb-2">Live Chat</h3>
            <p className="text-slate-600 mb-3">Chat with our agents in real-time</p>
            <button className="text-red-500 font-medium">Start Chat</button>
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Form and Map Section */}
      <section className="py-16 container mx-auto px-4">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="flex flex-col lg:flex-row gap-12"
        >
          {/* Contact Form */}
          <motion.div 
            variants={fadeIn}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl font-bold mb-6">Send Us a <span className="text-red-500">Message</span></h2>
            <p className="text-slate-600 mb-8">Fill out the form below and our team will get back to you as soon as possible.</p>
            
            <div className="bg-white p-8 rounded-lg shadow-md">
              {/* Contact Tabs */}
              <div className="flex mb-6 border-b">
                <button 
                  className={`pb-3 px-4 font-medium ${activeTab === 'general' ? 'text-red-500 border-b-2 border-red-500' : 'text-slate-500'}`}
                  onClick={() => setActiveTab('general')}
                >
                  General Inquiry
                </button>
                <button 
                  className={`pb-3 px-4 font-medium ${activeTab === 'support' ? 'text-red-500 border-b-2 border-red-500' : 'text-slate-500'}`}
                  onClick={() => setActiveTab('support')}
                >
                  Support Request
                </button>
                <button 
                  className={`pb-3 px-4 font-medium ${activeTab === 'feedback' ? 'text-red-500 border-b-2 border-red-500' : 'text-slate-500'}`}
                  onClick={() => setActiveTab('feedback')}
                >
                  Feedback
                </button>
              </div>
              
              {/* Contact Form */}
              <form>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                    <input 
                      type="text" 
                      className="w-full p-3 rounded-md border border-slate-300 focus:outline-none focus:border-red-500" 
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full p-3 rounded-md border border-slate-300 focus:outline-none focus:border-red-500" 
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full p-3 rounded-md border border-slate-300 focus:outline-none focus:border-red-500" 
                    placeholder="Enter your email address"
                  />
                </div>
                
                {activeTab === 'support' && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Booking Reference</label>
                    <input 
                      type="text" 
                      className="w-full p-3 rounded-md border border-slate-300 focus:outline-none focus:border-red-500" 
                      placeholder="Enter your booking reference number"
                    />
                  </div>
                )}
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                  <input 
                    type="text" 
                    className="w-full p-3 rounded-md border border-slate-300 focus:outline-none focus:border-red-500" 
                    placeholder="Enter subject"
                  />
                </div>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                  <textarea 
                    className="w-full p-3 rounded-md border border-slate-300 focus:outline-none focus:border-red-500 h-32" 
                    placeholder="Write your message here..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-6 rounded-md transition-colors flex items-center justify-center"
                >
                  <Send size={18} className="mr-2" />
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
          
          {/* Map and Office Details */}
          <motion.div 
            variants={fadeIn}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl font-bold mb-6">Our <span className="text-red-500">Location</span></h2>
            <p className="text-slate-600 mb-8">Visit our main office or one of our many service centers across India.</p>
            
            {/* Enhanced Map Placeholder with Indian Map Styling */}
            <div className="bg-white h-64 mb-8 rounded-lg relative overflow-hidden shadow-md">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full bg-blue-50">
                  {/* Stylized India Map with Location Pin */}
                  <svg viewBox="0 0 800 400" className="w-full h-full">
                    {/* Background */}
                    <rect x="0" y="0" width="800" height="400" fill="#f1f5f9" />
                    
                    {/* Simplified India Map Outline */}
                    <path d="M400,80 C500,100 550,150 560,250 C570,350 500,380 450,350 C400,320 350,350 300,320 C250,290 220,200 250,150 C280,100 350,70 400,80 Z" 
                          fill="#e5e7eb" stroke="#94a3b8" strokeWidth="2" />
                    
                    {/* Major Cities Dots */}
                    <circle cx="380" cy="150" r="5" fill="#94a3b8" />
                    <circle cx="450" cy="200" r="5" fill="#94a3b8" />
                    <circle cx="320" cy="230" r="5" fill="#94a3b8" />
                    <circle cx="400" cy="280" r="5" fill="#94a3b8" />
                    
                    {/* Bengaluru Pin */}
                    <circle cx="380" cy="250" r="10" fill="#ef4444" />
                    <path d="M380,250 L380,210" stroke="#ef4444" strokeWidth="3" />
                    <circle cx="380" cy="210" r="15" fill="#fee2e2" stroke="#ef4444" strokeWidth="3" />
                    
                    {/* Company Location Marker */}
                    <circle cx="380" cy="210" r="6" fill="#ef4444" />
                  </svg>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white to-transparent h-16"></div>
              <div className="absolute bottom-4 left-4 bg-white px-3 py-1 rounded-full shadow-md flex items-center">
                <MapPin size={16} className="text-red-500 mr-1" />
                <span className="text-sm font-medium">Bengaluru, India</span>
              </div>
            </div>
            
            {/* Office Details */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-xl mb-4">Headquarters</h3>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <MapPin size={18} className="text-red-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-slate-600">42, MG Road, Near Trinity Metro Station, Bengaluru, Karnataka 560001, India</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Clock size={18} className="text-red-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Business Hours</p>
                    <p className="text-slate-600">Monday - Saturday: 9:30 AM - 6:30 PM</p>
                    <p className="text-slate-600">Sunday: 10:00 AM - 2:00 PM</p>
                    <p className="text-slate-600">Public Holidays: Closed</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone size={18} className="text-red-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-slate-600">+91 80012 34567 (Toll-free)</p>
                    <p className="text-slate-600">+91 80 4567 8901 (Direct)</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-slate-200">
                <h4 className="font-medium mb-2">Need directions?</h4>
                <button className="text-red-500 hover:text-red-600 font-medium flex items-center">
                  Get Directions
                  <ChevronRight size={16} className="ml-1" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-slate-100">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.h2 
              variants={fadeIn}
              className="text-3xl font-bold mb-4"
            >
              Frequently Asked <span className="text-red-500">Questions</span>
            </motion.h2>
            <motion.p 
              variants={fadeIn}
              className="text-slate-600 max-w-2xl mx-auto"
            >
              Find answers to common questions about our services, booking process, and policies.
            </motion.p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto"
          >
            {faqs.map((faq, index) => (
              <motion.div 
                key={index}
                variants={fadeIn}
                className="mb-4"
              >
                <button 
                  className={`flex justify-between items-center w-full p-4 text-left ${
                    selectedFaq === index ? 'bg-red-500 text-white' : 'bg-white'
                  } rounded-lg shadow-sm hover:shadow transition-all`}
                  onClick={() => setSelectedFaq(selectedFaq === index ? null : index)}
                >
                  <span className="font-medium">{faq.question}</span>
                  <ChevronRight 
                    size={20} 
                    className={`transform transition-transform ${selectedFaq === index ? 'rotate-90' : ''}`} 
                  />
                </button>
                {selectedFaq === index && (
                  <div className="bg-white p-4 rounded-b-lg shadow-sm mt-1">
                    <p className="text-slate-600">{faq.answer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mt-10"
          >
            <p className="text-slate-600 mb-4">Can't find the answer you're looking for?</p>
            <div className="flex justify-center gap-4">
              <button className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-6 rounded-md transition-colors flex items-center">
                <HelpCircle size={18} className="mr-2" />
                View All FAQs
              </button>
              <button className="border border-red-500 text-red-500 hover:bg-red-50 font-medium py-2 px-6 rounded-md transition-colors flex items-center">
                <Users size={18} className="mr-2" />
                Contact Support
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-red-500 to-red-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.h2 
              variants={fadeIn}
              className="text-3xl font-bold mb-4"
            >
              Ready to Experience Premium Travel?
            </motion.h2>
            <motion.p 
              variants={fadeIn}
              className="text-white opacity-90 mb-8"
            >
              Book your journey today and enjoy a comfortable, hassle-free experience with our premium bus services across India.
            </motion.p>
            <motion.div variants={fadeIn}>
              <button className="bg-white text-red-500 font-medium py-3 px-8 rounded-md hover:bg-slate-50 transition-colors">
                Book Now
              </button>
              <button className="ml-4 border-2 border-white text-white font-medium py-3 px-8 rounded-md hover:bg-red-600 transition-colors">
                View Routes
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Contact;