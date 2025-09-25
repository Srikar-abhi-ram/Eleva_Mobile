import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Dimensions,
  TouchableOpacity,
  Image,
  FlatList,
  ImageBackground
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../utils/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

// Weather forecast item component
const ForecastItem = ({ day, icon, temp, isActive, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        styles.forecastItem,
        isActive && styles.forecastItemActive
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[
        styles.forecastDay,
        isActive && styles.forecastDayActive
      ]}>
        {day}
      </Text>
      <Feather 
        name={icon} 
        size={24} 
        color={isActive ? '#fff' : '#666'} 
        style={styles.forecastIcon}
      />
      <Text style={[
        styles.forecastTemp,
        isActive && styles.forecastTempActive
      ]}>
        {temp}°
      </Text>
    </TouchableOpacity>
  );
};

// Outfit card component
const OutfitCard = ({ outfit, onPress }) => {
  const cardScale = useRef(new Animated.Value(0.95)).current;
  
  useEffect(() => {
    Animated.spring(cardScale, {
      toValue: 1,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, []);
  
  return (
    <Animated.View style={[
      styles.outfitCard,
      { transform: [{ scale: cardScale }] }
    ]}>
      <TouchableOpacity
        style={styles.outfitCardInner}
        onPress={onPress}
        activeOpacity={0.9}
      >
        <Image source={{ uri: outfit.image }} style={styles.outfitImage} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.outfitGradient}
        />
        <View style={styles.outfitInfo}>
          <Text style={styles.outfitName}>{outfit.name}</Text>
          <View style={styles.outfitTags}>
            {outfit.tags.map((tag, index) => (
              <View key={index} style={styles.outfitTag}>
                <Text style={styles.outfitTagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const WeatherOutfitScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const scrollY = useRef(new Animated.Value(0)).current;
  
  // Animation values
  const weatherCardOpacity = useRef(new Animated.Value(0)).current;
  const weatherCardTranslateY = useRef(new Animated.Value(50)).current;
  const outfitsOpacity = useRef(new Animated.Value(0)).current;
  
  // State
  const [location, setLocation] = useState('New York, NY');
  const [currentTemp, setCurrentTemp] = useState('72');
  const [weatherCondition, setWeatherCondition] = useState('Sunny');
  const [selectedDay, setSelectedDay] = useState(0);
  
  // Sample forecast data
  const forecastData = [
    { day: 'Today', icon: 'sun', temp: 72, condition: 'Sunny' },
    { day: 'Tue', icon: 'cloud', temp: 68, condition: 'Cloudy' },
    { day: 'Wed', icon: 'cloud-rain', temp: 65, condition: 'Rainy' },
    { day: 'Thu', icon: 'sun', temp: 70, condition: 'Sunny' },
    { day: 'Fri', icon: 'cloud-lightning', temp: 63, condition: 'Stormy' },
    { day: 'Sat', icon: 'cloud-drizzle', temp: 66, condition: 'Drizzle' },
    { day: 'Sun', icon: 'sun', temp: 74, condition: 'Sunny' },
  ];
  
  // Sample outfit recommendations
  const outfitRecommendations = {
    'Sunny': [
      {
        id: 's1',
        name: 'Summer Casual',
        image: 'https://api.a0.dev/assets/image?text=Summer%20Casual%20Outfit%20Sunny%20Weather&aspect=1:1&seed=sunny1',
        tags: ['Light', 'Casual', 'Breathable']
      },
      {
        id: 's2',
        name: 'Bright & Bold',
        image: 'https://api.a0.dev/assets/image?text=Bright%20Bold%20Outfit%20Sunny%20Weather&aspect=1:1&seed=sunny2',
        tags: ['Colorful', 'Statement', 'Trendy']
      },
      {
        id: 's3',
        name: 'Beach Ready',
        image: 'https://api.a0.dev/assets/image?text=Beach%20Ready%20Outfit%20Sunny%20Weather&aspect=1:1&seed=sunny3',
        tags: ['Relaxed', 'Vacation', 'Lightweight']
      },
    ],
    'Cloudy': [
      {
        id: 'c1',
        name: 'Layered Look',
        image: 'https://api.a0.dev/assets/image?text=Layered%20Look%20Outfit%20Cloudy%20Weather&aspect=1:1&seed=cloudy1',
        tags: ['Versatile', 'Layers', 'Comfortable']
      },
      {
        id: 'c2',
        name: 'Muted Tones',
        image: 'https://api.a0.dev/assets/image?text=Muted%20Tones%20Outfit%20Cloudy%20Weather&aspect=1:1&seed=cloudy2',
        tags: ['Neutral', 'Elegant', 'Sophisticated']
      },
    ],
    'Rainy': [
      {
        id: 'r1',
        name: 'Rain Ready',
        image: 'https://api.a0.dev/assets/image?text=Rain%20Ready%20Outfit%20Rainy%20Weather&aspect=1:1&seed=rainy1',
        tags: ['Waterproof', 'Practical', 'Stylish']
      },
      {
        id: 'r2',
        name: 'Indoor Chic',
        image: 'https://api.a0.dev/assets/image?text=Indoor%20Chic%20Outfit%20Rainy%20Weather&aspect=1:1&seed=rainy2',
        tags: ['Cozy', 'Elegant', 'Warm']
      },
    ],
    'Stormy': [
      {
        id: 'st1',
        name: 'Storm Proof',
        image: 'https://api.a0.dev/assets/image?text=Storm%20Proof%20Outfit%20Stormy%20Weather&aspect=1:1&seed=stormy1',
        tags: ['Durable', 'Protected', 'Functional']
      },
    ],
    'Drizzle': [
      {
        id: 'd1',
        name: 'Light Protection',
        image: 'https://api.a0.dev/assets/image?text=Light%20Protection%20Outfit%20Drizzle%20Weather&aspect=1:1&seed=drizzle1',
        tags: ['Light', 'Water-resistant', 'Casual']
      },
    ],
  };
  
  // Animation on mount
  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(weatherCardOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(weatherCardTranslateY, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(outfitsOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);
  
  // Update weather data when selected day changes
  useEffect(() => {
    const selectedForecast = forecastData[selectedDay];
    setCurrentTemp(selectedForecast.temp.toString());
    setWeatherCondition(selectedForecast.condition);
  }, [selectedDay]);
  
  // Header animation
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  
  // Get background gradient based on weather condition
  const getWeatherGradient = () => {
    switch (weatherCondition) {
      case 'Sunny':
        return ['#4DA0FF', '#5E7CE2'];
      case 'Cloudy':
        return ['#B0C4DE', '#708090'];
      case 'Rainy':
        return ['#6F8FAF', '#4682B4'];
      case 'Stormy':
        return ['#4A5568', '#2D3748'];
      case 'Drizzle':
        return ['#8EB1C7', '#607D8B'];
      default:
        return ['#4DA0FF', '#5E7CE2'];
    }
  };
  
  // Get weather icon based on condition
  const getWeatherIcon = () => {
    switch (weatherCondition) {
      case 'Sunny':
        return 'sun';
      case 'Cloudy':
        return 'cloud';
      case 'Rainy':
        return 'cloud-rain';
      case 'Stormy':
        return 'cloud-lightning';
      case 'Drizzle':
        return 'cloud-drizzle';
      default:
        return 'sun';
    }
  };
  
  // Get outfit recommendations based on weather condition
  const getOutfitRecommendations = () => {
    return outfitRecommendations[weatherCondition] || [];
  };
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background.default }]} edges={['top']}>
      {/* Animated Header */}
      <Animated.View style={[
        styles.header,
        { 
          backgroundColor: theme.background.card,
          opacity: headerOpacity,
          borderBottomColor: theme.border,
        }
      ]}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Feather name="arrow-left" size={24} color={theme.text.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text.primary }]}>Weather Outfits</Text>
        <TouchableOpacity style={styles.headerRight}>
          <Feather name="map-pin" size={20} color={theme.text.primary} />
        </TouchableOpacity>
      </Animated.View>
      
      <Animated.ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        {/* Top Header */}
        <View style={styles.topHeader}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Feather name="arrow-left" size={24} color={theme.text.primary} />
          </TouchableOpacity>
          <Text style={[styles.screenTitle, { color: theme.text.primary }]}>Weather Outfits</Text>
          <TouchableOpacity style={styles.locationButton}>
            <Feather name="map-pin" size={20} color={theme.text.primary} />
          </TouchableOpacity>
        </View>
        
        {/* Weather Card */}
        <Animated.View 
          style={[
            styles.weatherCardContainer,
            {
              opacity: weatherCardOpacity,
              transform: [{ translateY: weatherCardTranslateY }]
            }
          ]}
        >
          <LinearGradient
            colors={getWeatherGradient()}
            style={styles.weatherCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.weatherCardContent}>
              <View style={styles.weatherLocation}>
                <Feather name="map-pin" size={16} color="#fff" style={styles.locationIcon} />
                <Text style={styles.locationText}>{location}</Text>
              </View>
              
              <View style={styles.weatherMain}>
                <Feather name={getWeatherIcon()} size={64} color="#fff" style={styles.weatherIcon} />
                <View style={styles.tempContainer}>
                  <Text style={styles.tempText}>{currentTemp}°</Text>
                  <Text style={styles.conditionText}>{weatherCondition}</Text>
                </View>
              </View>
              
              <View style={styles.weatherDetails}>
                <View style={styles.weatherDetail}>
                  <Feather name="wind" size={16} color="#fff" />
                  <Text style={styles.weatherDetailText}>8 mph</Text>
                </View>
                <View style={styles.weatherDetail}>
                  <Feather name="droplet" size={16} color="#fff" />
                  <Text style={styles.weatherDetailText}>45%</Text>
                </View>
                <View style={styles.weatherDetail}>
                  <Feather name="thermometer" size={16} color="#fff" />
                  <Text style={styles.weatherDetailText}>Feels 74°</Text>
                </View>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>
        
        {/* Forecast */}
        <View style={styles.forecastContainer}>
          <Text style={[styles.sectionTitle, { color: theme.text.primary }]}>7-Day Forecast</Text>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.forecastScrollContent}
          >
            {forecastData.map((forecast, index) => (
              <ForecastItem
                key={index}
                day={forecast.day}
                icon={forecast.icon}
                temp={forecast.temp}
                isActive={selectedDay === index}
                onPress={() => setSelectedDay(index)}
              />
            ))}
          </ScrollView>
        </View>
        
        {/* Outfit Recommendations */}
        <Animated.View 
          style={[
            styles.outfitsContainer,
            { opacity: outfitsOpacity }
          ]}
        >
          <View style={styles.outfitsHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text.primary }]}>
              Recommended Outfits
            </Text>
            <Text style={[styles.outfitsSubtitle, { color: theme.text.secondary }]}>
              Based on {weatherCondition.toLowerCase()} weather
            </Text>
          </View>
          
          <View style={styles.outfitsGrid}>
            {getOutfitRecommendations().map((outfit) => (
              <OutfitCard
                key={outfit.id}
                outfit={outfit}
                onPress={() => {
                  // Navigate to outfit details or add to wardrobe
                }}
              />
            ))}
          </View>
          
          {getOutfitRecommendations().length === 0 && (
            <View style={styles.noOutfitsContainer}>
              <Feather name="alert-circle" size={48} color={theme.text.secondary} />
              <Text style={[styles.noOutfitsText, { color: theme.text.secondary }]}>
                No outfit recommendations available for this weather condition.
              </Text>
            </View>
          )}
        </Animated.View>
        
        {/* Weather Tips */}
        <View style={[styles.tipsContainer, { backgroundColor: theme.background.card, borderColor: theme.border }]}>
          <View style={styles.tipsHeader}>
            <Feather name="info" size={20} color={theme.primary} />
            <Text style={[styles.tipsTitle, { color: theme.text.primary }]}>
              Weather Fashion Tips
            </Text>
          </View>
          
          <Text style={[styles.tipsText, { color: theme.text.secondary }]}>
            {weatherCondition === 'Sunny' && 
              'Opt for lightweight, breathable fabrics like cotton and linen. Don\'t forget UV protection with sunglasses and a hat.'}
            {weatherCondition === 'Cloudy' && 
              'Layer your clothing for versatility as temperatures may fluctuate. Neutral colors work well with the muted lighting.'}
            {weatherCondition === 'Rainy' && 
              'Choose water-resistant fabrics and avoid suede or leather. A stylish raincoat and waterproof footwear are essential.'}
            {weatherCondition === 'Stormy' && 
              'Prioritize sturdy, waterproof outerwear and closed footwear. Avoid loose accessories that could be affected by wind.'}
            {weatherCondition === 'Drizzle' && 
              'Light water-resistant layers are perfect. Consider a trench coat or light jacket with water-repellent properties.'}
          </Text>
        </View>
        
        {/* Action Button */}
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: theme.primary }]}
          activeOpacity={0.8}
        >
          <Feather name="refresh-cw" size={20} color="#fff" style={styles.actionButtonIcon} />
          <Text style={styles.actionButtonText}>Update Weather</Text>
        </TouchableOpacity>
        
        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </Animated.ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    zIndex: 10,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  headerRight: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  locationButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  weatherCardContainer: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  weatherCard: {
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  weatherCardContent: {
    padding: 20,
  },
  weatherLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationIcon: {
    marginRight: 6,
  },
  locationText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  weatherMain: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  weatherIcon: {
    marginRight: 16,
  },
  tempContainer: {
    flex: 1,
  },
  tempText: {
    color: '#fff',
    fontSize: 48,
    fontWeight: 'bold',
  },
  conditionText: {
    color: '#fff',
    fontSize: 18,
    opacity: 0.9,
  },
  weatherDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
    paddingTop: 16,
  },
  weatherDetail: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherDetailText: {
    color: '#fff',
    marginLeft: 6,
    fontSize: 14,
  },
  forecastContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  forecastScrollContent: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  forecastItem: {
    width: 70,
    height: 100,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    padding: 8,
  },
  forecastItemActive: {
    backgroundColor: '#7F5AF0',
  },
  forecastDay: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    marginBottom: 8,
  },
  forecastDayActive: {
    color: '#fff',
  },
  forecastIcon: {
    marginBottom: 8,
  },
  forecastTemp: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  forecastTempActive: {
    color: '#fff',
  },
  outfitsContainer: {
    marginBottom: 24,
  },
  outfitsHeader: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  outfitsSubtitle: {
    fontSize: 14,
    marginTop: -8,
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  outfitsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  },
  outfitCard: {
    width: '50%',
    padding: 4,
    marginBottom: 8,
  },
  outfitCardInner: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  outfitImage: {
    width: '100%',
    height: 200,
  },
  outfitGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  outfitInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
  },
  outfitName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  outfitTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  outfitTag: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  outfitTagText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '500',
  },
  noOutfitsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  noOutfitsText: {
    textAlign: 'center',
    marginTop: 16,
    fontSize: 16,
  },
  tipsContainer: {
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  tipsText: {
    fontSize: 14,
    lineHeight: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    height: 50,
    borderRadius: 25,
    marginBottom: 16,
  },
  actionButtonIcon: {
    marginRight: 8,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 40,
  },
});

export default WeatherOutfitScreen;