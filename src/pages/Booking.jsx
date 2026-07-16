/* C:\Users\ADMIN\Desktop\Hotel\src\pages/Booking.jsx */
import { useState, useEffect } from 'react';
import { useLocation, useSearchParams, useNavigate } from 'react-router-dom';
import { Calendar, Users, BedDouble, Check, CreditCard, QrCode, Phone, Mail, Plus, Printer, Download, Sparkles, X, ChevronRight, Info, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import GlassCard from '../components/GlassCard';
import Toast from '../components/Toast';
import { roomsData } from '../data/rooms';
import '../styles/Booking.css';

export default function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Toast notifications state
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('success');

  // Booking Flow Steps: 1 to 6
  // 1: Stay Details | 2: Available Rooms | 3: Guest Details | 4: Add-on Services | 5: Summary | 6: Payment
  const [step, setStep] = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  // -------------------------------------------------------------
  // FORM STATES
  // -------------------------------------------------------------
  
  // Step 1: Stay details
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(location.state?.checkIn || today);
  const [checkOut, setCheckOut] = useState(location.state?.checkOut || tomorrow);
  const [adults, setAdults] = useState(location.state?.adults || 2);
  const [children, setChildren] = useState(location.state?.children || 0);
  const [roomsCount, setRoomsCount] = useState(location.state?.rooms || 1);
  const [preferredType, setPreferredType] = useState(location.state?.roomType || 'all');
  const [specialRequests, setSpecialRequests] = useState('');

  // Step 2: Available Rooms & Comparisons
  const [selectedRoomId, setSelectedRoomId] = useState(searchParams.get('room') || '');
  const [compareRooms, setCompareRooms] = useState([]); // Array of room IDs being compared

  // Step 3: Guest Information
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestCountry, setGuestCountry] = useState('United States');
  const [guestAddress, setGuestAddress] = useState('');
  const [arrivalTime, setArrivalTime] = useState('14:00');
  const [idType, setIdType] = useState('passport'); // passport, aadhaar, driving
  const [idNumber, setIdNumber] = useState('');
  const [isIndianGuest, setIsIndianGuest] = useState(false);

  // Step 4: Add-on Services
  const [addons, setAddons] = useState({
    airportPickup: false,
    breakfast: false,
    extraBed: false,
    spaSession: false,
    candlelightDinner: false,
    roomDeco: false,
    sightseeing: false,
    earlyCheckIn: false,
    lateCheckOut: false
  });

  // Step 5 & 6: Promo & Payment
  const [promoCode, setPromoCode] = useState(searchParams.get('code') || '');
  const [activePromo, setActivePromo] = useState(searchParams.get('code') || '');
  const [paymentMethod, setPaymentMethod] = useState('card'); // card, upi, bank, hotel
  
  // Card Details
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // -------------------------------------------------------------
  // SIDE EFFECTS & INITIALIZATIONS
  // -------------------------------------------------------------
  useEffect(() => {
    // If a room is pre-selected from navigation
    const preRoomId = searchParams.get('room');
    if (preRoomId) {
      setSelectedRoomId(preRoomId);
      // Skip step 1 if stay details are already set, or let user adjust them
      setStep(1);
    }
  }, [searchParams]);

  // Handle Country check for India guest ID specifications
  useEffect(() => {
    if (guestCountry.toLowerCase() === 'india' || guestCountry.toLowerCase() === 'ind') {
      setIsIndianGuest(true);
      setIdType('aadhaar');
    } else {
      setIsIndianGuest(false);
      setIdType('passport');
    }
  }, [guestCountry]);

  // Date validation helper
  const getNightsCount = () => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const difference = end.getTime() - start.getTime();
    const nights = Math.ceil(difference / (1000 * 3600 * 24));
    return nights > 0 ? nights : 1;
  };

  const nights = getNightsCount();

  // -------------------------------------------------------------
  // ROOM AVAILABILITY FILTER
  // -------------------------------------------------------------
  const availableRooms = roomsData.filter(room => {
    // Filter out fully booked rooms
    if (room.status === 'Fully Booked') return false;
    
    // Preferred Type
    if (preferredType !== 'all' && room.type !== preferredType) return false;

    // Capacity check
    const totalGuests = parseInt(adults) + parseInt(children);
    if (room.capacity * parseInt(roomsCount) < totalGuests) return false;

    return true;
  });

  // -------------------------------------------------------------
  // DYNAMIC PRICE CALCULATIONS
  // -------------------------------------------------------------
  const selectedRoom = roomsData.find(r => r.id === selectedRoomId);

  const getAddonsCost = () => {
    let cost = 0;
    const nightCount = getNightsCount();
    const guestCount = parseInt(adults);

    if (addons.airportPickup) cost += 75;
    if (addons.breakfast) cost += 25 * guestCount * nightCount;
    if (addons.extraBed) cost += 100 * nightCount;
    if (addons.spaSession) cost += 150;
    if (addons.candlelightDinner) cost += 250;
    if (addons.roomDeco) cost += 100;
    if (addons.sightseeing) cost += 90 * guestCount;
    if (addons.earlyCheckIn) cost += 50;
    if (addons.lateCheckOut) cost += 50;

    return cost;
  };

  const roomCharges = selectedRoom ? selectedRoom.price * nights * parseInt(roomsCount) : 0;
  const addonsCharges = getAddonsCost();
  const subtotal = roomCharges + addonsCharges;
  const taxes = parseFloat((subtotal * 0.22).toFixed(2)); // 22% Taxes

  // Discount configuration
  const getDiscount = () => {
    if (!selectedRoom) return 0;
    
    let discount = 0;
    const lowerPromo = activePromo.toLowerCase();

    if (lowerPromo === 'stay3pay2' && nights >= 3) {
      // 1 night complimentary for room
      discount = selectedRoom.price * parseInt(roomsCount);
    } else if (lowerPromo === 'earlybird20') {
      // 20% off room rate
      discount = roomCharges * 0.2;
    } else if (lowerPromo === 'honeymoonlux') {
      // Flat 100 off
      discount = 100;
    } else if (lowerPromo === 'weekendlux' && nights >= 2) {
      // 15% off room rate
      discount = roomCharges * 0.15;
    }

    return parseFloat(discount.toFixed(2));
  };

  const discountAmount = getDiscount();
  const grandTotal = parseFloat((subtotal + taxes - discountAmount).toFixed(2));

  // -------------------------------------------------------------
  // ACTIONS / NAVIGATIONS
  // -------------------------------------------------------------
  const handleNextStep = () => {
    // Basic validators per step
    if (step === 1) {
      if (!checkIn || !checkOut) {
        setToastMsg('Please enter stay dates.');
        setToastType('error');
        return;
      }
      if (new Date(checkOut) <= new Date(checkIn)) {
        setToastMsg('Check-out date must be later than check-in.');
        setToastType('error');
        return;
      }
      setStep(2);
    } 
    
    else if (step === 2) {
      if (!selectedRoomId) {
        setToastMsg('Please select a room or suite to proceed.');
        setToastType('error');
        return;
      }
      setStep(3);
    } 
    
    else if (step === 3) {
      if (!guestName || !guestEmail || !guestPhone || !guestAddress) {
        setToastMsg('Please fill in all mandatory guest information fields.');
        setToastType('error');
        return;
      }
      if (isIndianGuest && idType === 'aadhaar' && idNumber.length !== 12) {
        setToastMsg('Aadhaar number must contain exactly 12 digits.');
        setToastType('error');
        return;
      }
      setStep(4);
    } 
    
    else if (step === 4) {
      setStep(5);
    } 
    
    else if (step === 5) {
      setStep(6);
    }
  };

  const handlePrevStep = () => {
    setStep(prev => Math.max(prev - 1, 1));
  };

  // Compare Checkbox Toggle
  const handleCompareToggle = (roomId) => {
    setCompareRooms(prev => 
      prev.includes(roomId) 
        ? prev.filter(id => id !== roomId) 
        : prev.length < 3 
          ? [...prev, roomId] 
          : prev
    );
  };

  // Apply Promo
  const handleApplyPromo = (e) => {
    e.preventDefault();
    const codes = ['STAY3PAY2', 'EARLYBIRD20', 'HONEYMOONLUX', 'WEEKENDLUX'];
    const entered = promoCode.toUpperCase().trim();

    if (codes.includes(entered)) {
      setActivePromo(entered);
      setToastMsg(`Promo Code ${entered} applied successfully!`);
      setToastType('success');
    } else {
      setToastMsg('Invalid promo code. Please check your voucher.');
      setToastType('error');
    }
  };

  // Confirm booking
  const handleConfirmBooking = (e) => {
    e.preventDefault();

    if (paymentMethod === 'card') {
      if (cardNumber.length < 16 || cardCvv.length < 3 || !cardExpiry) {
        setToastMsg('Please enter valid credit card details.');
        setToastType('error');
        return;
      }
    }

    // Generate reference
    const ref = `AG-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(ref);
    setConfirmed(true);
    window.scrollTo(0, 0);
  };

  // Indian Aadhaar Masking Helper
  const maskAadhaar = (num) => {
    if (!num) return '';
    const clean = num.replace(/\D/g, '');
    if (clean.length <= 8) return clean;
    return `XXXX XXXX ${clean.substring(8)}`;
  };

  return (
    <div style={{ paddingTop: '100px', minHeight: '90vh' }}>
      {/* Toast Notification */}
      <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />

      {/* Header Banner */}
      <section className="booking-header">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">Reservations</span>
          <h1 style={{ fontSize: '3.25rem' }} className="gold-text-gradient">Book Your Sanctuary</h1>
        </motion.div>
      </section>

      {/* Booking Step Progress indicators */}
      {!confirmed && (
        <div className="booking-steps-bar">
          <div className="booking-steps-line">
            <div 
              className="booking-steps-line-progress" 
              style={{ width: `${((step - 1) / 5) * 100}%` }}
            />
          </div>

          {[
            { nr: 1, label: "Stay Details" },
            { nr: 2, label: "Select Room" },
            { nr: 3, label: "Guest Info" },
            { nr: 4, label: "Add-ons" },
            { nr: 5, label: "Summary" },
            { nr: 6, label: "Payment" }
          ].map((item) => (
            <div 
              key={item.nr} 
              className={`booking-step-node ${step === item.nr ? 'active' : ''} ${step > item.nr ? 'completed' : ''}`}
              onClick={() => step > item.nr && setStep(item.nr)}
            >
              <div className="booking-step-circle">
                {step > item.nr ? <Check size={16} /> : item.nr}
              </div>
              <span className="booking-step-label">{item.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Booking Wizard Cards */}
      <div className="container" style={{ paddingBottom: '80px' }}>
        <AnimatePresence mode="wait">
          {!confirmed ? (
            <GlassCard className="booking-wizard-card" hoverable={false} key={step}>
              {/* ------------------------------------------------------------- */}
              {/* STEP 1: STAY DETAILS */}
              {/* ------------------------------------------------------------- */}
              {step === 1 && (
                <div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--accent-gold)', marginBottom: '1.5rem' }}>1. Tell Us About Your Stay</h2>
                  <div className="booking-form-grid">
                    <div className="booking-field">
                      <label className="booking-label">Check-in Date *</label>
                      <input 
                        type="date" 
                        className="glass-input" 
                        min={today}
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="booking-field">
                      <label className="booking-label">Check-out Date *</label>
                      <input 
                        type="date" 
                        className="glass-input" 
                        min={checkIn || today}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label className="booking-label">Adult Guests *</label>
                      <select className="glass-input" value={adults} onChange={(e) => setAdults(e.target.value)}>
                        <option value="1">1 Adult</option>
                        <option value="2">2 Adults</option>
                        <option value="3">3 Adults</option>
                        <option value="4">4 Adults</option>
                      </select>
                    </div>

                    <div className="booking-field">
                      <label className="booking-label">Children Guests</label>
                      <select className="glass-input" value={children} onChange={(e) => setChildren(e.target.value)}>
                        <option value="0">No Children</option>
                        <option value="1">1 Child</option>
                        <option value="2">2 Children</option>
                        <option value="3">3 Children</option>
                      </select>
                    </div>

                    <div className="booking-field">
                      <label className="booking-label">Number of Suites *</label>
                      <select className="glass-input" value={roomsCount} onChange={(e) => setRoomsCount(e.target.value)}>
                        <option value="1">1 Room / Suite</option>
                        <option value="2">2 Rooms / Suites</option>
                        <option value="3">3 Rooms / Suites</option>
                        <option value="4">4 Rooms / Suites</option>
                      </select>
                    </div>

                    <div className="booking-field">
                      <label className="booking-label">Preferred Category</label>
                      <select className="glass-input" value={preferredType} onChange={(e) => setPreferredType(e.target.value)}>
                        <option value="all">All Categories</option>
                        <option value="room">Deluxe Rooms</option>
                        <option value="suite">Luxury Suites</option>
                        <option value="villa">Private Villas</option>
                      </select>
                    </div>

                    <div className="booking-field span-2">
                      <label className="booking-label">Special Accommodation Requests</label>
                      <textarea 
                        className="glass-input" 
                        rows={3} 
                        placeholder="Mention any physical assistance requirements, bedding preferences, high floors, etc..."
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="booking-actions" style={{ justifyContent: 'flex-end' }}>
                    <button className="btn btn-primary" onClick={handleNextStep}>
                      Find Available Rooms <ChevronRight size={16} style={{ marginLeft: '5px' }} />
                    </button>
                  </div>
                </div>
              )}

              {/* ------------------------------------------------------------- */}
              {/* STEP 2: AVAILABLE ROOMS */}
              {/* ------------------------------------------------------------- */}
              {step === 2 && (
                <div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--accent-gold)', marginBottom: '1.5rem' }}>2. Select Your Luxury Sanctuary</h2>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                    Based on stay duration: <strong>{nights} nights</strong>, showing matches that sleep at least {parseInt(adults) + parseInt(children)} guests.
                  </p>

                  <div className="booking-room-list">
                    {availableRooms.map((room) => (
                      <GlassCard 
                        key={room.id} 
                        className="booking-room-select-card" 
                        style={{ 
                          padding: 0, 
                          borderColor: selectedRoomId === room.id ? 'var(--accent-gold)' : 'var(--glass-border)' 
                        }}
                      >
                        <div className="booking-room-img-wrapper">
                          <img src={room.images[0]} alt={room.name} className="booking-room-img" />
                        </div>
                        <div className="booking-room-info">
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem' }}>{room.name}</h3>
                              <span className="badge badge-gold">${room.price} / night</span>
                            </div>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                              Dimensions: {room.size}m² | View: {room.view} | Beds: {room.bedType}
                            </p>
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <label className="booking-compare-checkbox">
                              <input 
                                type="checkbox"
                                checked={compareRooms.includes(room.id)}
                                onChange={() => handleCompareToggle(room.id)}
                              />
                              <span>Compare Room</span>
                            </label>
                            
                            <button 
                              className={`btn ${selectedRoomId === room.id ? 'btn-primary' : 'btn-secondary'}`}
                              style={{ padding: '8px 20px', fontSize: '0.8rem' }}
                              onClick={() => {
                                setSelectedRoomId(room.id);
                                setToastMsg(`${room.name} selected.`);
                                setToastType('success');
                              }}
                            >
                              {selectedRoomId === room.id ? 'Sanctuary Selected' : 'Select Room'}
                            </button>
                          </div>
                        </div>
                      </GlassCard>
                    ))}

                    {availableRooms.length === 0 && (
                      <div className="text-center" style={{ padding: '3rem 0' }}>
                        <h3>No Suites Match Your Search Criteria</h3>
                        <p>Try reducing adults counts, or changing preferred category to All.</p>
                      </div>
                    )}
                  </div>

                  <div className="booking-actions">
                    <button className="btn btn-secondary" onClick={handlePrevStep}>
                      Back
                    </button>
                    <button className="btn btn-primary" onClick={handleNextStep}>
                      Guest Details <ChevronRight size={16} style={{ marginLeft: '5px' }} />
                    </button>
                  </div>
                </div>
              )}

              {/* ------------------------------------------------------------- */}
              {/* STEP 3: GUEST INFORMATION */}
              {/* ------------------------------------------------------------- */}
              {step === 3 && (
                <div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--accent-gold)', marginBottom: '1.5rem' }}>3. Guest Information Details</h2>
                  <div className="booking-form-grid">
                    <div className="booking-field span-2">
                      <label className="booking-label">Full Name *</label>
                      <input 
                        type="text" 
                        className="glass-input" 
                        placeholder="John Doe" 
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label className="booking-label">Email Address *</label>
                      <input 
                        type="email" 
                        className="glass-input" 
                        placeholder="john@example.com" 
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label className="booking-label">Mobile Number *</label>
                      <input 
                        type="tel" 
                        className="glass-input" 
                        placeholder="+1 (555) 000-0000" 
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label className="booking-label">Country of Origin *</label>
                      <input 
                        type="text" 
                        className="glass-input" 
                        placeholder="e.g. India, United States" 
                        value={guestCountry}
                        onChange={(e) => setGuestCountry(e.target.value)}
                        required
                      />
                    </div>

                    <div className="booking-field">
                      <label className="booking-label">Estimated Arrival Hour</label>
                      <select className="glass-input" value={arrivalTime} onChange={(e) => setArrivalTime(e.target.value)}>
                        <option value="12:00">12:00 PM (Noon)</option>
                        <option value="14:00">2:00 PM (Standard)</option>
                        <option value="16:00">4:00 PM</option>
                        <option value="18:00">6:00 PM</option>
                        <option value="20:00">8:00 PM</option>
                        <option value="22:00">10:00 PM</option>
                      </select>
                    </div>

                    <div className="booking-field span-2">
                      <label className="booking-label">Full Residential Address *</label>
                      <input 
                        type="text" 
                        className="glass-input" 
                        placeholder="123 Main St, Apartment 4B" 
                        value={guestAddress}
                        onChange={(e) => setGuestAddress(e.target.value)}
                        required
                      />
                    </div>

                    {/* Government ID Secure Verification Section */}
                    <div className="booking-field span-2" style={{ borderTop: '1px solid var(--glass-border-light)', paddingTop: '1.5rem', marginTop: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                        <ShieldCheck className="gold-text-gradient" size={20} />
                        <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', margin: 0 }}>Government-Issued ID Verification</h4>
                      </div>
                      
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                        For resort safety protocols and local lodging compliance, please supply ID details. This information is securely masked, encrypted locally, and is never visible in the clear.
                      </p>

                      <div className="booking-form-grid" style={{ gridTemplateColumns: '1fr 2fr', marginBottom: 0 }}>
                        <div className="booking-field">
                          <label className="booking-label">ID Type</label>
                          <select 
                            className="glass-input" 
                            value={idType} 
                            onChange={(e) => {
                              setIdType(e.target.value);
                              setIdNumber('');
                            }}
                          >
                            {isIndianGuest ? (
                              <>
                                <option value="aadhaar">Aadhaar Card (Optional)</option>
                                <option value="passport">Passport</option>
                                <option value="driving">Driving License</option>
                              </>
                            ) : (
                              <>
                                <option value="passport">Passport</option>
                                <option value="idcard">National Identity Card</option>
                                <option value="driving">Driving License</option>
                              </>
                            )}
                          </select>
                        </div>

                        <div className="booking-field">
                          <label className="booking-label">ID Number / Reference</label>
                          <input 
                            type="text" 
                            className="glass-input" 
                            placeholder={idType === 'aadhaar' ? '12-digit Aadhaar Number' : 'Passport or Reference Number'}
                            value={idType === 'aadhaar' ? maskAadhaar(idNumber) : idNumber}
                            onChange={(e) => {
                              const val = e.target.value.replace(/\s/g, '');
                              if (idType === 'aadhaar') {
                                // Extract raw numbers only
                                const raw = val.replace(/\D/g, '').substring(0, 12);
                                setIdNumber(raw);
                              } else {
                                setIdNumber(val);
                              }
                            }}
                          />
                        </div>
                      </div>

                      {idType === 'aadhaar' && (
                        <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(212, 175, 55, 0.05)', padding: '0.75rem', borderRadius: '4px', border: '1px solid rgba(212,175,55,0.1)', marginTop: '1rem' }}>
                          <Info size={16} className="gold-text-gradient" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            <strong>Privacy Guarantee:</strong> Providing your Aadhaar card details is strictly optional. It is automatically masked as `XXXX XXXX 1234` in the UI to protect your personal identity.
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="booking-actions">
                    <button className="btn btn-secondary" onClick={handlePrevStep}>
                      Back
                    </button>
                    <button className="btn btn-primary" onClick={handleNextStep}>
                      Select Add-ons <ChevronRight size={16} style={{ marginLeft: '5px' }} />
                    </button>
                  </div>
                </div>
              )}

              {/* ------------------------------------------------------------- */}
              {/* STEP 4: ADD-ON SERVICES */}
              {/* ------------------------------------------------------------- */}
              {step === 4 && (
                <div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--accent-gold)', marginBottom: '1.5rem' }}>4. Personalize Your Stay With Add-on Services</h2>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                    Select exclusive upgrades and spa reservations to enrich your resort itinerary. Pricing updates dynamically.
                  </p>

                  <div className="addons-grid">
                    {[
                      { key: "airportPickup", title: "VIP Airport Chauffeur", price: 75, type: "flat", desc: "Private electric sedan terminal transport shunts with chilled towels." },
                      { key: "breakfast", title: "Daily Gourmet Buffet Breakfast", price: 25, type: "person/day", desc: "Artisanal bakery and hot buffet spreads served in the Conservatory." },
                      { key: "extraBed", title: "Extra Comfort Rollaway Bed", price: 100, type: "night", desc: "Premium plush mattress rollaway setup inside your suite." },
                      { key: "spaSession", title: "Signature Spa Therapy Session", price: 150, type: "session", desc: "90-minute organic herbal lavender oil body massage." },
                      { key: "candlelightDinner", title: "Lagoon Shore Candlelight Dinner", price: 250, type: "flat", desc: "5-course menu prepared by private chef shunted to ocean pier." },
                      { key: "roomDeco", title: "Sanctuary Floral Room Styling", price: 100, type: "flat", desc: "Champagne, local chocolates, and aromatic rose petals styling." },
                      { key: "sightseeing", title: "Historic City Sightseeing Tour", price: 90, type: "person", desc: "Guided 5-hour private tour through historic manors and ruins." },
                      { key: "earlyCheckIn", title: "Early Arrival Priority Access (10:00 AM)", price: 50, type: "flat", desc: "Priority check-in access before standard timelines." },
                      { key: "lateCheckOut", title: "Late Departure Extension (4:00 PM)", price: 50, type: "flat", desc: "Depart at your convenience up to 4:00 PM." }
                    ].map((addon) => (
                      <div 
                        key={addon.key} 
                        className={`addon-card glass-panel ${addons[addon.key] ? 'selected' : ''}`}
                        onClick={() => setAddons(prev => ({ ...prev, [addon.key]: !prev[addon.key] }))}
                      >
                        <div className="addon-info">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            {addons[addon.key] && <Check size={14} className="gold-text-gradient" />}
                            <span className="addon-title">{addon.title}</span>
                          </div>
                          <span className="addon-desc">{addon.desc}</span>
                        </div>
                        <span className="addon-price">
                          +${addon.price} <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>/{addon.type}</span>
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="booking-actions">
                    <button className="btn btn-secondary" onClick={handlePrevStep}>
                      Back
                    </button>
                    <button className="btn btn-primary" onClick={handleNextStep}>
                      Review Summary <ChevronRight size={16} style={{ marginLeft: '5px' }} />
                    </button>
                  </div>
                </div>
              )}

              {/* ------------------------------------------------------------- */}
              {/* STEP 5: BOOKING SUMMARY */}
              {/* ------------------------------------------------------------- */}
              {step === 5 && selectedRoom && (
                <div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--accent-gold)', marginBottom: '1.5rem' }}>5. Review Booking Invoice Summary</h2>
                  
                  <div className="receipt-card glass-panel" style={{ background: 'rgba(255,255,255,0.01)' }}>
                    <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                      <CrownIcon />
                      <h3 className="receipt-title">The Aurelia Grand Receipt Invoice</h3>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Invoice ID: MOCK-{Date.now().toString().slice(-6)}</p>
                    </div>

                    <div className="receipt-row">
                      <span className="receipt-label">Selected Suite Category</span>
                      <span className="receipt-val">{selectedRoom.name}</span>
                    </div>

                    <div className="receipt-row">
                      <span className="receipt-label">Stay Schedule</span>
                      <span className="receipt-val">{checkIn} to {checkOut} ({nights} Nights)</span>
                    </div>

                    <div className="receipt-row">
                      <span className="receipt-label">Occupancy Configuration</span>
                      <span className="receipt-val">{roomsCount} Suite(s) | {adults} Adults, {children} Children</span>
                    </div>

                    <div className="receipt-divider" />

                    <div className="receipt-row">
                      <span className="receipt-label">Base Room Charges (${selectedRoom.price} x {nights} nights x {roomsCount} room)</span>
                      <span className="receipt-val">${roomCharges}</span>
                    </div>

                    {addonsCharges > 0 && (
                      <div className="receipt-row">
                        <span className="receipt-label">Selected Add-on Services</span>
                        <span className="receipt-val">+${addonsCharges}</span>
                      </div>
                    )}

                    <div className="receipt-row">
                      <span className="receipt-label">Subtotal</span>
                      <span className="receipt-val">${subtotal}</span>
                    </div>

                    <div className="receipt-row">
                      <span className="receipt-label">Government Tourism Taxes & Fees (22%)</span>
                      <span className="receipt-val">+${taxes}</span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="receipt-row" style={{ color: '#2ed573' }}>
                        <span className="receipt-label" style={{ color: '#2ed573' }}>Promo Discount Applied ({activePromo})</span>
                        <span className="receipt-val">-${discountAmount}</span>
                      </div>
                    )}

                    <div className="receipt-divider" />

                    <div className="receipt-row receipt-total">
                      <span>Grand Total Amount</span>
                      <span>${grandTotal}</span>
                    </div>

                    <div className="receipt-row" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                      <span>Standard Cancellation Protection</span>
                      <span>Refundable if cancelled 48h prior</span>
                    </div>
                  </div>

                  {/* Promo Code Apply Form */}
                  <form onSubmit={handleApplyPromo} style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                    <input 
                      type="text" 
                      className="glass-input" 
                      placeholder="Enter Promo Code (e.g. STAY3PAY2, EARLYBIRD20)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                    />
                    <button type="submit" className="btn btn-secondary">
                      Apply Code
                    </button>
                  </form>

                  {activePromo && (
                    <p style={{ fontSize: '0.8rem', color: '#2ed573', marginTop: '0.5rem' }}>
                      Active code: <strong>{activePromo}</strong>. Total discount amount: <strong>-${discountAmount}</strong>.
                    </p>
                  )}

                  <div className="booking-actions" style={{ marginTop: '2rem' }}>
                    <button className="btn btn-secondary" onClick={handlePrevStep}>
                      Back
                    </button>
                    <button className="btn btn-primary" onClick={handleNextStep}>
                      Proceed to Payment <ChevronRight size={16} style={{ marginLeft: '5px' }} />
                    </button>
                  </div>
                </div>
              )}

              {/* ------------------------------------------------------------- */}
              {/* STEP 6: PAYMENT INTERFACE */}
              {/* ------------------------------------------------------------- */}
              {step === 6 && selectedRoom && (
                <div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--accent-gold)', marginBottom: '1.5rem' }}>6. Complete Secure Booking Payment</h2>
                  
                  <div className="payment-grid">
                    {/* Left side Payment forms */}
                    <div className="payment-options">
                      <div 
                        className={`payment-option-card ${paymentMethod === 'card' ? 'selected' : ''}`}
                        onClick={() => setPaymentMethod('card')}
                      >
                        <div className="payment-option-circle" />
                        <CreditCard size={18} className="gold-text-gradient" />
                        <div>
                          <strong>Credit / Debit Card</strong>
                          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>Visa, MasterCard, Amex, Discover, Diner's Club.</p>
                        </div>
                      </div>

                      {paymentMethod === 'card' && (
                        <motion.div 
                          className="payment-form"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="booking-form-grid" style={{ gap: '1rem', marginBottom: 0 }}>
                            <div className="booking-field span-2">
                              <label className="booking-label">Cardholder Name</label>
                              <input type="text" className="glass-input" placeholder="e.g. John Doe" required />
                            </div>
                            <div className="booking-field span-2">
                              <label className="booking-label">Card Number</label>
                              <input 
                                type="text" 
                                className="glass-input" 
                                placeholder="16-digit card number"
                                value={cardNumber}
                                onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').substring(0, 16))}
                                required 
                              />
                            </div>
                            <div className="booking-field">
                              <label className="booking-label">Expiry Date</label>
                              <input 
                                type="text" 
                                className="glass-input" 
                                placeholder="MM/YY" 
                                value={cardExpiry}
                                onChange={(e) => setCardExpiry(e.target.value.substring(0, 5))}
                                required 
                              />
                            </div>
                            <div className="booking-field">
                              <label className="booking-label">CVV *</label>
                              <input 
                                type="password" 
                                className="glass-input" 
                                placeholder="3 digits"
                                value={cardCvv}
                                onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').substring(0, 4))}
                                required 
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      <div 
                        className={`payment-option-card ${paymentMethod === 'upi' ? 'selected' : ''}`}
                        onClick={() => setPaymentMethod('upi')}
                      >
                        <div className="payment-option-circle" />
                        <QrCode size={18} className="gold-text-gradient" />
                        <div>
                          <strong>UPI Payments (Unified Payments Interface)</strong>
                          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>Pay instantly using BHIM, Google Pay, PhonePe, Paytm, etc.</p>
                        </div>
                      </div>

                      {paymentMethod === 'upi' && (
                        <motion.div 
                          className="payment-form"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          style={{ textAlign: 'center' }}
                        >
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>UPI ID: <strong>aureliagrand@upi</strong></p>
                          <div style={{ width: '120px', height: '120px', background: 'white', padding: '10px', margin: '0 auto', borderRadius: '4px' }}>
                            <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=upi://pay?pa=aureliagrand@upi%26pn=The%20Aurelia%20Grand" alt="UPI QR Code" style={{ width: '100%', height: '100%' }} />
                          </div>
                        </motion.div>
                      )}

                      <div 
                        className={`payment-option-card ${paymentMethod === 'hotel' ? 'selected' : ''}`}
                        onClick={() => setPaymentMethod('hotel')}
                      >
                        <div className="payment-option-circle" />
                        <ShieldCheck size={18} className="gold-text-gradient" />
                        <div>
                          <strong>Pay At Hotel / Desk Settlement</strong>
                          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>Settle your billing at check-in or checkout using cash or card.</p>
                        </div>
                      </div>
                    </div>

                    {/* Right side Invoice sticky reference */}
                    <div>
                      <GlassCard style={{ padding: '1.5rem', height: 'fit-content' }} hoverable={false}>
                        <h4 style={{ fontFamily: 'var(--font-serif)', color: 'var(--accent-gold)', marginBottom: '0.75rem' }}>Payable Amount</h4>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                          <span style={{ color: 'var(--text-secondary)' }}>Room Category</span>
                          <span>{selectedRoom.name}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                          <span style={{ color: 'var(--text-secondary)' }}>Dates</span>
                          <span>{nights} Nights</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontFamily: 'var(--font-serif)', color: 'var(--accent-gold)', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                          <span>Grand Total</span>
                          <span>${grandTotal}</span>
                        </div>
                      </GlassCard>
                    </div>
                  </div>

                  <div className="booking-actions">
                    <button className="btn btn-secondary" onClick={handlePrevStep}>
                      Back
                    </button>
                    <button className="btn btn-primary" onClick={handleConfirmBooking}>
                      Complete Booking Payment
                    </button>
                  </div>
                </div>
              )}
            </GlassCard>
          ) : (
            /* ------------------------------------------------------------- */
            /* BOOKING CONFIRMED SCREEN */
            /* ------------------------------------------------------------- */
            <GlassCard className="confirm-card" hoverable={false} key="confirmed">
              <div className="confirm-icon-wrapper">
                <Check size={40} />
              </div>

              <span className="section-subtitle" style={{ color: '#2ed573' }}>Booking Confirmed</span>
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1rem' }}>Your Escape is Secured</h1>
              <p style={{ maxWidth: '550px', margin: '0 auto 2rem auto', color: 'var(--text-secondary)' }}>
                Thank you, {guestName}. We are preparing your luxury sanctuary. An email with your check-in code and PDF invoice has been sent to <strong>{guestEmail}</strong>.
              </p>

              {/* Confirmation Details Card */}
              <div className="receipt-card" style={{ background: 'rgba(255,255,255,0.01)', borderStyle: 'solid', textAlign: 'left', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <strong>Reference ID:</strong>
                  <strong style={{ color: 'var(--accent-gold)' }}>{bookingRef}</strong>
                </div>

                <div className="receipt-row">
                  <span className="receipt-label">Guest Name</span>
                  <span className="receipt-val">{guestName}</span>
                </div>

                <div className="receipt-row">
                  <span className="receipt-label">Suite Confirmed</span>
                  <span className="receipt-val">{selectedRoom?.name}</span>
                </div>

                <div className="receipt-row">
                  <span className="receipt-label">Check-in / Check-out</span>
                  <span className="receipt-val">{checkIn} to {checkOut} ({nights} Nights)</span>
                </div>

                <div className="receipt-row">
                  <span className="receipt-label">Taxes & Charges</span>
                  <span className="receipt-val">Included in final amount</span>
                </div>

                <div className="receipt-divider" />

                <div className="receipt-row" style={{ fontSize: '1.15rem', color: 'var(--accent-gold)', fontFamily: 'var(--font-serif)', fontWeight: '600' }}>
                  <span>Total Paid / Payable</span>
                  <span>${grandTotal}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
                <button className="btn btn-secondary" onClick={() => setToastMsg('Downloading confirmation PDF invoice...')}>
                  <Download size={16} style={{ marginRight: '8px' }} /> Download Invoice
                </button>
                <button className="btn btn-secondary" onClick={() => window.print()}>
                  <Printer size={16} style={{ marginRight: '8px' }} /> Print Confirmation
                </button>
                <button className="btn btn-primary" onClick={() => navigate('/')}>
                  Return to Home
                </button>
              </div>
            </GlassCard>
          )}
        </AnimatePresence>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* COMPARISON BAR COMPONENT */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {compareRooms.length > 0 && (
          <motion.div 
            className="compare-panel"
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 150, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h4 style={{ fontFamily: 'var(--font-serif)', color: 'var(--accent-gold)', fontSize: '1.1rem', margin: 0 }}>Compare Accommodations ({compareRooms.length}/3)</h4>
              <button 
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                onClick={() => setCompareRooms([])}
              >
                <X size={20} />
              </button>
            </div>

            <div className="compare-grid">
              {/* Labels Row */}
              <div className="compare-col" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <div style={{ height: '35px', fontWeight: 'bold' }}>Metric Comparison</div>
                <div>Price Per Night</div>
                <div>Guest Capacity</div>
                <div>Bed Style</div>
                <div>Room Size</div>
                <div>Scenic View</div>
              </div>

              {compareRooms.map((roomId) => {
                const cRoom = roomsData.find(r => r.id === roomId);
                if (!cRoom) return null;
                return (
                  <div key={roomId} className="compare-col" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
                    <div style={{ height: '35px', fontWeight: 'bold', color: 'var(--accent-gold)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{cRoom.name.split(' ')[0]} {cRoom.name.split(' ')[1] || ''}</div>
                    <div><strong>${cRoom.price}</strong></div>
                    <div>{cRoom.capacity} Guests</div>
                    <div>{cRoom.bedType.split(' ')[0]} bed</div>
                    <div>{cRoom.size} m²</div>
                    <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{cRoom.view}</div>
                  </div>
                );
              })}

              {/* Pad remaining slots up to 3 */}
              {[...Array(3 - compareRooms.length)].map((_, i) => (
                <div key={i} className="compare-col flex-center" style={{ borderStyle: 'dashed', color: 'var(--text-muted)', fontSize: '0.8rem', height: '140px', justifyContent: 'center' }}>
                  Select another room...
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Sub components
function CrownIcon() {
  return (
    <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(212,175,55,0.1)', border: '1px solid var(--accent-gold)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>
      <Crown size={22} strokeWidth={1.5} />
    </div>
  );
}

// Local mock Crown component to avoid naming conflict
function Crown({ size = 24, strokeWidth = 2, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 4 5 12h14l3-8-7 4-3-6-3 6-7-4z" />
      <path d="M5 20h14" />
      <path d="M5 16h14" />
    </svg>
  );
}
