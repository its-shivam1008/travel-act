import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  Image,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, MapPin, Star, Camera } from 'lucide-react-native';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

const popularDestinations = [
  {
    id: 1,
    name: 'Bali, Indonesia',
    image: 'https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg',
    rating: 4.8,
    packages: 245,
    vrAvailable: true
  },
  {
    id: 2,
    name: 'Paris, France',
    image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg',
    rating: 4.9,
    packages: 398,
    vrAvailable: true
  },
  {
    id: 3,
    name: 'Tokyo, Japan',
    image: 'https://images.pexels.com/photos/2614818/pexels-photo-2614818.jpeg',
    rating: 4.7,
    packages: 189,
    vrAvailable: true
  },
  {
    id: 4,
    name: 'Santorini, Greece',
    image: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg',
    rating: 4.8,
    packages: 156,
    vrAvailable: true
  }
];

const seasonalOffers = [
  {
    id: 1,
    title: 'Summer Paradise',
    subtitle: 'Beach destinations up to 40% off',
    image: 'https://images.pexels.com/photos/1680140/pexels-photo-1680140.jpeg',
    discount: '40% OFF'
  },
  {
    id: 2,
    title: 'Mountain Retreats',
    subtitle: 'Cozy mountain getaways',
    image: 'https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg',
    discount: '25% OFF'
  }
];

export default function HomeScreen() {
  const handleDestinationPress = (destination: any) => {
    router.push({
      pathname: '/destination/[id]' as any,
      params: { 
        id: destination.id,
        name: destination.name,
        image: destination.image,
        rating: destination.rating,
        packages: destination.packages
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Good morning! ✈️</Text>
          <Text style={styles.subtitle}>Where do you want to explore today?</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search size={20} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search destinations, hotels, activities..."
            placeholderTextColor="#9CA3AF"
          />
          <TouchableOpacity style={styles.vrButton}>
            <Camera size={20} color="#3B82F6" />
          </TouchableOpacity>
        </View>

        {/* VR Experience Banner */}
        <TouchableOpacity style={styles.vrBanner}>
          <Text style={styles.vrBannerTitle}>🥽 Try VR Preview</Text>
          <Text style={styles.vrBannerSubtitle}>Experience destinations before you travel</Text>
          <View style={styles.vrBadge}>
            <Text style={styles.vrBadgeText}>NEW</Text>
          </View>
        </TouchableOpacity>

        {/* Popular Destinations */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Destinations</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
          >
            {popularDestinations.map((destination) => (
              <TouchableOpacity 
                key={destination.id} 
                style={styles.destinationCard}
                onPress={() => handleDestinationPress(destination)}
              >
                <Image source={{ uri: destination.image }} style={styles.destinationImage} />
                {destination.vrAvailable && (
                  <View style={styles.vrIndicator}>
                    <Camera size={12} color="#FFFFFF" />
                    <Text style={styles.vrText}>VR</Text>
                  </View>
                )}
                <View style={styles.destinationInfo}>
                  <Text style={styles.destinationName}>{destination.name}</Text>
                  <View style={styles.destinationMeta}>
                    <View style={styles.ratingContainer}>
                      <Star size={12} color="#F59E0B" fill="#F59E0B" />
                      <Text style={styles.rating}>{destination.rating}</Text>
                    </View>
                    <Text style={styles.packages}>{destination.packages} packages</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Seasonal Offers */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Seasonal Offers</Text>
          {seasonalOffers.map((offer) => (
            <TouchableOpacity key={offer.id} style={styles.offerCard}>
              <Image source={{ uri: offer.image }} style={styles.offerImage} />
              <View style={styles.offerContent}>
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>{offer.discount}</Text>
                </View>
                <Text style={styles.offerTitle}>{offer.title}</Text>
                <Text style={styles.offerSubtitle}>{offer.subtitle}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.quickAction}>
              <View style={[styles.quickActionIcon, { backgroundColor: '#EBF8FF' }]}>
                <MapPin size={24} color="#3B82F6" />
              </View>
              <Text style={styles.quickActionText}>Hotels</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <View style={[styles.quickActionIcon, { backgroundColor: '#F0FDF4' }]}>
                <Text style={styles.quickActionEmoji}>✈️</Text>
              </View>
              <Text style={styles.quickActionText}>Flights</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <View style={[styles.quickActionIcon, { backgroundColor: '#FFF7ED' }]}>
                <Text style={styles.quickActionEmoji}>🎒</Text>
              </View>
              <Text style={styles.quickActionText}>Packages</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <View style={[styles.quickActionIcon, { backgroundColor: '#FEF2F2' }]}>
                <Text style={styles.quickActionEmoji}>🚗</Text>
              </View>
              <Text style={styles.quickActionText}>Transport</Text>
            </TouchableOpacity>
          </View>
        </View>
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
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '400',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    marginHorizontal: 20,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 24,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  vrButton: {
    padding: 8,
    backgroundColor: '#EBF8FF',
    borderRadius: 8,
  },
  vrBanner: {
    backgroundColor: '#1F2937',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    position: 'relative',
    overflow: 'hidden',
  },
  vrBannerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  vrBannerSubtitle: {
    fontSize: 14,
    color: '#D1D5DB',
  },
  vrBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#F97316',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  vrBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  seeAll: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '600',
  },
  horizontalScroll: {
    paddingLeft: 20,
  },
  destinationCard: {
    width: 200,
    marginRight: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  destinationImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  vrIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  vrText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 2,
  },
  destinationInfo: {
    padding: 12,
  },
  destinationName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  destinationMeta: {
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
    fontSize: 12,
    fontWeight: '500',
    color: '#374151',
  },
  packages: {
    fontSize: 12,
    color: '#6B7280',
  },
  offerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  offerImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  offerContent: {
    padding: 16,
    position: 'relative',
  },
  discountBadge: {
    position: 'absolute',
    top: -60,
    right: 16,
    backgroundColor: '#DC2626',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  offerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  offerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
  },
  quickAction: {
    alignItems: 'center',
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionEmoji: {
    fontSize: 24,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#374151',
  },
});