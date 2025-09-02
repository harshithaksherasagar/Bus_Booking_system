import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bus, Calendar, Clock, User, ChevronRight, ArrowUpRight, Search, TicketX, MapPin, X, Users, CreditCard, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Booking() {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Set to false for logged-out simulation
  const navigate = useNavigate();
  
  // Form state
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [travelDate, setTravelDate] = useState('');
  
  // Modal state
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [passengerDetails, setPassengerDetails] = useState({});

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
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

  // Unsplash image URLs for bus cards
  const unsplashImages = [
    'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    'https://media.istockphoto.com/id/1169380895/photo/dynamic-golden-sea-beach-at-puri-odisha-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=0JfSjO6Tn0wYWxJ19NH66p1vRwAntGJhujIoHw_vByI='
  ];

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    // Simulate API call to fetch booking history
    setTimeout(() => {
      const mockBookings = [
        {
          id: 'BK12345',
          from: 'Mumbai',
          to: 'Pune',
          date: '12 May 2025',
          bus: {
            name: 'Shivneri Volvo AC',
            type: 'Volvo Multi-Axle'
          },
          departure: '10:00 PM',
          arrival: '6:00 AM (+1 day)',
          seats: ['5', '6'],
          passengers: {
            adults: 2,
            children: 0
          },
          totalFare: 1800,
          status: 'completed'
        },
        {
          id: 'BK12321',
          from: 'Delhi',
          to: 'Jaipur',
          date: '15 May 2025',
          bus: {
            name: 'Rajasthan State Express',
            type: 'Volvo B11R'
          },
          departure: '9:30 PM',
          arrival: '5:30 AM (+1 day)',
          seats: ['10'],
          passengers: {
            adults: 1,
            children: 0
          },
          totalFare: 1200,
          status: 'upcoming'
        },
        {
          id: 'BK11987',
          from: 'Bangalore',
          to: 'Hyderabad',
          date: '02 Mar 2025',
          bus: {
            name: 'SRS Travels AC Sleeper',
            type: 'Mercedes Benz'
          },
          departure: '8:00 AM',
          arrival: '12:30 PM',
          seats: ['13', '14'],
          passengers: {
            adults: 1,
            children: 1
          },
          totalFare: 1500,
          status: 'completed'
        }
      ];

      // Only show bookings if user is logged in
      setBookings(isLoggedIn ? mockBookings : []);
      setIsLoading(false);
    }, 1000);
  }, [isLoggedIn]);

  // Sample popular routes for general recommendations (updated with Indian cities)
  const popularRoutes = [
    {
      id: 1,
      from: 'Mumbai',
      to: 'Goa',
      date: '30 Apr 2025',
      price: 1500,
      discount: '15% OFF',
      image: unsplashImages[0],
      busName: 'Paulo Travels Sleeper AC',
      type: 'AC Sleeper',
      departure: '10:00 PM',
      arrival: '08:00 AM',
      duration: '10h 00m',
      seatsAvailable: 15,
      totalSeats: 30,
      amenities: ['WiFi', 'Charging Ports', 'Blankets', 'Water Bottle']
    },
    {
      id: 2,
      from: 'Delhi',
      to: 'Manali',
      date: '05 May 2025',
      price: 2200,
      discount: '10% OFF',
      image: unsplashImages[1],
      busName: 'HRTC Volvo AC',
      type: 'Volvo AC',
      departure: '07:30 PM',
      arrival: '10:30 AM',
      duration: '15h 00m',
      seatsAvailable: 8,
      totalSeats: 35,
      amenities: ['WiFi', 'Charging Ports', 'Blankets', 'Toilet', 'Snacks']
    },
    {
      id: 3,
      from: 'Bangalore',
      to: 'Chennai',
      date: '12 May 2025',
      price: 900,
      discount: '20% OFF',
      image: unsplashImages[2],
      busName: 'SRS Travels AC Semi-Sleeper',
      type: 'AC Semi-Sleeper',
      departure: '11:00 PM',
      arrival: '05:30 AM',
      duration: '6h 30m',
      seatsAvailable: 22,
      totalSeats: 40,
      amenities: ['WiFi', 'Charging Ports', 'Water Bottle']
    },
    {
      id: 4,
      from: 'Kolkata',
      to: 'Puri',
      date: '15 May 2025',
      price: 1200,
      discount: '15% OFF',
      image: unsplashImages[3],
      busName: 'Odisha State Transport AC',
      type: 'AC Seater',
      departure: '08:00 AM',
      arrival: '02:30 PM',
      duration: '6h 30m',
      seatsAvailable: 18,
      totalSeats: 42,
      amenities: ['Charging Ports', 'Water Bottle']
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'upcoming':
        return 'bg-blue-100 text-blue-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const handleBookTicket = () => {
    navigate('/buses');
  };
  
  const handleSearch = () => {
    // Validate if all fields are filled
    if (fromCity && toCity && travelDate) {
      // Navigate to buses page with query parameters
      navigate(`/buses?from=${fromCity}&to=${toCity}&date=${travelDate}`);
    } else {
      // Show validation message (in a real app, you might want to use a toast or validation state)
      alert('Please fill all the details before searching');
    }
  };

  const handleSeatSelect = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(id => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleBookNow = () => {
    // Handle booking logic here
    console.log("Booking seats:", selectedSeats);
    console.log("Passenger details:", passengerDetails);
    // Close modal after booking
    setSelectedRoute(null);
    setSelectedSeats([]);
    setPassengerDetails({});
  };

  const handleRouteSelect = (route) => {
    setSelectedRoute(route);
    setSelectedSeats([]);
    setPassengerDetails({});
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section - Matching the home page style */}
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
              Manage Your <span className="text-red-500">Bookings</span>
            </motion.h1>
            <motion.p 
              variants={fadeIn}
              className="text-xl mb-8 text-slate-300"
            >
              View, modify or cancel your upcoming trips. Start planning your next journey with our seamless booking experience.
            </motion.p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </section>
      {/* Main Content */}
      <div className="container my-12 mx-auto px-4 py-8">

        {isLoading ? (
          // Loading state
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
          </div>
        ) : isLoggedIn && bookings.length > 0 ? (
          // Logged in with booking history
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Bookings List */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="lg:w-2/3"
            >
              <h2 className="text-xl font-semibold text-slate-800 mb-6">Your Booking History</h2>
              
              <div className="space-y-6">
                {bookings.map((booking) => (
                  <motion.div 
                    key={booking.id}
                    variants={fadeIn}
                    className="bg-white rounded-xl shadow-sm overflow-hidden"
                  >
                    <div className="p-6 border-b border-slate-200">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center mb-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </span>
                            <span className="ml-3 text-slate-500 text-sm">Booking ID: {booking.id}</span>
                          </div>
                          <h3 className="text-lg font-semibold text-slate-800">{booking.from} to {booking.to}</h3>
                          <p className="text-slate-600 text-sm">{booking.bus.name} • {booking.bus.type}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-red-500">₹{booking.totalFare}</p>
                          <p className="text-slate-500 text-sm">{booking.seats.length} Seat(s)</p>
                        </div>
                      </div>

                      <div className="mt-6 grid grid-cols-3 gap-4">
                        <div className="flex items-center bg-slate-50 p-3 rounded-lg">
                          <Calendar className="text-red-500 mr-3" size={20} />
                          <div>
                            <p className="text-xs text-slate-500">Travel Date</p>
                            <p className="font-medium text-sm">{booking.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center bg-slate-50 p-3 rounded-lg">
                          <Clock className="text-red-500 mr-3" size={20} />
                          <div>
                            <p className="text-xs text-slate-500">Departure</p>
                            <p className="font-medium text-sm">{booking.departure}</p>
                          </div>
                        </div>
                        <div className="flex items-center bg-slate-50 p-3 rounded-lg">
                          <User className="text-red-500 mr-3" size={20} />
                          <div>
                            <p className="text-xs text-slate-500">Passengers</p>
                            <p className="font-medium text-sm">{booking.passengers.adults + booking.passengers.children} Person(s)</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-slate-50 flex justify-between items-center">
                      <div className="flex items-center">
                        <Bus className="text-slate-600 mr-2" size={18} />
                        <span className="text-sm text-slate-600">Seats: {booking.seats.join(', ')}</span>
                      </div>
                      <button className="text-red-500 font-medium text-sm flex items-center hover:text-red-600 transition-colors">
                        View Details
                        <ChevronRight className="ml-1" size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions and Recommendations */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="lg:w-1/3"
            >
              {/* Quick Search */}
              <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Quick Search</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-slate-600 block mb-1">From</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-red-500"
                        placeholder="Enter departure city"
                        value={fromCity}
                        onChange={(e) => setFromCity(e.target.value)}
                      />
                      <MapPin className="absolute right-3 top-3 text-slate-400" size={18} />
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-slate-600 block mb-1">To</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-red-500"
                        placeholder="Enter destination city"
                        value={toCity}
                        onChange={(e) => setToCity(e.target.value)}
                      />
                      <MapPin className="absolute right-3 top-3 text-slate-400" size={18} />
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-slate-600 block mb-1">Date</label>
                    <div className="relative">
                      <input 
                        type="date" 
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-red-500"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <button 
                    onClick={handleSearch}
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center"
                  >
                    <Search className="mr-2" size={18} />
                    Search Buses
                  </button>
                </div>
              </div>
              
              {/* Recommendations */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Recommended for You</h3>
                <div className="space-y-4">
                  {popularRoutes.slice(0, 3).map((rec) => (
                    <motion.div 
                      key={rec.id}
                      variants={fadeIn}
                      className="border border-slate-200 rounded-lg overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => handleRouteSelect(rec)}
                    >
                      <div className="relative">
                        <img 
                          src={rec.image} 
                          alt={`${rec.from} to ${rec.to}`} 
                          className="w-full h-32 object-cover"
                        />
                        {rec.discount && (
                          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-medium px-2 py-1 rounded">
                            {rec.discount}
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <h4 className="font-medium text-slate-800">{rec.from} to {rec.to}</h4>
                        <p className="text-slate-600 text-sm">{rec.date} • {rec.busName}</p>
                        <div className="flex justify-between items-center mt-3">
                          <span className="font-bold text-red-500">₹{rec.price}</span>
                          <button className="text-sm text-red-500 font-medium flex items-center hover:text-red-600 transition-colors">
                            Book Now
                            <ArrowUpRight className="ml-1" size={16} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          // Not logged in or no booking history - Restructured to align heights and show Popular Routes in line with Booking History
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-2/3 flex flex-col">
              {/* Empty booking history state */}
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="bg-white rounded-xl shadow-sm p-8 text-center mb-8 flex-grow"
              >
                <div className="flex justify-center">
                  <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                    <TicketX className="text-slate-400" size={48} />
                  </div>
                </div>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">No Booking History Found</h2>
                <p className="text-slate-600 mb-6 max-w-md mx-auto">
                  {isLoggedIn 
                    ? "You haven't made any bus reservations yet. Start your journey by booking your first trip!"
                    : "Please log in to view your booking history or make a new reservation."}
                </p>
                <button 
                  onClick={handleBookTicket}
                  className="bg-red-500 hover:bg-red-600 text-white py-3 px-8 rounded-lg font-medium transition-colors inline-flex items-center"
                >
                  <Bus className="mr-2" size={20} />
                  Book A Ticket
                </button>
              </motion.div>
              
              {/* Popular Routes Section - Without horizontal scrollbar */}
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="bg-white rounded-xl shadow-sm p-6 flex-grow"
              >
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Popular Routes</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {popularRoutes.map((route) => (
                    <motion.div 
                      key={route.id}
                      variants={fadeIn}
                      className="border border-slate-200 rounded-lg overflow-hidden flex h-full cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => handleRouteSelect(route)}
                    >
                      <div className="relative w-1/3">
                        <img 
                          src={route.image} 
                          alt={`${route.from} to ${route.to}`} 
                          className="w-full h-full object-cover"
                        />
                        {route.discount && (
                          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-medium px-2 py-1 rounded">
                            {route.discount}
                          </div>
                        )}
                      </div>
                      <div className="p-3 flex flex-col justify-between w-2/3">
                        <div>
                          <h4 className="font-medium text-slate-800 text-sm">{route.from} to {route.to}</h4>
                          <p className="text-slate-600 text-xs">{route.date}</p>
                          <p className="text-slate-500 text-xs mt-1">{route.busName}</p>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="font-bold text-red-500 text-sm">₹{route.price}</span>
                          <button className="text-xs text-red-500 font-medium flex items-center hover:text-red-600 transition-colors">
                            Book Now
                            <ArrowUpRight className="ml-1" size={14} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
            
            {/* Quick Search - Same height as No Booking History */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="lg:w-1/3 flex flex-col"
            >
              {/* Quick Search */}
              <div className="bg-white rounded-xl shadow-sm p-6 flex-grow">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Quick Search</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-slate-600 block mb-1">From</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-red-500"
                        placeholder="Enter departure city"
                        value={fromCity}
                        onChange={(e) => setFromCity(e.target.value)}
                      />
                      <MapPin className="absolute right-3 top-3 text-slate-400" size={18} />
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-slate-600 block mb-1">To</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-red-500"
                        placeholder="Enter destination city"
                        value={toCity}
                        onChange={(e) => setToCity(e.target.value)}
                      />
                      <MapPin className="absolute right-3 top-3 text-slate-400" size={18} />
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-slate-600 block mb-1">Date</label>
                    <div className="relative">
                      <input 
                        type="date" 
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-red-500"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <button 
                    onClick={handleSearch}
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center"
                  >
                    <Search className="mr-2" size={18} />
                    Search Buses
                  </button>
                </div>
                
                {/* Enhanced additional content */}
                <div className="mt-6 space-y-4">
                  {/* Travel Tips Card */}
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <h4 className="text-sm font-medium text-slate-700 mb-2 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Travel Tips
                    </h4>
                    <p className="text-xs text-slate-600">Book your tickets 3-5 days in advance for better seat selection and lower fares during peak seasons.</p>
                  </div>
                  
                  {/* Featured Amenities */}
                  <div className="p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg">
                    <h4 className="text-sm font-medium text-slate-700 mb-3 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                      Featured Amenities
                    </h4>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex flex-col items-center p-2 bg-white rounded-md shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <span className="text-xs mt-1 text-slate-600">TV</span>
                      </div>
                      <div className="flex flex-col items-center p-2 bg-white rounded-md shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <span className="text-xs mt-1 text-slate-600">Safety</span>
                      </div>
                      <div className="flex flex-col items-center p-2 bg-white rounded-md shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <span className="text-xs mt-1 text-slate-600">USB</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Special Offers */}
                  <div className="relative overflow-hidden rounded-lg h-28">
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 flex items-center p-4">
                      <div className="mr-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                        </svg>
                      </div>
                      <div className="text-white">
                        <h4 className="font-bold text-sm">FIRST-TIME USER?</h4>
                        <p className="text-xs mb-2">Get 10% OFF on your first booking</p>
                        <a href="#" className="inline-flex items-center text-xs bg-white text-red-500 px-2 py-1 rounded font-medium">
                          Use Code: FIRST10
                          <ArrowRight className="ml-1" size={12} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>

      {/* Route Selection Modal */}
      <AnimatePresence>
        {selectedRoute && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900 bg-opacity-50 flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-white rounded-xl shadow-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex justify-between items-center">
                <h3 className="text-lg font-semibold text-slate-800">Book Your Journey</h3>
                <button 
                  onClick={() => setSelectedRoute(null)}
                  className="p-1 rounded-full hover:bg-slate-100"
                >
                  <X size={20} className="text-slate-500" />
                </button>
              </div>

              <div className="p-6">
                {/* Route Summary */}
                <div className="bg-slate-50 p-4 rounded-lg mb-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-semibold text-slate-800">{selectedRoute.from} to {selectedRoute.to}</h4>
                      <p className="text-slate-600 text-sm">{selectedRoute.date}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-red-500 text-lg">₹{selectedRoute.price}</span>
                      {selectedRoute.discount && (
                        <span className="ml-2 bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">
                          {selectedRoute.discount}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-white p-3 rounded border border-slate-200">
                      <p className="text-xs text-slate-500">Bus Type</p>
                      <p className="font-medium text-sm">{selectedRoute.busName}</p>
                    </div>
                    <div className="bg-white p-3 rounded border border-slate-200">
                      <p className="text-xs text-slate-500">Departure</p>
                      <p className="font-medium text-sm">{selectedRoute.departure}</p>
                    </div>
                    <div className="bg-white p-3 rounded border border-slate-200">
                      <p className="text-xs text-slate-500">Arrival</p>
                      <p className="font-medium text-sm">{selectedRoute.arrival}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selectedRoute.amenities.map((amenity, index) => (
                      <span key={index} className="bg-white text-xs px-3 py-1 rounded-full border border-slate-200">
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Seat Selection */}
                <h4 className="font-medium text-slate-800 mb-3 flex items-center">
                  <Bus className="mr-2" size={18} />
                  Select Your Seats
                </h4>

                <div className="mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-slate-200 rounded mr-2"></div>
                        <span className="text-xs text-slate-600">Available</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
                        <span className="text-xs text-slate-600">Selected</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-slate-400 rounded mr-2"></div>
                        <span className="text-xs text-slate-600">Booked</span>
                      </div>
                    </div>
                    <span className="text-xs text-slate-500">
                      {selectedSeats.length} seat(s) selected
                    </span>
                  </div>

                  {/* Seat Layout */}
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <div className="mb-4 p-2 bg-slate-200 w-full rounded text-center text-xs text-slate-600">
                      Driver
                    </div>
                    
                    <div className="grid grid-cols-5 gap-2">
                      {Array.from({ length: 30 }).map((_, index) => {
                        const seatId = `${index + 1}`;
                        const isBooked = index % 7 === 0 || index % 11 === 0; // Simulate some booked seats
                        const isSelected = selectedSeats.includes(seatId);
                        
                        return (
                          <button
                            key={seatId}
                            disabled={isBooked}
                            onClick={() => !isBooked && handleSeatSelect(seatId)}
                            className={`p-2 rounded text-center text-xs ${
                              isBooked 
                                ? 'bg-slate-400 text-white cursor-not-allowed' 
                                : isSelected
                                  ? 'bg-red-500 text-white' 
                                  : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
                            }`}
                          >
                            {seatId}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {selectedSeats.length > 0 && (
                  <>
                    {/* Passenger Details */}
                    <h4 className="font-medium text-slate-800 mb-3 flex items-center">
                      <Users className="mr-2" size={18} />
                      Passenger Details
                    </h4>
                    <div className="mb-6 space-y-4">
                      {selectedSeats.map((seat) => (
                        <div key={seat} className="bg-slate-50 p-4 rounded-lg">
                          <h5 className="text-sm font-medium text-slate-700 mb-3">Passenger (Seat {seat})</h5>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-xs text-slate-600 block mb-1">Full Name</label>
                              <input 
                                type="text" 
                                className="w-full px-3 py-2 rounded border border-slate-300 focus:outline-none focus:border-red-500 text-sm"
                                placeholder="Enter passenger name"
                                onChange={(e) => setPassengerDetails({
                                  ...passengerDetails,
                                  [seat]: { ...passengerDetails[seat], name: e.target.value }
                                })}
                              />
                            </div>
                            <div>
                              <label className="text-xs text-slate-600 block mb-1">Age</label>
                              <input 
                                type="number" 
                                className="w-full px-3 py-2 rounded border border-slate-300 focus:outline-none focus:border-red-500 text-sm"
                                placeholder="Enter age"
                                onChange={(e) => setPassengerDetails({
                                  ...passengerDetails,
                                  [seat]: { ...passengerDetails[seat], age: e.target.value }
                                })}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Payment Summary */}
                    <h4 className="font-medium text-slate-800 mb-3 flex items-center">
                      <CreditCard className="mr-2" size={18} />
                      Payment Summary
                    </h4>
                    <div className="bg-slate-50 p-4 rounded-lg mb-6">
                      <div className="space-y-2 mb-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Base Fare ({selectedSeats.length} x ₹{selectedRoute.price})</span>
                          <span className="font-medium">₹{selectedRoute.price * selectedSeats.length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Service Tax</span>
                          <span className="font-medium">₹{Math.round(selectedRoute.price * selectedSeats.length * 0.05)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Booking Fee</span>
                          <span className="font-medium">₹{20 * selectedSeats.length}</span>
                        </div>
                      </div>
                      <div className="border-t border-slate-300 pt-3 flex justify-between">
                        <span className="font-semibold">Total Amount</span>
                        <span className="font-bold text-red-500">
                          ₹{(selectedRoute.price * selectedSeats.length) + 
                            Math.round(selectedRoute.price * selectedSeats.length * 0.05) + 
                            (20 * selectedSeats.length)}
                        </span>
                      </div>
                    </div>
                  </>
                )}

                {/* Action Buttons */}
                <div className="flex justify-end space-x-3">
                  <button 
                    onClick={() => setSelectedRoute(null)}
                    className="px-6 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleBookNow}
                    disabled={selectedSeats.length === 0}
                    className={`px-6 py-2 rounded-lg font-medium flex items-center ${
                      selectedSeats.length === 0
                        ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                        : 'bg-red-500 hover:bg-red-600 text-white transition-colors'
                    }`}
                  >
                    <CreditCard className="mr-2" size={18} />
                    Proceed to Payment
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Booking;