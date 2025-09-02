import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bus, User, Lock, Mail, EyeOff, Eye, ArrowRight, MapPin, Phone, Calendar, CreditCard, LogOut, Edit, ChevronRight, Settings } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';
import Navbar from './Navbar.jsx';

const Loginpage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  // User data state
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    phone: '+91 98765 43210',
    location: 'New Delhi',
    joinedDate: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
    upcomingTrips: [],
    pastTrips: []
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Basic validation
    if (!email || !password) {
      setError('Please fill in all required fields');
      setIsLoading(false);
      return;
    }
    
    if (!isLogin && !name) {
      setError('Please enter your name');
      setIsLoading(false);
      return;
    }

    try {
      if (isLogin) {
        // Login logic
        console.log('Logging in', { email, password });
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // For demo purposes, accept any email with "demo" in it
        if (email.includes('demo')) {
          setIsAuthenticated(true);
          setUserData({
            name: name || 'Demo User',
            email,
            phone: '+91 98765 43210',
            location: 'New Delhi',
            joinedDate: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
            upcomingTrips: [],
            pastTrips: [
              {
                id: 1,
                from: 'Delhi',
                to: 'Jaipur',
                date: '15 March 2025',
                busType: 'Premium AC Sleeper',
                price: '₹999',
                status: 'Completed'
              }
            ]
          });
        } else {
          setError('Invalid credentials (use an email containing "demo" for demo purposes)');
        }
      } else {
        // Signup logic
        console.log('Signing up', { name, email, password });
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setIsAuthenticated(true);
        setUserData({
          name,
          email,
          phone: '+91 98765 43210',
          location: 'New Delhi',
          joinedDate: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
          upcomingTrips: [],
          pastTrips: []
        });
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleView = () => {
    setIsLogin(!isLogin);
    setError('');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setEmail('');
    setPassword('');
    setName('');
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Animations
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        ease: "easeOut" 
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer}
            className="space-y-8"
          >
            {/* Stats Cards */}
            <motion.div variants={fadeIn} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-slate-500 font-medium">Total Trips</h3>
                  <div className="bg-red-100 p-2 rounded-lg">
                    <Bus className="text-red-500" size={20} />
                  </div>
                </div>
                <p className="text-3xl font-bold mt-2">{userData.pastTrips.length}</p>
                <p className="text-sm text-slate-500 mt-1">Across India</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-slate-500 font-medium">Upcoming</h3>
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Calendar className="text-blue-500" size={20} />
                  </div>
                </div>
                <p className="text-3xl font-bold mt-2">{userData.upcomingTrips.length}</p>
                <p className="text-sm text-slate-500 mt-1">Scheduled journeys</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-slate-500 font-medium">Reward Points</h3>
                  <div className="bg-green-100 p-2 rounded-lg">
                    <CreditCard className="text-green-500" size={20} />
                  </div>
                </div>
                <p className="text-3xl font-bold mt-2">250</p>
                <p className="text-sm text-slate-500 mt-1">Worth ₹250 off</p>
              </div>
            </motion.div>

            {/* Upcoming Trips Section */}
            <motion.div variants={fadeIn} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Upcoming Trips</h2>
                <button className="text-red-500 font-medium text-sm">View All</button>
              </div>
              
              {userData.upcomingTrips.length > 0 ? (
                <div className="space-y-4">
                  {userData.upcomingTrips.map(trip => (
                    <div key={trip.id} className="border border-slate-100 rounded-lg p-4 flex flex-col md:flex-row items-start md:items-center justify-between">
                      <div className="flex-grow mb-4 md:mb-0">
                        <div className="flex items-center mb-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                          <p className="font-medium">{trip.from}</p>
                          <ChevronRight size={16} className="mx-2 text-slate-400" />
                          <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                          <p className="font-medium">{trip.to}</p>
                        </div>
                        <div className="text-sm text-slate-500">
                          <p className="flex items-center">
                            <Calendar size={14} className="mr-1" />
                            {trip.date}
                          </p>
                          <p>{trip.busType}</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <p className="font-bold text-lg mr-4">{trip.price}</p>
                        <button className="bg-red-500 text-white text-sm px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">
                          View Ticket
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border border-dashed border-slate-200 rounded-lg">
                  <div className="bg-slate-100 rounded-full w-16 h-16 mx-auto flex items-center justify-center mb-4">
                    <Bus className="text-slate-400" size={24} />
                  </div>
                  <h3 className="text-lg font-medium mb-2">No Upcoming Trips</h3>
                  <p className="text-slate-500 mb-6 max-w-md mx-auto">You don't have any upcoming trips scheduled. Ready to plan your next adventure?</p>
                  <button className="bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-2 rounded-lg transition-colors">
                    Book a Trip
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Navbar />
      
      {isAuthenticated ? (
        // Show profile when authenticated
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Left Sidebar - Profile */}
            <div className="md:w-1/4">
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="bg-white rounded-xl shadow-md p-6 sticky top-24"
              >
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="relative mb-4 group">
                    <div className="w-24 h-24 rounded-full overflow-hidden bg-slate-200">
                      {profileImage ? (
                        <img 
                          src={profileImage} 
                          alt="Profile" 
                          className="w-full h-full object-cover" 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                          <User size={40} />
                        </div>
                      )}
                    </div>
                    <label className="absolute bottom-0 right-0 bg-red-500 text-white p-1 rounded-full cursor-pointer group-hover:bg-red-600 transition-colors">
                      <Edit size={14} />
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handleImageChange}
                      />
                    </label>
                  </div>
                  
                  <h2 className="text-xl font-bold">{userData.name}</h2>
                  <p className="text-slate-500 text-sm">{userData.email}</p>
                  
                  <div className="flex items-center mt-2 text-sm text-slate-500">
                    <MapPin size={14} className="mr-1" />
                    <span>{userData.location}</span>
                  </div>
                  
                  <div className="flex items-center mt-1 text-sm text-slate-500">
                    <Calendar size={14} className="mr-1" />
                    <span>Joined {userData.joinedDate}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <button
                    className={`flex items-center w-full p-3 rounded-lg text-left transition-colors ${
                      activeTab === 'overview' ? 'bg-red-50 text-red-500' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                    onClick={() => setActiveTab('overview')}
                  >
                    <User size={18} className="mr-3" />
                    <span className="font-medium">Overview</span>
                  </button>
                  
                  <button
                    className={`flex items-center w-full p-3 rounded-lg text-left transition-colors ${
                      activeTab === 'myTrips' ? 'bg-red-50 text-red-500' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                    onClick={() => setActiveTab('myTrips')}
                  >
                    <Bus size={18} className="mr-3" />
                    <span className="font-medium">My Trips</span>
                  </button>
                  
                  <div className="pt-4 mt-4 border-t border-slate-100">
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full p-3 rounded-lg text-left text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      <LogOut size={18} className="mr-3" />
                      <span className="font-medium">Sign Out</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Right Content Area */}
            <div className="md:w-3/4">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="mb-8"
              >
                <h1 className="text-2xl md:text-3xl font-bold">
                  {activeTab === 'overview' && 'Welcome, ' + userData.name.split(' ')[0]}
                  {activeTab === 'myTrips' && 'Your Travel History'}
                </h1>
                <p className="text-slate-500 mt-2">
                  {activeTab === 'overview' && 'Here\'s what\'s happening with your trips'}
                  {activeTab === 'myTrips' && 'View and manage all your past and upcoming trips'}
                </p>
              </motion.div>

              {/* Tab Content */}
              {renderTabContent()}
            </div>
          </div>
        </div>
      ) : (
        // Show login/signup form when not authenticated
        <div className="flex flex-grow">
          {/* Left Side - Image */}
          <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1566376799975-ad0a084926fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
              alt="Bus journey" 
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-slate-900/60"></div>
            
            <div className="absolute inset-0 flex flex-col justify-center items-start p-16 text-white z-10">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
              >
                <motion.div variants={fadeIn} className="flex items-center mb-6">
                  <Bus size={36} className="text-red-400 mr-3" />
                  <h1 className="text-3xl font-bold">Travel Buddy</h1>
                </motion.div>
                
                <motion.h2 variants={fadeIn} className="text-4xl font-bold mb-4 leading-tight">
                  Your Journey,<br />
                  <span className="text-red-400">Our Priority</span>
                </motion.h2>
                
                <motion.p variants={fadeIn} className="text-lg text-slate-200 mb-8 max-w-md">
                  Experience the comfort and convenience of booking bus tickets across India.
                </motion.p>
                
                <motion.div variants={fadeIn} className="flex gap-3">
                  <span className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                    100+ Cities
                  </span>
                  <span className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                    500+ Routes
                  </span>
                </motion.div>
              </motion.div>
            </div>
          </div>
          
          {/* Right Side - Login Form */}
          <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border border-slate-100"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-slate-800">
                  {isLogin ? 'Welcome Back!' : 'Create Account'}
                </h2>
                <p className="text-slate-500 mt-2">
                  {isLogin ? 'Sign in to access your account' : 'Sign up to start your journey'}
                </p>
              </div>
              
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm"
                >
                  {error}
                </motion.div>
              )}
              
              <form onSubmit={handleSubmit}>
                <motion.div 
                  initial="hidden"
                  animate="visible"
                  variants={staggerContainer}
                  className="space-y-5"
                >
                  {!isLogin && (
                    <motion.div variants={fadeIn} className="relative">
                      <label className="text-sm font-medium text-slate-700 mb-1 block">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="John Doe"
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all"
                          required={!isLogin}
                        />
                      </div>
                    </motion.div>
                  )}
                  
                  <motion.div variants={fadeIn} className="relative">
                    <label className="text-sm font-medium text-slate-700 mb-1 block">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all"
                        required
                      />
                    </div>
                  </motion.div>
                  
                  <motion.div variants={fadeIn} className="relative">
                    <label className="text-sm font-medium text-slate-700 mb-1 block">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all"
                        required
                        minLength="6"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </motion.div>
                  
                  {isLogin && (
                    <motion.div variants={fadeIn} className="flex justify-end">
                      <a href="#" className="text-sm text-red-500 hover:text-red-600 font-medium">
                        Forgot Password?
                      </a>
                    </motion.div>
                  )}
                  
                  <motion.button
                    variants={fadeIn}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-lg transition-all flex items-center justify-center shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <span className="inline-block h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : (
                      <>
                        {isLogin ? 'Sign In' : 'Create Account'}
                        <ArrowRight size={18} className="ml-2" />
                      </>
                    )}
                  </motion.button>
                  
                  <motion.div variants={fadeIn} className="relative flex items-center justify-center my-6">
                    <div className="border-t border-slate-200 absolute w-full"></div>
                    <span className="bg-white px-4 text-sm text-slate-500 relative">
                      Or continue with
                    </span>
                  </motion.div>
                  
                  <motion.div variants={fadeIn} className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      className="flex justify-center items-center gap-2 py-2.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors font-medium text-slate-700"
                    >
                      <FcGoogle size={20} />
                      Google
                    </button>
                    <button
                      type="button"
                      className="flex justify-center items-center gap-2 py-2.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors font-medium text-slate-700"
                    >
                      <FaFacebook size={20} className="text-blue-600" />
                      Facebook
                    </button>
                  </motion.div>
                </motion.div>
              </form>
              
              <motion.div 
                variants={fadeIn}
                className="text-center mt-8"
              >
                <p className="text-slate-600">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}
                  <button 
                    onClick={toggleView} 
                    className="ml-1 text-red-500 hover:text-red-600 font-medium"
                  >
                    {isLogin ? 'Sign Up' : 'Sign In'}
                  </button>
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Loginpage;