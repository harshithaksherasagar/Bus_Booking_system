import { useState } from 'react';
import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { Bus, Users, Calendar, MapPin, Award, Heart, MessageSquare, Clock, ChevronRight, Shield, Phone } from 'lucide-react';

function About() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  const stats = [
    { icon: <Users />, count: "1M+", label: "Happy Customers" },
    { icon: <Bus />, count: "500+", label: "Premium Buses" },
    { icon: <MapPin />, count: "100+", label: "Destinations" },
    { icon: <Calendar />, count: "10+", label: "Years Experience" }
  ];

  const values = [
    { 
      icon: <Clock />,
      title: "Punctuality", 
      description: "We value your time and ensure all our buses depart and arrive on schedule."
    },
    { 
      icon: <Heart />,
      title: "Customer Care", 
      description: "Your comfort and satisfaction are our top priorities throughout your journey."
    },
    { 
      icon: <Award />,
      title: "Quality Service", 
      description: "We maintain the highest standards in all aspects of our service delivery."
    },
    { 
      icon: <Shield />,
      title: "Safety", 
      description: "We prioritize passenger safety with rigorous maintenance and trained drivers."
    }
  ];

  const team = [
    {
      name: "Rajesh Sharma",
      position: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Priya Patel",
      position: "Operations Director",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Vikram Mehta",
      position: "Customer Experience Head",
      image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Ananya Desai",
      position: "Fleet Manager",
      image: "https://images.unsplash.com/photo-1607346256330-dee7af15f7c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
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
              About <span className="text-red-500">Our</span> Journey
            </motion.h1>
            <motion.p 
              variants={fadeIn}
              className="text-xl mb-8 text-slate-300"
            >
              We're more than just a bus reservation platform. We're your trusted travel companion, connecting the diverse landscapes of India with comfort, safety, and reliability.
            </motion.p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="flex flex-col md:flex-row items-center gap-12"
        >
          <motion.div variants={fadeIn} className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-6">Our <span className="text-red-500">Story</span></h2>
            <p className="text-slate-600 mb-6">
              Founded with a vision to transform India's bus travel experience, we started our journey in Bengaluru with just 5 buses connecting to Chennai. Today, we've grown to become one of India's most trusted bus travel platforms.
            </p>
            <p className="text-slate-600 mb-6">
              Our mission is rooted in our core values of punctuality, comfort, and customer satisfaction. From the bustling streets of Mumbai to the serene landscapes of Kerala, we're continuously expanding our services to connect every corner of Incredible India.
            </p>
            <p className="text-slate-600">
              Today, we connect hundreds of destinations across India with a premium fleet of buses equipped with state-of-the-art amenities. Our sophisticated reservation system makes booking seamless, while our dedicated team ensures that your journey through India's diverse terrain is nothing short of excellent.
            </p>
          </motion.div>
          
          <motion.div variants={fadeIn} className="md:w-1/2">
            <div className="relative">
              <div className="bg-red-500 absolute inset-0 rounded-lg transform translate-x-4 translate-y-4"></div>
              <img src="https://media.istockphoto.com/id/1409036385/photo/mother-and-daughter-standing-inside-a-tourist-train-and-looking-at-view.jpg?s=612x612&w=0&k=20&c=4tIQ5L2CsW4hyp2hOgkmSOKplHRMYjSJIYPL-q5xE4s=" alt="Luxury bus on Indian highway" className="relative z-10 rounded-lg shadow-xl" />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                variants={scaleIn}
                className="bg-slate-800 p-6 rounded-lg"
              >
                <div className="bg-red-500 w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto text-white">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold mb-1">{stat.count}</h3>
                <p className="text-slate-300">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Values Section */}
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
            Our <span className="text-red-500">Values</span>
          </motion.h2>
          <motion.p 
            variants={fadeIn}
            className="text-slate-600 max-w-2xl mx-auto"
          >
            These core principles guide everything we do and reflect our commitment to providing you with the best travel experience across India.
          </motion.p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {values.map((value, index) => (
            <motion.div 
              key={index}
              variants={fadeIn}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                <div className="text-red-500">{value.icon}</div>
              </div>
              <h3 className="font-semibold text-xl mb-2 text-center">{value.title}</h3>
              <p className="text-slate-600 text-center">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Our Commitment Section */}
      <section className="py-20 bg-slate-100">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex flex-col md:flex-row items-center gap-12"
          >
            <motion.div variants={fadeIn} className="md:w-1/2 order-2 md:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <div className="bg-red-500 absolute inset-0 rounded-lg transform -translate-x-2 -translate-y-2"></div>
                  <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80" alt="Luxury bus interior" className="relative z-10 rounded-lg shadow-md" />
                </div>
                <div className="relative mt-8">
                  <div className="bg-red-500 absolute inset-0 rounded-lg transform -translate-x-2 -translate-y-2"></div>
                  <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80" alt="Bus seats" className="relative z-10 rounded-lg shadow-md" />
                </div>
                <div className="relative -mt-4">
                  <div className="bg-red-500 absolute inset-0 rounded-lg transform -translate-x-2 -translate-y-2"></div>
                  <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80" alt="Customer service" className="relative z-10 rounded-lg shadow-md" />
                </div>
                <div className="relative mt-4">
                  <div className="bg-red-500 absolute inset-0 rounded-lg transform -translate-x-2 -translate-y-2"></div>
                  <img src="https://media.istockphoto.com/id/1371319562/photo/blue-bus-moving-on-the-road-in-city-in-early-morning.webp?a=1&b=1&s=612x612&w=0&k=20&c=8VTAwlERcc8GdUtlnNEGkD8X-vaZNt97LuAF6cmEVpU=" alt="Bus exterior" className="relative z-10 rounded-lg shadow-md" />
                </div>
              </div>
            </motion.div>
            
            <motion.div variants={fadeIn} className="md:w-1/2 order-1 md:order-2">
              <h2 className="text-3xl font-bold mb-6">Our <span className="text-red-500">Commitment</span></h2>
              <p className="text-slate-600 mb-6">
                We're dedicated to redefining bus travel in India by providing exceptional service at every touchpoint. From the vibrant streets of Delhi to the coastal beauty of Kochi, our commitment extends beyond just getting you from point A to point B—we aim to make the journey itself memorable.
              </p>

              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-red-500 p-1 rounded-full mr-4 mt-1">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Modern Fleet</h3>
                    <p className="text-slate-600">Regularly updated buses with air conditioning and comfortable seating for India's diverse climate conditions.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-500 p-1 rounded-full mr-4 mt-1">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Experienced Drivers</h3>
                    <p className="text-slate-600">Professionally trained drivers with extensive experience navigating India's diverse terrain and traffic conditions.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-500 p-1 rounded-full mr-4 mt-1">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Customer-First Approach</h3>
                    <p className="text-slate-600">Responsive support in multiple Indian languages with policies designed with your convenience in mind.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-500 p-1 rounded-full mr-4 mt-1">
                    <ChevronRight className="text-white" size={16} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Environmental Responsibility</h3>
                    <p className="text-slate-600">Commitment to sustainable practices aligned with India's environmental goals and reducing our carbon footprint.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Meet Our Team Section */}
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
            Meet Our <span className="text-red-500">Team</span>
          </motion.h2>
          <motion.p 
            variants={fadeIn}
            className="text-slate-600 max-w-2xl mx-auto"
          >
            The passionate individuals behind our mission to transform your travel experience across India.
          </motion.p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {team.map((member, index) => (
            <motion.div 
              key={index}
              variants={fadeIn}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <img src={member.image} alt={member.name} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="font-semibold text-xl mb-1">{member.name}</h3>
                <p className="text-red-500 mb-4">{member.position}</p>
                <div className="flex justify-center space-x-4">
                  <a href="#" className="text-slate-600 hover:text-red-500 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
                  </a>
                  <a href="#" className="text-slate-600 hover:text-red-500 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                  </a>
                  <a href="#" className="text-slate-600 hover:text-red-500 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.496-1.1-1.109 0-.612.492-1.109 1.1-1.109s1.1.497 1.1 1.109c0 .613-.493 1.109-1.1 1.109zm8 6.891h-1.998v-2.861c0-1.881-2.002-1.722-2.002 0v2.861h-2v-6h2v1.093c.872-1.616 4-1.736 4 1.548v3.359z"/></svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
      </div>
  );
}

export default About;