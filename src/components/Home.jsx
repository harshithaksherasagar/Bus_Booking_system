import { useState } from 'react';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bus, MapPin, Calendar, CreditCard, Clock, Shield, Phone, Users, Star, ChevronRight } from 'lucide-react';

function Home() {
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
      question: "How do I book a bus ticket?",
      answer: "Simply select your departure and destination cities, choose your travel dates, select your preferred bus, choose your seats, and proceed to payment. It's that simple!"
    },
    {
      question: "Can I cancel my ticket?",
      answer: "Yes, you can cancel your ticket up to 24 hours before departure for a full refund. Cancellations made less than 24 hours before departure are subject to a cancellation fee."
    },
    {
      question: "Are there any discounts available?",
      answer: "We offer various discounts including student discounts, senior citizen discounts, and group booking discounts. Check our promotions section for current offers."
    },
    {
      question: "How do I modify my booking?",
      answer: "You can modify your booking by logging into your account, navigating to 'My Bookings', and selecting the booking you wish to modify."
    }
  ];

  const destinations = [
    { 
      name: "Delhi", 
      image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80", 
      rating: 4.8 
    },
    { 
      name: "Mumbai", 
      image: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80", 
      rating: 4.6 
    },
    { 
      name: "Jaipur", 
      image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80", 
      rating: 4.7 
    },
    { 
      name: "Bangalore", 
      image: "https://media.istockphoto.com/id/1382384282/photo/bangalore-or-bengaluru.webp?a=1&b=1&s=612x612&w=0&k=20&c=j9jKtYxzHAHjodEQYuVPvQKPAlXvjCzx_TvqLh6BmKM=", 
      rating: 4.5 
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-slate-800 opacity-90"></div>
        <div className="container mx-auto px-4 py-24 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h1 
              variants={fadeIn}
              className="text-5xl md:text-6xl font-bold mb-6"
            >
              Journey With <span className="text-red-500">Comfort</span> & <span className="text-red-500">Style</span>
            </motion.h1>
            <motion.p 
              variants={fadeIn}
              className="text-xl mb-8 text-slate-300"
            >
              Book your bus tickets instantly, travel with premium amenities, and enjoy a seamless journey with our state-of-the-art reservation system.
            </motion.p>
            
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </section>

      {/* Services Section */}
      <section className="py-20 container mx-auto px-4">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={fadeIn}
            className="text-3xl font-bold mb-4"
          >
            Our <span className="text-red-500">Premium</span> Services
          </motion.h2>
          <motion.p 
            variants={fadeIn}
            className="text-slate-600 max-w-2xl mx-auto"
          >
            Experience the best-in-class bus reservation services tailored to make your journey comfortable and hassle-free.
          </motion.p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <motion.div variants={fadeIn} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Bus className="text-red-500" size={24} />
            </div>
            <h3 className="font-semibold text-xl mb-2 text-center">Premium Fleet</h3>
            <p className="text-slate-600 text-center">Modern buses equipped with comfortable seating and amenities for a luxurious travel experience.</p>
          </motion.div>

          <motion.div variants={fadeIn} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <CreditCard className="text-red-500" size={24} />
            </div>
            <h3 className="font-semibold text-xl mb-2 text-center">Secure Payments</h3>
            <p className="text-slate-600 text-center">Multiple payment options with secure encryption to protect your financial information.</p>
          </motion.div>

          <motion.div variants={fadeIn} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Clock className="text-red-500" size={24} />
            </div>
            <h3 className="font-semibold text-xl mb-2 text-center">24/7 Support</h3>
            <p className="text-slate-600 text-center">Round-the-clock customer service to assist you at every step of your journey.</p>
          </motion.div>

          <motion.div variants={fadeIn} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Shield className="text-red-500" size={24} />
            </div>
            <h3 className="font-semibold text-xl mb-2 text-center">Safe Travel</h3>
            <p className="text-slate-600 text-center">Stringent safety protocols and experienced drivers ensure a safe and secure journey.</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-slate-100">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex flex-col md:flex-row items-center gap-12"
          >
            <motion.div variants={fadeIn} className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-6">Why Choose <span className="text-red-500">Our</span> Platform?</h2>
              <p className="text-slate-600 mb-8">We strive to provide the best bus reservation experience with a focus on comfort, reliability, and customer satisfaction.</p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-red-500 p-1 rounded-full mr-4 mt-1">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Extensive Network</h3>
                    <p className="text-slate-600">Access to the widest network of bus operators across India.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-500 p-1 rounded-full mr-4 mt-1">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Best Prices</h3>
                    <p className="text-slate-600">Competitive pricing with regular discounts and loyalty rewards.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-500 p-1 rounded-full mr-4 mt-1">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Hassle-free Booking</h3>
                    <p className="text-slate-600">Intuitive interface making the booking process quick and easy.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-500 p-1 rounded-full mr-4 mt-1">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Real-time Updates</h3>
                    <p className="text-slate-600">Stay informed with instant notifications about your journey.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div variants={fadeIn} className="md:w-1/2">
              <div className="relative">
                <div className="bg-red-500 absolute inset-0 rounded-lg transform translate-x-4 translate-y-4"></div>
                <img 
                  src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                  alt="Bus interior" 
                  className="relative z-10 rounded-lg shadow-xl" 
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-20 container mx-auto px-4">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={fadeIn}
            className="text-3xl font-bold mb-4"
          >
            Popular <span className="text-red-500">Destinations</span>
          </motion.h2>
          <motion.p 
            variants={fadeIn}
            className="text-slate-600 max-w-2xl mx-auto"
          >
            Explore our most-booked routes and plan your next adventure with us.
          </motion.p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {destinations.map((destination, index) => (
            <motion.div 
              key={index}
              variants={fadeIn}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="relative">
                <img src={destination.image} alt={destination.name} className="w-full h-48 object-cover" />
                <div className="absolute top-2 right-2 bg-white py-1 px-2 rounded-md flex items-center">
                  <Star className="text-yellow-500 mr-1" size={16} />
                  <span className="text-sm font-medium">{destination.rating}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{destination.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 text-sm">Starting from</span>
                  <span className="text-red-500 font-bold">₹999</span>
                </div>
                <button className="mt-4 w-full bg-slate-800 hover:bg-slate-900 text-white py-2 rounded-md text-sm transition-colors">
                  View Routes
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={fadeIn}
              className="text-3xl font-bold mb-4"
            >
              What Our <span className="text-red-500">Customers</span> Say
            </motion.h2>
            <motion.p 
              variants={fadeIn}
              className="text-slate-300 max-w-2xl mx-auto"
            >
              Don't just take our word for it. Here's what our satisfied customers have to say about their experience.
            </motion.p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div variants={fadeIn} className="bg-slate-800 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80" 
                  alt="Customer" 
                  className="w-12 h-12 rounded-full mr-4 object-cover" 
                />
                <div>
                  <h3 className="font-semibold">Priya Sharma</h3>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="text-yellow-500" size={16} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-slate-300">"The booking process was incredibly smooth. I was able to choose my preferred seat and the bus arrived right on time. Definitely using this service again!"</p>
            </motion.div>

            <motion.div variants={fadeIn} className="bg-slate-800 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80" 
                  alt="Customer" 
                  className="w-12 h-12 rounded-full mr-4 object-cover" 
                />
                <div>
                  <h3 className="font-semibold">Rahul Patel</h3>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={i < 4 ? "text-yellow-500" : "text-slate-600"} size={16} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-slate-300">"Great customer service! When my trip had to be rescheduled, the support team was quick to help me find an alternative. Very professional service."</p>
            </motion.div>

            <motion.div variants={fadeIn} className="bg-slate-800 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80" 
                  alt="Customer" 
                  className="w-12 h-12 rounded-full mr-4 object-cover" 
                />
                <div>
                  <h3 className="font-semibold">Neha Gupta</h3>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={i < 5 ? "text-yellow-500" : "text-slate-600"} size={16} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-slate-300">"The buses are comfortable and clean. WiFi worked perfectly throughout my journey, and the driver was very professional. Highly recommended!"</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 container mx-auto px-4">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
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
            Find answers to common questions about our services and booking process.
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
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-red-500 to-red-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.h2 
              variants={fadeIn}
              className="text-3xl font-bold mb-4"
            >
              Ready to Experience Premium Travel?
            </motion.h2>
            <motion.p 
              variants={fadeIn}
              className="text-white opacity-90 mb-8 max-w-2xl mx-auto"
            >
              Join thousands of satisfied travelers who choose our platform for their journeys. Book your first trip today and enjoy a comfortable and hassle-free experience.
            </motion.p>
            <motion.div variants={fadeIn}>
              <button className="bg-white text-red-500 font-medium py-3 px-8 rounded-md hover:bg-slate-50 transition-colors">
                Book Now
              </button>
              <button className="ml-4 border-2 border-white text-white font-medium py-3 px-8 rounded-md hover:bg-red-600 transition-colors">
                Contact Support
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="py-20 container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="flex flex-col md:flex-row items-center gap-12"
        >
          <motion.div variants={fadeIn} className="md:w-1/2 order-2 md:order-1">
            <div className="relative">
              <div className="bg-red-500 absolute inset-0 rounded-lg transform -translate-x-4 translate-y-4"></div>
              <img 
                src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" 
                alt="Mobile App" 
                className="relative z-10 rounded-lg shadow-xl mx-auto" 
              />
            </div>
          </motion.div>

          <motion.div variants={fadeIn} className="md:w-1/2 order-1 md:order-2">
            <h2 className="text-3xl font-bold mb-6">Book On The <span className="text-red-500">Go</span></h2>
            <p className="text-slate-600 mb-8">Download our mobile app and experience the convenience of booking bus tickets anytime, anywhere. Get exclusive mobile-only deals and instant access to your e-tickets.</p>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-red-500 p-1 rounded-full mr-4 mt-1">
                  <ChevronRight className="text-white" size={16} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Real-time Tracking</h3>
                  <p className="text-slate-600">Track your bus location in real-time and get accurate ETAs.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-red-500 p-1 rounded-full mr-4 mt-1">
                  <ChevronRight className="text-white" size={16} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Exclusive Discounts</h3>
                  <p className="text-slate-600">Get access to app-only discounts and loyalty rewards.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-red-500 p-1 rounded-full mr-4 mt-1">
                  <ChevronRight className="text-white" size={16} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Offline Access</h3>
                  <p className="text-slate-600">Access your tickets even without an internet connection.</p>
                </div>
              </div>
            </div>

            <div className="flex mt-8 space-x-4">
              <button className="bg-slate-900 text-white py-3 px-6 rounded-md flex items-center">
                <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.928 2.072a.95.95 0 00-.472.12L7.513 7.561a.93.93 0 00-.513.832v12.214a.93.93 0 00.513.832l9.943 5.369a.95.95 0 00.472.12.95.95 0 00.472-.12l9.943-5.37a.93.93 0 00.513-.83V8.391a.93.93 0 00-.513-.83l-9.943-5.37a.95.95 0 00-.472-.12z"/>
                </svg>
                <span>Google Play</span>
              </button>
              <button className="bg-slate-900 text-white py-3 px-6 rounded-md flex items-center">
                <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.8-3.29-.8-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <span>App Store</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-slate-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.h2 
              variants={fadeIn}
              className="text-3xl font-bold mb-4"
            >
              Stay <span className="text-red-500">Updated</span>
            </motion.h2>
            <motion.p 
              variants={fadeIn}
              className="text-slate-600 mb-8"
            >
              Subscribe to our newsletter and be the first to know about special offers, new routes, and travel tips.
            </motion.p>
            <motion.div 
              variants={fadeIn}
              className="flex flex-col sm:flex-row gap-4"
            >
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-grow py-3 px-4 rounded-md border border-slate-300 focus:outline-none focus:border-red-500"
              />
              <button className="bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-8 rounded-md transition-colors">
                Subscribe
              </button>
            </motion.div>
            <motion.p 
              variants={fadeIn}
              className="text-slate-500 text-sm mt-4"
            >
              By subscribing, you agree to our Privacy Policy and consent to receive updates from our company.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">IndiaBus</h3>
              <p className="text-slate-400 mb-4">Your trusted partner for safe and comfortable bus journeys across India.</p>
              <div className="flex space-x-4">
                <a href="#" className="text-white hover:text-red-500 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="text-white hover:text-red-500 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.008 10.008 0 01-3.127 1.195 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="text-white hover:text-red-500 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-red-500 transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Popular Routes</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Cancellation Policy</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Popular Routes</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-red-500 transition-colors">Delhi to Jaipur</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Mumbai to Pune</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Bangalore to Chennai</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Hyderabad to Bangalore</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Ahmedabad to Mumbai</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-2 text-slate-400">
                <li className="flex items-start">
                  <MapPin className="mr-2 mt-1 text-red-500 flex-shrink-0" size={18} />
                  <span>123 Transport Nagar, New Delhi - 110001</span>
                </li>
                <li className="flex items-center">
                  <Phone className="mr-2 text-red-500 flex-shrink-0" size={18} />
                  <span>+91 98765 43210</span>
                </li>
                <li className="flex items-center">
                  <svg className="mr-2 text-red-500 flex-shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <span>support@indiabus.com</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-400">
            <p>&copy; {new Date().getFullYear()} IndiaBus. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;