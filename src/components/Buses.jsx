import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bus, Clock, MapPin, Users, Calendar, ArrowRight, X, User, CreditCard, Search } from 'lucide-react';

const Buses = () => {
  const [selectedBus, setSelectedBus] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [passengerDetails, setPassengerDetails] = useState({});
  const [buses, setBuses] = useState([]);
  const [filteredBuses, setFilteredBuses] = useState([]);
  
  // Search form state
  const [searchParams, setSearchParams] = useState({
    from: "",
    to: "",
    date: ""
  });
  
  const today = new Date().toISOString().split('T')[0];

  // Search has been performed
  const [hasSearched, setHasSearched] = useState(false);


const HERO_IMAGE = "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1600&auto=format&fit=crop";
const BUS_IMAGES = [
  "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=800&auto=format&fit=crop",
  "https://media.istockphoto.com/id/510185007/photo/public-bus-in-a-city.jpg?s=612x612&w=0&k=20&c=gcuO49ZO1hBB9aEPWyhMPfBU_sGB1FZDw7BPUQkwRmo=",
  "https://media.istockphoto.com/id/945297486/photo/white-tourist-buses-in-a-row.jpg?s=612x612&w=0&k=20&c=QaDhgzbhx0UMUrCBmpZT7jkUpyxbGT99eekmwszlEZo=",
  "https://media.istockphoto.com/id/2203598520/photo/comfortable-tourist-bus-international-passenger-transportation-white-passenger-bus-side-view.jpg?s=612x612&w=0&k=20&c=SMxCYSfzLhCHniSGMwrgPubbMiiRupEsnNEBre_3nXQ=",
  "https://media.istockphoto.com/id/1185036101/photo/modern-black-realistic-bus-isolated-on-gray-background-3d-rendering-front-view.jpg?s=612x612&w=0&k=20&c=Pic1cRNQaiP5IVq3qHYQaZuEuzZb1DTsiiQLjxRBB58=",
  "https://media.istockphoto.com/id/2208462604/photo/public-transportation-in-modern-city-bus-parked-at-bus-stop-with-skyline-in-the-background.jpg?s=612x612&w=0&k=20&c=tr_pcTz8-x4TufrfcfUe7YgX-lnujK17NSRZhknfdMk=",
  "https://media.istockphoto.com/id/1202561239/photo/passenger-tourist-bus-rides-on-an-asphalt-road-against-background-of-mountains-and-palm-trees.jpg?s=612x612&w=0&k=20&c=fvIuRQLmES5RFZ96MF1S_K38AtsL9WU-JjAD4RcOLgI="
];

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize bus data with some random booked seats
    const initialBuses = [
      {
        id: 1,
        name: "Premium Deluxe",
        type: "AC Sleeper",
        from: "Delhi",
        to: "Jaipur",
        departure: "08:00 AM",
        arrival: "02:30 PM",
        date: "2025-05-01",
        duration: "6h 30m",
        seatsAvailable: 28,
        totalSeats: 36,
        amenities: ["WiFi", "Charging Ports", "Blankets", "Water Bottle"],
        fare: 1250,
        image: BUS_IMAGES[0],
        seats: Array.from({ length: 36 }, (_, i) => ({
          id: i + 1,
          booked: Math.random() < 0.3, // 30% chance of being booked
          gender: Math.random() < 0.3 ? (Math.random() < 0.5 ? "male" : "female") : null
        }))
      },
      {
        id: 2,
        name: "City Express",
        type: "AC Semi-Sleeper",
        from: "Mumbai",
        to: "Pune",
        departure: "10:30 AM",
        arrival: "04:45 PM",
        date: "2025-04-30",
        duration: "6h 15m",
        seatsAvailable: 15,
        totalSeats: 40,
        amenities: ["WiFi", "Charging Ports"],
        fare: 950,
        image: BUS_IMAGES[1],
        seats: Array.from({ length: 40 }, (_, i) => ({
          id: i + 1,
          booked: Math.random() < 0.3,
          gender: Math.random() < 0.3 ? (Math.random() < 0.5 ? "male" : "female") : null
        }))
      },
      {
        id: 3,
        name: "Economy Traveler",
        type: "Non-AC Seater",
        from: "Bangalore",
        to: "Mysore",
        departure: "07:15 AM",
        arrival: "10:45 AM",
        date: "2025-04-29",
        duration: "3h 30m",
        seatsAvailable: 22,
        totalSeats: 45,
        amenities: ["Charging Ports"],
        fare: 450,
        image: BUS_IMAGES[2],
        seats: Array.from({ length: 45 }, (_, i) => ({
          id: i + 1,
          booked: Math.random() < 0.3,
          gender: Math.random() < 0.3 ? (Math.random() < 0.5 ? "male" : "female") : null
        }))
      },
      {
        id: 4,
        name: "Luxury Liner",
        type: "AC Sleeper (2+1)",
        from: "Chennai",
        to: "Hyderabad",
        departure: "09:00 PM",
        arrival: "07:30 AM",
        date: "2025-04-27",
        duration: "10h 30m",
        seatsAvailable: 8,
        totalSeats: 24,
        amenities: ["WiFi", "Charging Ports", "Blankets", "Pillow", "Meal"],
        fare: 1800,
        image: BUS_IMAGES[3],
        seats: Array.from({ length: 24 }, (_, i) => ({
          id: i + 1,
          booked: Math.random() < 0.3,
          gender: Math.random() < 0.3 ? (Math.random() < 0.5 ? "male" : "female") : null
        }))
      },
      {
        id: 5,
        name: "Royal Coach",
        type: "AC Sleeper Premium",
        from: "Delhi",
        to: "Chandigarh",
        departure: "07:00 AM",
        arrival: "11:30 AM",
        date: "2025-04-26",
        duration: "4h 30m",
        seatsAvailable: 18,
        totalSeats: 30,
        amenities: ["WiFi", "USB Charging", "Blankets", "Pillow", "Refreshments"],
        fare: 1150,
        image: BUS_IMAGES[4],
        seats: Array.from({ length: 30 }, (_, i) => ({
          id: i + 1,
          booked: Math.random() < 0.3,
          gender: Math.random() < 0.3 ? (Math.random() < 0.5 ? "male" : "female") : null
        }))
      },
      {
        id: 6,
        name: "Metro Voyager",
        type: "Non-AC Sleeper",
        from: "Mumbai",
        to: "Goa",
        departure: "08:30 PM",
        arrival: "08:00 AM",
        date: "2025-05-10",
        duration: "11h 30m",
        seatsAvailable: 25,
        totalSeats: 42,
        amenities: ["Charging Ports", "Water Bottle"],
        fare: 850,
        image: BUS_IMAGES[5],
        seats: Array.from({ length: 42 }, (_, i) => ({
          id: i + 1,
          booked: Math.random() < 0.3,
          gender: Math.random() < 0.3 ? (Math.random() < 0.5 ? "male" : "female") : null
        }))
      },
      {
        id: 7,
        name: "Mountain Express",
        type: "AC Volvo",
        from: "Delhi",
        to: "Shimla",
        departure: "06:00 AM",
        arrival: "04:00 PM",
        date: "2025-05-15",
        duration: "10h 00m",
        seatsAvailable: 32,
        totalSeats: 45,
        amenities: ["WiFi", "Charging Ports", "Snacks", "Entertainment"],
        fare: 1500,
        image: BUS_IMAGES[6],
        seats: Array.from({ length: 45 }, (_, i) => ({
          id: i + 1,
          booked: Math.random() < 0.3,
          gender: Math.random() < 0.3 ? (Math.random() < 0.5 ? "male" : "female") : null
        }))
      }
    ];

    // Calculate available seats for each bus
    const busesWithAvailability = initialBuses.map(bus => ({
      ...bus,
      seatsAvailable: bus.seats.filter(seat => !seat.booked).length
    }));

    setBuses(busesWithAvailability);
    setFilteredBuses(busesWithAvailability);
  }, []);

  const handleSearchChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setSearchParams({
      ...searchParams,
      [name]: value
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchParams.from || !searchParams.to || !searchParams.date) {
      alert("Please fill all search fields");
      return;
    }
    
    // Filter buses based on search criteria
    const filtered = buses.filter(bus => {
      const fromMatch = bus.from.toLowerCase() === searchParams.from.toLowerCase();
      const toMatch = bus.to.toLowerCase() === searchParams.to.toLowerCase();
      const dateMatch = bus.date === searchParams.date;
      
      return fromMatch && toMatch && dateMatch;
    });
    
    setFilteredBuses(filtered);
    setHasSearched(true);
    
    // Scroll to results
    document.getElementById('search-results').scrollIntoView({ behavior: 'smooth' });
  };

  // Add this function to reset search filters
const resetSearch = () => {
  setSearchParams({
    from: "",
    to: "",
    date: ""
  });
  setHasSearched(false);
  setFilteredBuses(buses);
};

  const handleSeatSelect = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(id => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleBookNow = () => {
    // Update the bus data to mark selected seats as booked
    const updatedBuses = buses.map(bus => {
      if (bus.id === selectedBus.id) {
        const updatedSeats = bus.seats.map(seat => {
          if (selectedSeats.includes(seat.id)) {
            return { ...seat, booked: true };
          }
          return seat;
        });
        
        return {
          ...bus,
          seats: updatedSeats,
          seatsAvailable: updatedSeats.filter(seat => !seat.booked).length
        };
      }
      return bus;
    });

    setBuses(updatedBuses);
    
    // Also update filtered buses
    const updatedFilteredBuses = filteredBuses.map(bus => {
      if (bus.id === selectedBus.id) {
        const updatedSeats = bus.seats.map(seat => {
          if (selectedSeats.includes(seat.id)) {
            return { ...seat, booked: true };
          }
          return seat;
        });
        
        return {
          ...bus,
          seats: updatedSeats,
          seatsAvailable: updatedSeats.filter(seat => !seat.booked).length
        };
      }
      return bus;
    });
    
    setFilteredBuses(updatedFilteredBuses);
    setSelectedBus(updatedBuses.find(bus => bus.id === selectedBus.id));
    
    // In a real app, you would send this data to your backend
    console.log("Booking confirmed for seats:", selectedSeats);
    console.log("Passenger details:", passengerDetails);
    
    // Reset selection
    setSelectedSeats([]);
    setPassengerDetails({});
    
    // Close modal after booking
    setTimeout(() => setSelectedBus(null), 1000);
  };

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
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section with Search */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: "url('/api/placeholder/1600/600')"
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-slate-800 opacity-70"></div>
        <div className="container mx-auto px-4 py-16 relative z-10 h-full flex flex-col justify-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1 
              variants={fadeIn}
              className="text-4xl my-8 md:text-5xl font-bold mb-4"
            >
              Find Your <span className="text-red-500">Perfect</span> Bus
            </motion.h1>
            <motion.p 
              variants={fadeIn}
              className="text-xl mb-8 text-slate-300 max-w-2xl"
            >
              Browse through our selection of premium buses across India and book your seats with ease.
            </motion.p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </section>

      {/* Search Section - Moved below hero for better visibility */}
      <section className="container mx-auto px-4 -mt-16 relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-lg shadow-xl"
        >
          <h2 className="text-slate-800 font-semibold mb-4 text-lg">Search Buses</h2>
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center bg-slate-100 p-3 rounded-md">
              <MapPin className="text-red-500 mr-2" size={20} />
              <select 
  name="from"
  value={searchParams.from}
  onChange={handleSearchChange}
  className="bg-transparent outline-none text-slate-800 w-full"
  required
>
  <option value="">Select departure city</option>
  <option value="Delhi">Delhi</option>
  <option value="Mumbai">Mumbai</option>
  <option value="Bangalore">Bangalore</option>
  <option value="Chennai">Chennai</option>
  <option value="Kolkata">Kolkata</option>
</select>
            </div>
            <div className="flex items-center bg-slate-100 p-3 rounded-md">
              <MapPin className="text-red-500 mr-2" size={20} />
              <select 
  name="to"
  value={searchParams.to}
  onChange={handleSearchChange}
  className="bg-transparent outline-none text-slate-800 w-full"
  required
>
  <option value="">Select destination city</option>
  <option value="Jaipur">Jaipur</option>
  <option value="Pune">Pune</option>
  <option value="Mysore">Mysore</option>
  <option value="Hyderabad">Hyderabad</option>
  <option value="Chandigarh">Chandigarh</option>
  <option value="Shimla">Shimla</option>
  <option value="Goa">Goa</option>
</select>
            </div>
            <div className="flex items-center bg-slate-100 p-3 rounded-md">
              <Calendar className="text-red-500 mr-2" size={20} />
              <input 
  type="date" 
  name="date"
  value={searchParams.date}
  onChange={handleSearchChange}
  min={new Date().toISOString().split('T')[0]}
  className="bg-transparent outline-none text-slate-800 w-full" 
  required
  placeholder="Select travel date"
/>
            </div>
            <div className="flex gap-2">
    <button 
      type="submit"
      className="bg-red-500 hover:bg-red-600 transition-colors text-white font-medium py-3 px-6 rounded-md flex items-center justify-center flex-1"
    >
      <Search size={18} className="mr-2" />
      Search Buses
    </button>
    
    <button 
      type="button"
      onClick={resetSearch}
      className="bg-slate-200 hover:bg-slate-300 transition-colors text-slate-700 font-medium py-3 px-4 rounded-md flex items-center justify-center"
    >
      <X size={18} className="mr-2" />
      Reset
    </button>
  </div>
          </form>
        </motion.div>
      </section>

      {/* Bus Listings Section */}
      <section id="search-results" className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold mb-2 text-slate-800">
            {hasSearched 
              ? `${filteredBuses.length} Buses Found: ${searchParams.from} to ${searchParams.to}`
              : "Available Buses"}
          </h2>
          <p className="text-slate-600">
            {hasSearched 
              ? `Showing results for ${searchParams.date}`
              : "Select from our premium fleet for your journey across India"}
          </p>
        </motion.div>

        {/* Bus Listings */}
        <div className="space-y-6">
          {filteredBuses.length > 0 ? (
            filteredBuses.map((bus) => (
              <motion.div
                key={bus.id}
                whileHover={{ scale: 1.01 }}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/4 h-40 md:h-auto relative">
                    <img 
                      src={bus.image} 
                      alt={`${bus.name} bus`} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50"></div>
                  </div>
                  <div className="p-6 md:w-3/4">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                      <div className="mb-4 md:mb-0">
                        <div className="flex items-center mb-2">
                          <Bus className="text-red-500 mr-2" size={24} />
                          <h3 className="text-xl font-bold text-slate-800">{bus.name}</h3>
                          <span className="ml-2 bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">
                            {bus.type}
                          </span>
                        </div>
                        <div className="flex items-center text-slate-600 mb-1">
                          <MapPin size={16} className="mr-1" />
                          <span>{bus.from} <ArrowRight size={14} className="inline mx-1" /> {bus.to}</span>
                        </div>
                        <div className="flex items-center text-slate-600">
                          <Clock size={16} className="mr-1" />
                          <span>{bus.departure} - {bus.arrival} ({bus.duration})</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-red-500">₹{bus.fare}</div>
                          <div className="text-sm text-slate-500">per seat</div>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center text-slate-600">
                            <Users size={16} className="mr-1" />
                            <span>{bus.seatsAvailable}/{bus.totalSeats} seats</span>
                          </div>
                        </div>
                        <button
                          onClick={() => setSelectedBus(bus)}
                          className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-6 rounded-md transition-colors"
                        >
                          View Seats
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <div className="flex flex-wrap gap-2">
                        {bus.amenities.map((amenity, index) => (
                          <span key={index} className="bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-full">
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="text-red-500 mb-4">
                <Bus size={48} className="mx-auto" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">No buses found</h3>
              <p className="text-slate-600">Try different search criteria or dates</p>
            </div>
          )}
        </div>
      </section>

      {/* Bus Details Modal */}
      <AnimatePresence>
        {selectedBus && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={() => {
              setSelectedSeats([]);
              setSelectedBus(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800">{selectedBus.name}</h3>
                    <p className="text-slate-600">{selectedBus.type}</p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedSeats([]);
                      setSelectedBus(null);
                    }}
                    className="text-slate-500 hover:text-slate-700"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Bus Details */}
                  <div className="md:col-span-2">
                    <div className="bg-slate-50 p-4 rounded-lg mb-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold text-slate-700 mb-1">Departure</h4>
                          <p>{selectedBus.departure} <span className="text-slate-500">({selectedBus.date})</span></p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-700 mb-1">Arrival</h4>
                          <p>{selectedBus.arrival}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-700 mb-1">From</h4>
                          <p>{selectedBus.from}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-700 mb-1">To</h4>
                          <p>{selectedBus.to}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-700 mb-1">Duration</h4>
                          <p>{selectedBus.duration}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-700 mb-1">Fare</h4>
                          <p className="text-red-500 font-bold">₹{selectedBus.fare}/seat</p>
                        </div>
                      </div>
                    </div>

                    {/* Bus Image */}
                    <div className="mb-6 rounded-lg overflow-hidden">
                      <img 
                        src={selectedBus.image} 
                        alt={`${selectedBus.name} bus`} 
                        className="w-full h-48 object-cover"
                      />
                    </div>

                    {/* Amenities */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-slate-700 mb-3">Amenities</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedBus.amenities.map((amenity, index) => (
                          <span key={index} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full">
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Seat Selection */}
                    <div>
                      <h4 className="font-semibold text-slate-700 mb-3">Select Seats ({selectedSeats.length} selected)</h4>
                      <div className="bg-slate-50 p-4 rounded-lg">
                        {/* Bus seat layout */}
                        <div className="grid grid-cols-4 gap-4">
                          {selectedBus.seats.map((seat) => {
                            const isSelected = selectedSeats.includes(seat.id);
                            
                            return (
                              <button
                                key={seat.id}
                                onClick={() => !seat.booked && handleSeatSelect(seat.id)}
                                className={`w-12 h-12 flex items-center justify-center rounded-md ${
                                  seat.booked 
                                    ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
                                    : isSelected 
                                      ? 'bg-red-500 text-white' 
                                      : 'bg-white border border-slate-300 hover:border-red-300'
                                }`}
                                disabled={seat.booked}
                                title={seat.booked ? "This seat is already booked" : ""}
                              >
                                {seat.id}
                              </button>
                            );
                          })}
                        </div>
                        <div className="flex justify-center mt-4 space-x-4">
                          <div className="flex items-center">
                            <div className="w-4 h-4 bg-white border border-slate-300 rounded-sm mr-2"></div>
                            <span className="text-sm">Available</span>
                          </div>
                          <div className="flex items-center">
                            <div className="w-4 h-4 bg-red-500 rounded-sm mr-2"></div>
                            <span className="text-sm">Selected</span>
                          </div>
                          <div className="flex items-center">
                            <div className="w-4 h-4 bg-slate-300 rounded-sm mr-2"></div>
                            <span className="text-sm">Booked</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Booking Summary */}
                  <div className="bg-slate-50 p-6 rounded-lg h-fit sticky top-4">
                    <h4 className="font-semibold text-slate-700 mb-4">Booking Summary</h4>
                    
                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Seats Selected</span>
                        <span className="font-medium">
                          {selectedSeats.length > 0 
                            ? selectedSeats.join(", ") 
                            : "None selected"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Fare per seat</span>
                        <span>₹{selectedBus.fare}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Total Seats</span>
                        <span>{selectedSeats.length}</span>
                      </div>
                      <div className="border-t border-slate-200 pt-2 flex justify-between font-semibold">
                        <span>Total Amount</span>
                        <span className="text-red-500">
                          ₹{selectedBus.fare * selectedSeats.length}
                        </span>
                      </div>
                    </div>

                    {/* Passenger Details */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-slate-700 mb-3">Passenger Details</h4>
                      {selectedSeats.map((seat) => (
                        <div key={seat} className="mb-3">
                          <label className="block text-sm text-slate-600 mb-1">Seat {seat}</label>
                          <div className="flex space-x-2">
                            <select
                              value={passengerDetails[seat]?.gender || ""}
                              onChange={(e) => setPassengerDetails({
                                ...passengerDetails,
                                [seat]: {
                                  ...passengerDetails[seat],
                                  gender: e.target.value
                                }
                              })}
                              className="flex-1 p-2 border border-slate-300 rounded-md"
                              required
                            >
                              <option value="">Select Gender</option>
                              <option value="male">Male</option>
                              <option value="female">Female</option>
                            </select>
                            <input
                              type="text"
                              placeholder="Name"
                              value={passengerDetails[seat]?.name || ""}
                              onChange={(e) => setPassengerDetails({
                                ...passengerDetails,
                                [seat]: {
                                  ...passengerDetails[seat],
                                  name: e.target.value
                                }
                              })}
                              className="flex-1 p-2 border border-slate-300 rounded-md"
                              required
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={handleBookNow}
                      disabled={selectedSeats.length === 0}
                      className={`w-full py-3 px-4 rounded-md font-medium flex items-center justify-center ${
                        selectedSeats.length > 0
                          ? 'bg-red-500 hover:bg-red-600 text-white'
                          : 'bg-slate-300 text-slate-selectedSeats.length'
                          ? 'bg-red-500 hover:bg-red-600 text-white'
                          : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <CreditCard size={18} className="mr-2" />
                      Proceed to Payment
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-12 bg-white">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800">Why Book With Us?</h2>
          <p className="text-slate-600 mt-2">Enjoy a seamless booking experience with premium features</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-50 p-6 rounded-lg text-center">
            <div className="bg-red-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
              <Bus className="text-red-500" size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Premium Fleet</h3>
            <p className="text-slate-600">Choose from our wide range of premium buses with top-notch amenities</p>
          </div>
          
          <div className="bg-slate-50 p-6 rounded-lg text-center">
            <div className="bg-red-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
              <MapPin className="text-red-500" size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Wide Coverage</h3>
            <p className="text-slate-600">Travel to over 5000+ destinations across India with ease and comfort</p>
          </div>
          
          <div className="bg-slate-50 p-6 rounded-lg text-center">
            <div className="bg-red-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
              <CreditCard className="text-red-500" size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Secure Payments</h3>
            <p className="text-slate-600">Book your tickets with confidence using our secure payment gateway</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Bus Booking</h3>
              <p className="text-slate-400">The most trusted bus booking platform in India with the best offers and deals.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-red-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Top Routes</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-red-400 transition-colors">Delhi to Jaipur</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Mumbai to Pune</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Bangalore to Mysore</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Chennai to Hyderabad</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Connect With Us</h4>
              <div className="flex space-x-4 mb-4">
                <a href="#" className="bg-slate-800 hover:bg-red-500 transition-colors w-10 h-10 rounded-full flex items-center justify-center">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path>
                  </svg>
                </a>
                <a href="#" className="bg-slate-800 hover:bg-red-500 transition-colors w-10 h-10 rounded-full flex items-center justify-center">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                  </svg>
                </a>
                <a href="#" className="bg-slate-800 hover:bg-red-500 transition-colors w-10 h-10 rounded-full flex items-center justify-center">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd"></path>
                  </svg>
                </a>
              </div>
              <p className="text-slate-400">Email: support@busbooking.com</p>
              <p className="text-slate-400">Phone: +91 1234567890</p>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-400">
            <p>&copy; {new Date().getFullYear()} Bus Booking. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Buses;