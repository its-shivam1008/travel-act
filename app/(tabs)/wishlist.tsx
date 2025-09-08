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
import { Heart, Share, Camera, Star, MapPin } from 'lucide-react-native';

const wishlistItems = [
  {
    id: 1,
    name: 'Maldives Paradise Resort',
    location: 'Maldives',
    type: 'Resort',
    image: 'https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg',
    rating: 4.9,
    price: 2499,
    originalPrice: 3199,
    discount: 22,
    vrAvailable: true,
    saved: '2 days ago',
    description: 'Overwater villas with pristine lagoon views'
  },
  {
    id: 2,
    name: 'Swiss Alpine Adventure',
    location: 'Switzerland',
    type: 'Package',
    image: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg',
    rating: 4.8,
    price: 1899,
    originalPrice: 2299,
    discount: 17,
    vrAvailable: true,
    saved: '1 week ago',
    description: '7-day mountain hiking and scenic train journey'
  },
  {
    id: 3,
    name: 'Tokyo Cultural Experience',
    location: 'Japan',
    type: 'Package',
    image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg',
    rating: 4.9,
    price: 1599,
    vrAvailable: true,
    saved: '3 days ago',
    description: 'Traditional temples, modern city, and authentic cuisine'
  },
  {
    id: 4,
    name: 'Santorini Sunset Villa',
    location: 'Greece',
    type: 'Hotel',
    image: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg',
    rating: 4.8,
    price: 1799,
    originalPrice: 2199,
    discount: 18,
    vrAvailable: true,
    saved: '5 days ago',
    description: 'Cliffside villa with infinity pool and sunset views'
  },
  {
    id: 5,
    name: 'Bali Temple & Beach Tour',
    location: 'Indonesia',
    type: 'Activity',
    image: 'https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg',
    rating: 4.7,
    price: 299,
    vrAvailable: false,
    saved: '1 day ago',
    description: 'Full-day cultural and beach exploration'
  }
];

export default function WishlistScreen() {
  const [favorites, setFavorites] = useState(wishlistItems);

  const removeFromWishlist = (id: number) => {
    setFavorites(favorites.filter(item => item.id !== id));
  };

  const renderWishlistItem = (item: any) => (
    <TouchableOpacity key={item.id} style={styles.wishlistCard}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.itemImage} />
        {item.vrAvailable && (
          <View style={styles.vrBadge}>
            <Camera size={12} color="#FFFFFF" />
            <Text style={styles.vrText}>VR</Text>
          </View>
        )}
        {item.discount && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{item.discount}% OFF</Text>
          </View>
        )}
        <TouchableOpacity 
          style={styles.heartButton}
          onPress={() => removeFromWishlist(item.id)}
        >
          <Heart size={20} color="#DC2626" fill="#DC2626" />
        </TouchableOpacity>
      </View>

      <View style={styles.itemContent}>
        <View style={styles.itemHeader}>
          <View style={styles.typeContainer}>
            <Text style={styles.itemType}>{item.type}</Text>
            <View style={styles.locationRow}>
              <MapPin size={12} color="#6B7280" />
              <Text style={styles.location}>{item.location}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.shareButton}>
            <Share size={16} color="#6B7280" />
          </TouchableOpacity>
        </View>

        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>

        <View style={styles.ratingRow}>
          <Star size={14} color="#F59E0B" fill="#F59E0B" />
          <Text style={styles.rating}>{item.rating}</Text>
          <Text style={styles.savedTime}>• Saved {item.saved}</Text>
        </View>

        <View style={styles.priceRow}>
          <View style={styles.priceContainer}>
            {item.originalPrice && (
              <Text style={styles.originalPrice}>${item.originalPrice}</Text>
            )}
            <Text style={styles.currentPrice}>${item.price}</Text>
          </View>
          <TouchableOpacity style={styles.bookButton}>
            <Text style={styles.bookButtonText}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Wishlist</Text>
        <Text style={styles.subtitle}>{favorites.length} saved destinations</Text>
      </View>

      {favorites.length > 0 ? (
        <ScrollView style={styles.wishlistContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.wishlistList}>
            {favorites.map(renderWishlistItem)}
          </View>
          
          {/* Price Alert Banner */}
          <View style={styles.priceAlertBanner}>
            <Text style={styles.alertTitle}>💰 Price Drop Alert!</Text>
            <Text style={styles.alertSubtitle}>
              Get notified when prices drop on your saved items
            </Text>
            <TouchableOpacity style={styles.alertButton}>
              <Text style={styles.alertButtonText}>Enable Alerts</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>💝</Text>
          <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
          <Text style={styles.emptySubtitle}>
            Start exploring and save your favorite destinations, hotels, and experiences
          </Text>
          <TouchableOpacity style={styles.exploreButton}>
            <Text style={styles.exploreButtonText}>Explore Destinations</Text>
          </TouchableOpacity>
        </View>
      )}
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
  wishlistContainer: {
    flex: 1,
  },
  wishlistList: {
    paddingHorizontal: 20,
  },
  wishlistCard: {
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
  itemImage: {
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
  vrText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 4,
  },
  discountBadge: {
    position: 'absolute',
    top: 12,
    right: 60,
    backgroundColor: '#DC2626',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  heartButton: {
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
  itemContent: {
    padding: 16,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  typeContainer: {
    flex: 1,
  },
  itemType: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  location: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 2,
  },
  shareButton: {
    padding: 8,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  rating: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  savedTime: {
    fontSize: 12,
    color: '#9CA3AF',
    marginLeft: 8,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  originalPrice: {
    fontSize: 14,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  currentPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: '#3B82F6',
  },
  bookButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  priceAlertBanner: {
    backgroundColor: '#FFF7ED',
    marginHorizontal: 20,
    marginVertical: 20,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#FBBF24',
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#92400E',
    marginBottom: 4,
  },
  alertSubtitle: {
    fontSize: 14,
    color: '#A16207',
    marginBottom: 12,
    lineHeight: 20,
  },
  alertButton: {
    backgroundColor: '#F59E0B',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  alertButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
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