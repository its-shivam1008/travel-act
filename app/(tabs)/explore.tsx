import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Filter, Camera, Star, MapPin } from 'lucide-react-native';

const categories = [
  { id: 1, name: 'All', active: true },
  { id: 2, name: 'Beach', active: false },
  { id: 3, name: 'Mountain', active: false },
  { id: 4, name: 'City', active: false },
  { id: 5, name: 'Adventure', active: false },
];

const destinations = [
  {
    id: 1,
    name: 'Maldives',
    location: 'Indian Ocean',
    image: 'https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg',
    rating: 4.9,
    price: 2499,
    category: 'beach',
    vrAvailable: true,
    description: 'Crystal clear waters and luxury resorts'
  },
  {
    id: 2,
    name: 'Swiss Alps',
    location: 'Switzerland',
    image: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg',
    rating: 4.8,
    price: 1899,
    category: 'mountain',
    vrAvailable: true,
    description: 'Breathtaking mountain peaks and scenic railways'
  },
  {
    id: 3,
    name: 'New York City',
    location: 'United States',
    image: 'https://images.pexels.com/photos/290386/pexels-photo-290386.jpeg',
    rating: 4.7,
    price: 1299,
    category: 'city',
    vrAvailable: true,
    description: 'The city that never sleeps'
  },
  {
    id: 4,
    name: 'Iceland',
    location: 'Nordic Region',
    image: 'https://images.pexels.com/photos/1320686/pexels-photo-1320686.jpeg',
    rating: 4.8,
    price: 2199,
    category: 'adventure',
    vrAvailable: true,
    description: 'Northern lights and dramatic landscapes'
  },
  {
    id: 5,
    name: 'Santorini',
    location: 'Greece',
    image: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg',
    rating: 4.8,
    price: 1799,
    category: 'beach',
    vrAvailable: true,
    description: 'Iconic white buildings and stunning sunsets'
  },
  {
    id: 6,
    name: 'Kyoto',
    location: 'Japan',
    image: 'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg',
    rating: 4.9,
    price: 1599,
    category: 'city',
    vrAvailable: true,
    description: 'Ancient temples and traditional culture'
  }
];

export default function ExploreScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [filteredDestinations, setFilteredDestinations] = useState(destinations);

  const handleCategoryPress = (category: string) => {
    setActiveCategory(category);
    if (category === 'All') {
      setFilteredDestinations(destinations);
    } else {
      setFilteredDestinations(
        destinations.filter(dest => 
          dest.category.toLowerCase() === category.toLowerCase()
        )
      );
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredDestinations(destinations);
    } else {
      setFilteredDestinations(
        destinations.filter(dest =>
          dest.name.toLowerCase().includes(query.toLowerCase()) ||
          dest.location.toLowerCase().includes(query.toLowerCase())
        )
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore Destinations</Text>
        <Text style={styles.subtitle}>Discover amazing places with VR preview</Text>
      </View>

      {/* Search and Filter */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Search size={20} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search destinations..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color="#3B82F6" />
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryChip,
              activeCategory === category.name && styles.activeCategoryChip
            ]}
            onPress={() => handleCategoryPress(category.name)}
          >
            <Text style={[
              styles.categoryText,
              activeCategory === category.name && styles.activeCategoryText
            ]}>
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Results Count */}
      <Text style={styles.resultsCount}>
        Found {filteredDestinations.length} destinations
      </Text>

      {/* Destinations Grid */}
      <ScrollView showsVerticalScrollIndicator={false} style={styles.destinationsContainer}>
        <View style={styles.destinationsGrid}>
          {filteredDestinations.map((destination) => (
            <TouchableOpacity key={destination.id} style={styles.destinationCard}>
              <View style={styles.imageContainer}>
                <Image source={{ uri: destination.image }} style={styles.destinationImage} />
                {destination.vrAvailable && (
                  <View style={styles.vrBadge}>
                    <Camera size={12} color="#FFFFFF" />
                    <Text style={styles.vrBadgeText}>VR</Text>
                  </View>
                )}
                <TouchableOpacity style={styles.wishlistButton}>
                  <Text style={styles.heartIcon}>♡</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.cardContent}>
                <View style={styles.locationRow}>
                  <MapPin size={12} color="#6B7280" />
                  <Text style={styles.location}>{destination.location}</Text>
                </View>
                
                <Text style={styles.destinationName}>{destination.name}</Text>
                <Text style={styles.description}>{destination.description}</Text>
                
                <View style={styles.cardFooter}>
                  <View style={styles.ratingContainer}>
                    <Star size={14} color="#F59E0B" fill="#F59E0B" />
                    <Text style={styles.rating}>{destination.rating}</Text>
                  </View>
                  <View style={styles.priceContainer}>
                    <Text style={styles.priceLabel}>from</Text>
                    <Text style={styles.price}>${destination.price}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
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
  searchSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 12,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  filterButton: {
    padding: 12,
    backgroundColor: '#EBF8FF',
    borderRadius: 12,
  },
  categoriesContainer: {
    marginBottom: 20,
  },
  categoriesContent: {
    paddingHorizontal: 20,
  },
  categoryChip: {
    backgroundColor: '#F9FAFB',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
  },
  activeCategoryChip: {
    backgroundColor: '#3B82F6',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeCategoryText: {
    color: '#FFFFFF',
  },
  resultsCount: {
    fontSize: 14,
    color: '#6B7280',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  destinationsContainer: {
    flex: 1,
  },
  destinationsGrid: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  destinationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
  },
  destinationImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  vrBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  vrBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 4,
  },
  wishlistButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartIcon: {
    fontSize: 18,
    color: '#6B7280',
  },
  cardContent: {
    padding: 16,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  location: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  destinationName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
    lineHeight: 20,
  },
  cardFooter: {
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
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  priceLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3B82F6',
  },
});