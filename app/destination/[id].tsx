import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { 
  ArrowLeft, 
  Heart, 
  Share, 
  Star, 
  MapPin, 
  Camera,
  Play,
  Hotel,
  Plane,
  Calendar,
  Users
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

const vrHotspots = [
  { id: 1, name: 'Beach Resort', x: 0.3, y: 0.6, type: 'hotel' },
  { id: 2, name: 'Temple Visit', x: 0.7, y: 0.4, type: 'activity' },
  { id: 3, name: 'Sunset Point', x: 0.5, y: 0.3, type: 'landmark' },
  { id: 4, name: 'Local Market', x: 0.2, y: 0.8, type: 'activity' },
];

const hotelOptions = [
  {
    id: 1,
    name: 'Grand Resort & Spa',
    image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg',
    rating: 4.8,
    price: 299,
    amenities: ['Pool', 'Spa', 'Beach Access'],
    vrAvailable: true
  },
  {
    id: 2,
    name: 'Boutique Villa',
    image: 'https://images.pexels.com/photos/1268855/pexels-photo-1268855.jpeg',
    rating: 4.9,
    price: 459,
    amenities: ['Private Pool', 'Butler', 'Ocean View'],
    vrAvailable: true
  }
];

const activities = [
  {
    id: 1,
    name: 'Temple & Culture Tour',
    image: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg',
    duration: '6 hours',
    price: 89,
    rating: 4.7
  },
  {
    id: 2,
    name: 'Sunset Beach Experience',
    image: 'https://images.pexels.com/photos/1680140/pexels-photo-1680140.jpeg',
    duration: '3 hours',
    price: 65,
    rating: 4.9
  }
];

export default function DestinationScreen() {
  const params = useLocalSearchParams();
  const [activeTab, setActiveTab] = useState('Overview');
  const [isLiked, setIsLiked] = useState(false);

  const tabs = ['Overview', 'Hotels', 'Activities', 'Packages'];

  const renderVRPreview = () => (
    <View style={styles.vrContainer}>
      <Image 
        source={{ uri: params.image as string }} 
        style={styles.vrImage}
      />
      <View style={styles.vrOverlay}>
        <TouchableOpacity style={styles.vrPlayButton}>
          <Play size={32} color="#FFFFFF" fill="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.vrTitle}>360° VR Preview</Text>
      </View>
      
      {/* VR Hotspots */}
      {vrHotspots.map((hotspot) => (
        <TouchableOpacity 
          key={hotspot.id}
          style={[
            styles.vrHotspot,
            {
              left: hotspot.x * width - 12,
              top: hotspot.y * 200 + 60,
            }
          ]}
        >
          <View style={styles.hotspotPulse} />
          <View style={styles.hotspotDot} />
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderOverview = () => (
    <View style={styles.tabContent}>
      <Text style={styles.description}>
        {params.name} is a stunning destination offering pristine beaches, 
        rich culture, and unforgettable experiences. With {params.packages} packages 
        available, you'll find the perfect way to explore this amazing location.
      </Text>
      
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>What makes it special</Text>
        <View style={styles.featuresList}>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>🏖️</Text>
            <Text style={styles.featureText}>Beautiful beaches</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>🏛️</Text>
            <Text style={styles.featureText}>Rich cultural heritage</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>🍜</Text>
            <Text style={styles.featureText}>Amazing local cuisine</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>🌅</Text>
            <Text style={styles.featureText}>Spectacular sunsets</Text>
          </View>
        </View>
      </View>
    </View>
  );

  const renderHotels = () => (
    <View style={styles.tabContent}>
      {hotelOptions.map((hotel) => (
        <TouchableOpacity key={hotel.id} style={styles.hotelCard}>
          <Image source={{ uri: hotel.image }} style={styles.hotelImage} />
          {hotel.vrAvailable && (
            <View style={styles.vrBadge}>
              <Camera size={12} color="#FFFFFF" />
              <Text style={styles.vrBadgeText}>VR</Text>
            </View>
          )}
          
          <View style={styles.hotelInfo}>
            <Text style={styles.hotelName}>{hotel.name}</Text>
            <View style={styles.hotelMeta}>
              <View style={styles.ratingContainer}>
                <Star size={14} color="#F59E0B" fill="#F59E0B" />
                <Text style={styles.rating}>{hotel.rating}</Text>
              </View>
              <Text style={styles.hotelPrice}>${hotel.price}/night</Text>
            </View>
            <View style={styles.amenitiesContainer}>
              {hotel.amenities.map((amenity, index) => (
                <Text key={index} style={styles.amenity}>{amenity}</Text>
              ))}
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderActivities = () => (
    <View style={styles.tabContent}>
      {activities.map((activity) => (
        <TouchableOpacity key={activity.id} style={styles.activityCard}>
          <Image source={{ uri: activity.image }} style={styles.activityImage} />
          <View style={styles.activityInfo}>
            <Text style={styles.activityName}>{activity.name}</Text>
            <View style={styles.activityMeta}>
              <Text style={styles.duration}>⏱️ {activity.duration}</Text>
              <View style={styles.ratingContainer}>
                <Star size={12} color="#F59E0B" fill="#F59E0B" />
                <Text style={styles.activityRating}>{activity.rating}</Text>
              </View>
            </View>
            <Text style={styles.activityPrice}>From ${activity.price}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Overview':
        return renderOverview();
      case 'Hotels':
        return renderHotels();
      case 'Activities':
        return renderActivities();
      case 'Packages':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.comingSoon}>Package deals coming soon! 🎒</Text>
          </View>
        );
      default:
        return renderOverview();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <ArrowLeft size={24} color="#1F2937" />
          </TouchableOpacity>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Share size={20} color="#1F2937" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => setIsLiked(!isLiked)}
            >
              <Heart 
                size={20} 
                color={isLiked ? "#DC2626" : "#1F2937"}
                fill={isLiked ? "#DC2626" : "transparent"}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* VR Preview Section */}
        {renderVRPreview()}

        {/* Destination Info */}
        <View style={styles.infoSection}>
          <Text style={styles.destinationName}>{params.name}</Text>
          <View style={styles.metaRow}>
            <View style={styles.ratingContainer}>
              <Star size={16} color="#F59E0B" fill="#F59E0B" />
              <Text style={styles.rating}>{params.rating}</Text>
            </View>
            <Text style={styles.packages}>{params.packages} packages available</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsContent}
          >
            {tabs.map((tab) => (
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
          </ScrollView>
        </View>

        {/* Tab Content */}
        {renderTabContent()}
      </ScrollView>

      {/* Floating Action Buttons */}
      <View style={styles.floatingButtons}>
        <TouchableOpacity style={styles.primaryButton}>
          <Hotel size={20} color="#FFFFFF" />
          <Text style={styles.buttonText}>Book Hotel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton}>
          <Plane size={20} color="#3B82F6" />
          <Text style={styles.secondaryButtonText}>Find Flights</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  backButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
  },
  actionButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  vrContainer: {
    position: 'relative',
    height: 300,
  },
  vrImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  vrOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  vrPlayButton: {
    backgroundColor: 'rgba(59, 130, 246, 0.8)',
    borderRadius: 40,
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  vrTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  vrHotspot: {
    position: 'absolute',
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hotspotPulse: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(59, 130, 246, 0.3)',
    transform: [{ scale: 2 }],
  },
  hotspotDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#3B82F6',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  infoSection: {
    padding: 20,
  },
  destinationName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    marginLeft: 4,
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
  },
  packages: {
    fontSize: 14,
    color: '#6B7280',
  },
  tabsContainer: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  tabsContent: {
    paddingHorizontal: 20,
  },
  tab: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginRight: 8,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#3B82F6',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeTabText: {
    color: '#3B82F6',
  },
  tabContent: {
    padding: 20,
    paddingBottom: 120,
  },
  description: {
    fontSize: 16,
    color: '#4B5563',
    lineHeight: 24,
    marginBottom: 24,
  },
  featuresSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  featuresList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  feature: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 8,
  },
  featureIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
  },
  hotelCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  hotelImage: {
    width: '100%',
    height: 160,
    resizeMode: 'cover',
  },
  vrBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  vrBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 2,
  },
  hotelInfo: {
    padding: 16,
  },
  hotelName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  hotelMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  hotelPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3B82F6',
  },
  amenitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  amenity: {
    backgroundColor: '#F3F4F6',
    color: '#6B7280',
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 4,
  },
  activityCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  activityImage: {
    width: 120,
    height: 120,
    resizeMode: 'cover',
  },
  activityInfo: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  activityName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  activityMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  duration: {
    fontSize: 12,
    color: '#6B7280',
  },
  activityRating: {
    marginLeft: 4,
    fontSize: 12,
    color: '#374151',
  },
  activityPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3B82F6',
  },
  comingSoon: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 40,
  },
  floatingButtons: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#3B82F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  secondaryButtonText: {
    color: '#3B82F6',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});