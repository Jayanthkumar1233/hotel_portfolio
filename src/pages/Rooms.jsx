/* C:\Users\ADMIN\Desktop\Hotel\src\pages/Rooms.jsx */
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Filter, Calendar, Users, Eye, HelpCircle, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

import GlassCard from '../components/GlassCard';
import RoomCard from '../components/RoomCard';
import { roomsData } from '../data/rooms';
import '../styles/Rooms.css';

export default function Rooms() {
  const location = useLocation();

  // Initial states from Home page search redirect if available
  const initialParams = location.state || {};

  const [typeFilter, setTypeFilter] = useState(initialParams.roomType || 'all');
  const [priceFilter, setPriceFilter] = useState('all'); // all, under-500, under-1000, over-1000
  const [capacityFilter, setCapacityFilter] = useState(initialParams.adults ? String(initialParams.adults) : 'all'); // all, 2, 3, 4, 6
  const [viewFilter, setViewFilter] = useState('all'); // all, garden, ocean, skyline
  const [sortOrder, setSortOrder] = useState('low-high'); // low-high, high-low

  // Selected Amenities Filters
  const [selectedAmenities, setSelectedAmenities] = useState([]);

  const amenitiesList = [
    "Private Balcony",
    "Ocean View Balcony",
    "Private Terrace Jacuzzi",
    "Private 15m Infinity Pool",
    "24/7 Butler Service",
    "Club Lounge Access",
    "Nespresso Machine",
    "Rain Shower"
  ];

  const handleAmenityToggle = (amenity) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) 
        ? prev.filter(a => a !== amenity) 
        : [...prev, amenity]
    );
  };

  const handleResetFilters = () => {
    setTypeFilter('all');
    setPriceFilter('all');
    setCapacityFilter('all');
    setViewFilter('all');
    setSortOrder('low-high');
    setSelectedAmenities([]);
  };

  // Filter & Sort Logic
  const filteredRooms = roomsData.filter(room => {
    // 1. Type filter
    if (typeFilter !== 'all' && room.type !== typeFilter) return false;

    // 2. Price filter
    if (priceFilter === 'under-500' && room.price >= 500) return false;
    if (priceFilter === 'under-1000' && (room.price < 500 || room.price >= 1000)) return false;
    if (priceFilter === 'over-1000' && room.price < 1000) return false;

    // 3. Capacity filter
    if (capacityFilter !== 'all') {
      const requiredCapacity = parseInt(capacityFilter);
      if (room.capacity < requiredCapacity) return false;
    }

    // 4. View filter
    if (viewFilter !== 'all') {
      if (viewFilter === 'garden' && !room.view.toLowerCase().includes('garden')) return false;
      if (viewFilter === 'ocean' && !room.view.toLowerCase().includes('ocean') && !room.view.toLowerCase().includes('sea') && !room.view.toLowerCase().includes('beach') && !room.view.toLowerCase().includes('lagoon')) return false;
      if (viewFilter === 'skyline' && !room.view.toLowerCase().includes('skyline')) return false;
    }

    // 5. Selected Amenities filter (room must have ALL selected amenities)
    if (selectedAmenities.length > 0) {
      const hasAllAmenities = selectedAmenities.every(amenity => 
        room.amenities.some(roomAmenity => roomAmenity.includes(amenity) || amenity.includes(roomAmenity))
      );
      if (!hasAllAmenities) return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortOrder === 'low-high') {
      return a.price - b.price;
    } else {
      return b.price - a.price;
    }
  });

  return (
    <div>
      {/* Header Banner */}
      <section className="rooms-header">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">Exquisite Living</span>
          <h1 style={{ fontSize: '3.5rem' }} className="gold-text-gradient">Rooms & Suites</h1>
        </motion.div>
      </section>

      {/* Main Filter Section */}
      <section className="section container" style={{ paddingTop: '20px' }}>
        <GlassCard className="filter-bar" hoverable={false}>
          <div className="filter-grid">
            <div className="filter-field">
              <label className="filter-label">Accommodation Type</label>
              <select 
                className="glass-input" 
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="all">All Categories</option>
                <option value="room">Deluxe Rooms</option>
                <option value="suite">Luxury Suites</option>
                <option value="villa">Private Villas</option>
              </select>
            </div>

            <div className="filter-field">
              <label className="filter-label">Price Range</label>
              <select 
                className="glass-input" 
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
              >
                <option value="all">Any Price</option>
                <option value="under-500">Under $500 / night</option>
                <option value="under-1000">$500 - $1,000 / night</option>
                <option value="over-1000">Above $1,000 / night</option>
              </select>
            </div>

            <div className="filter-field">
              <label className="filter-label">Guest Capacity</label>
              <select 
                className="glass-input" 
                value={capacityFilter}
                onChange={(e) => setCapacityFilter(e.target.value)}
              >
                <option value="all">Any Capacity</option>
                <option value="2">2+ Guests</option>
                <option value="3">3+ Guests</option>
                <option value="4">4+ Guests</option>
                <option value="6">6 Guests</option>
              </select>
            </div>

            <div className="filter-field">
              <label className="filter-label">Scenic View</label>
              <select 
                className="glass-input" 
                value={viewFilter}
                onChange={(e) => setViewFilter(e.target.value)}
              >
                <option value="all">Any Scenic View</option>
                <option value="garden">Botanical Gardens</option>
                <option value="ocean">Ocean / Lagoon / Sea</option>
                <option value="skyline">Skyline Panorama</option>
              </select>
            </div>

            <div className="filter-field">
              <label className="filter-label">Sort By Price</label>
              <select 
                className="glass-input" 
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="low-high">Lowest to Highest</option>
                <option value="high-low">Highest to Lowest</option>
              </select>
            </div>

            <button 
              type="button" 
              className="reset-filter-btn"
              onClick={handleResetFilters}
            >
              <RefreshCw size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
              Reset
            </button>

            {/* Amenities Multi-Selection Checklist */}
            <div className="filter-checkbox-group">
              {amenitiesList.map((amenity) => (
                <label key={amenity} className="filter-checkbox-item">
                  <input 
                    type="checkbox"
                    checked={selectedAmenities.includes(amenity)}
                    onChange={() => handleAmenityToggle(amenity)}
                  />
                  <span>{amenity}</span>
                </label>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Results Grid */}
        {filteredRooms.length > 0 ? (
          <div className="grid-3">
            {filteredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        ) : (
          <GlassCard className="rooms-empty-state" hoverable={false}>
            <HelpCircle size={48} className="rooms-empty-icon" />
            <h2>No Suites Available</h2>
            <p>No accommodations match your filter selection. Try adjusting the price, view preferences, or resetting the checklist.</p>
            <button className="btn btn-primary" onClick={handleResetFilters} style={{ marginTop: '1rem' }}>
              Reset Filters
            </button>
          </GlassCard>
        )}
      </section>
    </div>
  );
}
