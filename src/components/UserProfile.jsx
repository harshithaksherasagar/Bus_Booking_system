import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bus, User, Mail, MapPin, Phone, Calendar, CreditCard, LogOut, Edit, ChevronRight, Settings, AlertCircle } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from './Navbar.jsx';

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [profileImage, setProfileImage] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  
  // Initialize userData with data from location state if available
  const [userData, setUserData] = useState(() => {
    // Check for data passed from login/signup
    if (location.state) {
      const newData = {
        name: location.state.name,
        email: location.state.email,
        phone: '+91 98765 43210',
        location: 'New Delhi',
        joinedDate: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
        upcomingTrips: [],
        pastTrips: location.state.isNewUser ? [] : [
          {
            id: 1,
            from: 'Delhi',
            to: 'Jaipur',
            date: '15 March 2025',
            busType: 'Premium AC Sleeper',
            price: '₹999',
            status: 'Completed'
          },
          {
            id: 2,
            from: 'Jaipur',
            to: 'Delhi',
            date: '18 March 2025',
            busType: 'Deluxe AC',
            price: '₹899',
            status: 'Completed'
          }
        ]
      };
      localStorage.setItem('userData', JSON.stringify(newData));
      return newData;
    }
    
    // Try to get data from localStorage
    const savedData = localStorage.getItem('userData');
    if (savedData) {
      return JSON.parse(savedData);
    }
    
    // Default data
    return {
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+91 98765 43210',
      location: 'New Delhi',
      joinedDate: 'April 2025',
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
        },
        {
          id: 2,
          from: 'Jaipur',
          to: 'Delhi',
          date: '18 March 2025',
          busType: 'Deluxe AC',
          price: '₹899',
          status: 'Completed'
        }
      ]
    };
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Save to localStorage whenever userData changes
  useEffect(() => {
    localStorage.setItem('userData', JSON.stringify(userData));
  }, [userData]);

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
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

  const handleLogout = () => {
    localStorage.removeItem('userData');
    navigate('/login');
  };

  // Render tab content (keep your existing renderTabContent function)
  const renderTabContent = () => {
    // ... (keep your existing renderTabContent implementation)
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* <Navbar /> */}
      
      <div className="container my-12 mx-auto px-4 py-8">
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
                
                <button
                  className={`flex items-center w-full p-3 rounded-lg text-left transition-colors ${
                    activeTab === 'payments' ? 'bg-red-50 text-red-500' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                  onClick={() => setActiveTab('payments')}
                >
                  <CreditCard size={18} className="mr-3" />
                  <span className="font-medium">Payments</span>
                </button>
                
                <button
                  className={`flex items-center w-full p-3 rounded-lg text-left transition-colors ${
                    activeTab === 'settings' ? 'bg-red-50 text-red-500' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                  onClick={() => setActiveTab('settings')}
                >
                  <Settings size={18} className="mr-3" />
                  <span className="font-medium">Settings</span>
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
                {activeTab === 'payments' && 'Payment Methods'}
                {activeTab === 'settings' && 'Account Settings'}
              </h1>
              <p className="text-slate-500 mt-2">
                {activeTab === 'overview' && 'Here\'s what\'s happening with your trips'}
                {activeTab === 'myTrips' && 'View and manage all your past and upcoming trips'}
                {activeTab === 'payments' && 'Manage your payment methods and view transaction history'}
                {activeTab === 'settings' && 'Update your account details and preferences'}
              </p>
            </motion.div>

            {/* Tab Content */}
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;