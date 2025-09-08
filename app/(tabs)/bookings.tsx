import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, Clock, MapPin, QrCode, ChevronRight } from 'lucide-react-native';

const bookingTabs = ['Upcoming', 'Past', 'Cancelled'];

const upcomingBookings = [
  {
    id: 1,
    type: 'Hotel',
    destination: 'Bali, Indonesia',
    name: 'Grand Hyatt Bali',
    image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg',
    dates: 'Dec 25 - Dec 30, 2024',
    status: 'Confirmed',
    bookingRef: 'HTL001234',
    guests: 2,
    rooms: 1,
  },
  {
    id: 2,
    type: 'Flight',
    destination: 'Paris, France',
    name: 'Air France - AF447',
    image: 'https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg',
    dates: 'Jan 15, 2025',
    time: '14:30 - 07:45+1',
    status: 'Check-in Available',
    bookingRef: 'FLT567890',
    passengers: 2,
  },
  {
    id: 3,
    type: 'Package',
    destination: 'Tokyo, Japan',
    name: '7-Day Cultural Experience',
    image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg',
    dates: 'Feb 20 - Feb 27, 2025',
    status: 'Confirmed',
    bookingRef: 'PKG445566',
    travelers: 2,
  }
];

const pastBookings = [
  {
    id: 4,
    type: 'Hotel',
    destination: 'Santorini, Greece',
    name: 'Canaves Oia Suites',
    image: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg',
    dates: 'Sep 10 - Sep 15, 2024',
    status: 'Completed',
    bookingRef: 'HTL789012',
    rating: 5,
  },
  {
    id: 5,
    type: 'Package',
    destination: 'Swiss Alps',
    name: 'Mountain Adventure Tour',
    image: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg',
    dates: 'Aug 05 - Aug 12, 2024',
    status: 'Completed',
    bookingRef: 'PKG334455',
    rating: 4,
  }
];

export default function BookingsScreen() {
  const [activeTab, setActiveTab] = useState('Upcoming');
  
  const getCurrentBookings = () => {
    switch (activeTab) {
      case 'Upcoming':
        return upcomingBookings;
      case 'Past':
        return pastBookings;
      case 'Cancelled':
        return [];
      default:
        return upcomingBookings;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return '#10B981';
      case 'Check-in Available':
        return '#3B82F6';
      case 'Completed':
        return '#6B7280';
      default:
        return '#6B7280';
    }
  };

  const renderBookingCard = (booking: any) => (
    <TouchableOpacity key={booking.id} style={styles.bookingCard}>
      <Image source={{ uri: booking.image }} style={styles.bookingImage} />
      
      <View style={styles.bookingContent}>
        <View style={styles.bookingHeader}>
          <View style={styles.typeContainer}>
            <Text style={styles.bookingType}>{booking.type}</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(booking.status) }]}>
              <Text style={styles.statusText}>{booking.status}</Text>
            </View>
          </View>
          <ChevronRight size={20} color="#9CA3AF" />
        </View>

        <Text style={styles.bookingName}>{booking.name}</Text>
        <View style={styles.locationRow}>
          <MapPin size={14} color="#6B7280" />
          <Text style={styles.destination}>{booking.destination}</Text>
        </View>

        <View style={styles.bookingDetails}>
          <View style={styles.dateRow}>
            <Calendar size={14} color="#6B7280" />
            <Text style={styles.dates}>{booking.dates}</Text>
          </View>
          {booking.time && (
            <View style={styles.timeRow}>
              <Clock size={14} color="#6B7280" />
              <Text style={styles.time}>{booking.time}</Text>
            </View>
          )}
        </View>

        <View style={styles.bookingFooter}>
          <Text style={styles.bookingRef}>Ref: {booking.bookingRef}</Text>
          {booking.status === 'Check-in Available' && (
            <TouchableOpacity style={styles.checkInButton}>
              <Text style={styles.checkInText}>Check In</Text>
            </TouchableOpacity>
          )}
          {booking.status === 'Confirmed' && booking.type === 'Hotel' && (
            <TouchableOpacity style={styles.qrButton}>
              <QrCode size={16} color="#3B82F6" />
              <Text style={styles.qrText}>QR Code</Text>
            </TouchableOpacity>
          )}
          {booking.rating && (
            <View style={styles.ratingContainer}>
              <Text style={styles.ratingText}>You rated: </Text>
              <Text style={styles.rating}>{'⭐'.repeat(booking.rating)}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Bookings</Text>
        <Text style={styles.subtitle}>Manage your travel plans</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {bookingTabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.bookingsContainer} showsVerticalScrollIndicator={false}>
        {getCurrentBookings().length > 0 ? (
          <View style={styles.bookingsList}>
            {getCurrentBookings().map(renderBookingCard)}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No {activeTab.toLowerCase()} bookings</Text>
            <Text style={styles.emptySubtitle}>
              {activeTab === 'Upcoming' 
                ? "Start planning your next adventure!"
                : activeTab === 'Past'
                ? "Your completed trips will appear here"
                : "No cancelled bookings found"
              }
            </Text>
            {activeTab === 'Upcoming' && (
              <TouchableOpacity style={styles.exploreButton}>
                <Text style={styles.exploreButtonText}>Explore Destinations</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    marginRight: 8,
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#3B82F6',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  bookingsContainer: {
    flex: 1,
  },
  bookingsList: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  bookingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  bookingImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  bookingContent: {
    padding: 16,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  bookingType: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    marginRight: 12,
  },
  statusBadge: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  bookingName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  destination: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 4,
  },
  bookingDetails: {
    marginBottom: 12,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  dates: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 6,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  time: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 6,
  },
  bookingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookingRef: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  checkInButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  checkInText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  qrButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF8FF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  qrText: {
    color: '#3B82F6',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    color: '#6B7280',
  },
  rating: {
    fontSize: 12,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 100,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  exploreButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  exploreButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});