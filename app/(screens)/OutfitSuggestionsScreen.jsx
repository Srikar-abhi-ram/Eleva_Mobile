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
  TextInput,
  FlatList
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../utils/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { PanGestureHandler, State } from 'react-native-gesture-handler';

const { width, height } = Dimensions.get('window');

// Outfit card component for swipeable cards
const OutfitCard = ({ outfit, index, totalCards, onLike, onDislike, isActive }) => {
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.9)).current;
  const likeOpacity = useRef(new Animated.Value(0)).current;
  const dislikeOpacity = useRef(new Animated.Value(0)).current;
  
  // Calculate card position based on index
  useEffect(() => {
    Animated.spring(scale, {
      toValue: isActive ? 1 : 0.9 - (0.05 * (totalCards - index - 1)),
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, [isActive, index]);
  
  // Handle gesture state change
  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX, translationY: translateY } }],
    { useNativeDriver: true }
  );
  
  const onHandlerStateChange = (event) => {
    if (event.nativeEvent.oldState === State.ACTIVE) {
      const { translationX } = event.nativeEvent;
      
      // Determine if swipe was far enough for action
      if (translationX > 120) {
        // Swiped right - like
        Animated.timing(translateX, {
          toValue: width + 100,
          duration: 300,
          useNativeDriver: true,
        }).start(() => {
          onLike(outfit);
        });
      } else if (translationX < -120) {
        // Swiped left - dislike
        Animated.timing(translateX, {
          toValue: -width - 100,
          duration: 300,
          useNativeDriver: true,
        }).start(() => {
          onDislike(outfit);
        });
      } else {
        // Return to center
        Animated.parallel([
          Animated.spring(translateX, {
            toValue: 0,
            friction: 5,
            tension: 40,
            useNativeDriver: true,
          }),
          Animated.spring(translateY, {
            toValue: 0,
            friction: 5,
            tension: 40,
            useNativeDriver: true,
          }),
          Animated.spring(rotate, {
            toValue: 0,
            friction: 5,
            tension: 40,
            useNativeDriver: true,
          }),
          Animated.timing(likeOpacity, {
            toValue: 0,
            duration: 150,
            useNativeDriver: true,
          }),
          Animated.timing(dislikeOpacity, {
            toValue: 0,
            duration: 150,
            useNativeDriver: true,
          }),
        ]).start();
      }
    }
  };
  
  // Calculate rotation based on swipe
  const rotateInterpolate = translateX.interpolate({
    inputRange: [-width / 2, 0, width / 2],
    outputRange: ['-10deg', '0deg', '10deg'],
    extrapolate: 'clamp',
  });
  
  // Calculate like/dislike opacity based on swipe
  useEffect(() => {
    const likeSubscription = translateX.addListener(({ value }) => {
      if (value > 20) {
        likeOpacity.setValue(Math.min(value / 100, 1));
        dislikeOpacity.setValue(0);
      } else if (value < -20) {
        dislikeOpacity.setValue(Math.min(-value / 100, 1));
        likeOpacity.setValue(0);
      } else {
        likeOpacity.setValue(0);
        dislikeOpacity.setValue(0);
      }
    });
    
    return () => {
      translateX.removeListener(likeSubscription);
    };
  }, []);
  
  // Calculate card position and style
  const cardStyle = {
    transform: [
      { translateX },
      { translateY },
      { rotate: rotateInterpolate },
      { scale },
    ],
    zIndex: totalCards - index,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    opacity: isActive ? 1 : 0.7,
  };
  
  return (
    <GestureHandlerRootView 
      onGestureEvent={onGestureEvent}
      onHandlerStateChange={onHandlerStateChange}
      enabled={isActive}
    >
      <Animated.View style={[styles.outfitCard, cardStyle]}>
        <Image source={{ uri: outfit.image }} style={styles.outfitImage} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.outfitGradient}
        />
        
        {/* Like/Dislike Indicators */}
        <Animated.View style={[styles.actionIndicator, styles.likeIndicator, { opacity: likeOpacity }]}>
          <Feather name="heart" size={32} color="#2CB67D" />
          <Text style={styles.actionIndicatorText}>LIKE</Text>
        </Animated.View>
        
        <Animated.View style={[styles.actionIndicator, styles.dislikeIndicator, { opacity: dislikeOpacity }]}>
          <Feather name="x" size={32} color="#FF8E3C" />
          <Text style={[styles.actionIndicatorText, styles.dislikeText]}>NOPE</Text>
        </Animated.View>
        
        {/* Outfit Info */}
        <View style={styles.outfitInfo}>
          <Text style={styles.outfitName}>{outfit.name}</Text>
          <Text style={styles.outfitDescription}>{outfit.description}</Text>
          
          <View style={styles.outfitTags}>
            {outfit.tags.map((tag, index) => (
              <View key={index} style={styles.outfitTag}>
                <Text style={styles.outfitTagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </Animated.View>
    </GestureHandlerRootView >
  );
};

// Style filter button component
const StyleFilterButton = ({ title, isActive, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        styles.styleFilterButton,
        isActive && styles.styleFilterButtonActive
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[
        styles.styleFilterText,
        isActive && styles.styleFilterTextActive
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

// Saved outfit item component
const SavedOutfitItem = ({ outfit, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.savedOutfitItem}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <Image source={{ uri: outfit.image }} style={styles.savedOutfitImage} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.7)']}
        style={styles.savedOutfitGradient}
      />
      <View style={styles.savedOutfitInfo}>
        <Text style={styles.savedOutfitName} numberOfLines={1}>{outfit.name}</Text>
      </View>
    </TouchableOpacity>
  );
};

const OutfitSuggestionsScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const scrollY = useRef(new Animated.Value(0)).current;
  
  // Animation values
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  
  // State
  const [activeStyleFilter, setActiveStyleFilter] = useState('all');
  const [outfits, setOutfits] = useState([]);
  const [savedOutfits, setSavedOutfits] = useState([]);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  // Style filters
  const styleFilters = [
    { id: 'all', name: 'All Styles' },
    { id: 'casual', name: 'Casual' },
    { id: 'formal', name: 'Formal' },
    { id: 'streetwear', name: 'Streetwear' },
    { id: 'vintage', name: 'Vintage' },
    { id: 'minimalist', name: 'Minimalist' },
  ];
  
  // Sample outfit data
  const outfitData = [
    {
      id: 'o1',
      name: 'Summer Casual',
      description: 'Perfect for warm days and casual outings.',
      image: 'https://api.a0.dev/assets/image?text=Summer%20Casual%20Outfit%20Fashion%20Style&aspect=1:1&seed=outfit1',
      tags: ['Casual', 'Summer', 'Comfortable'],
      style: 'casual'
    },
    {
      id: 'o2',
      name: 'Business Chic',
      description: 'Professional look with a modern twist.',
      image: 'https://api.a0.dev/assets/image?text=Business%20Chic%20Outfit%20Fashion%20Style&aspect=1:1&seed=outfit2',
      tags: ['Formal', 'Office', 'Professional'],
      style: 'formal'
    },
    {
      id: 'o3',
      name: 'Urban Explorer',
      description: 'Street style with attitude and comfort.',
      image: 'https://api.a0.dev/assets/image?text=Urban%20Explorer%20Outfit%20Fashion%20Style&aspect=1:1&seed=outfit3',
      tags: ['Streetwear', 'Urban', 'Trendy'],
      style: 'streetwear'
    },
    {
      id: 'o4',
      name: 'Retro Vibes',
      description: 'Classic looks from the past with modern sensibility.',
      image: 'https://api.a0.dev/assets/image?text=Retro%20Vibes%20Outfit%20Fashion%20Style&aspect=1:1&seed=outfit4',
      tags: ['Vintage', 'Retro', 'Classic'],
      style: 'vintage'
    },
    {
      id: 'o5',
      name: 'Clean Lines',
      description: 'Simple, elegant, and timeless aesthetic.',
      image: 'https://api.a0.dev/assets/image?text=Clean%20Lines%20Outfit%20Fashion%20Style&aspect=1:1&seed=outfit5',
      tags: ['Minimalist', 'Clean', 'Modern'],
      style: 'minimalist'
    },
  ];
  
  // Load outfits based on filter
  useEffect(() => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (activeStyleFilter === 'all') {
        setOutfits(outfitData);
      } else {
        setOutfits(outfitData.filter(outfit => outfit.style === activeStyleFilter));
      }
      setActiveCardIndex(0);
      setIsLoading(false);
    }, 500);
  }, [activeStyleFilter]);
  
  // Handle like action
  const handleLike = (outfit) => {
    // Add to saved outfits if not already saved
    if (!savedOutfits.some(saved => saved.id === outfit.id)) {
      setSavedOutfits(prev => [outfit, ...prev]);
    }
    
    // Move to next card
    setActiveCardIndex(prev => Math.min(prev + 1, outfits.length - 1));
  };
  
  // Handle dislike action
  const handleDislike = () => {
    // Move to next card
    setActiveCardIndex(prev => Math.min(prev + 1, outfits.length - 1));
  };
  
  // Handle manual like/dislike button press
  const handleActionButtonPress = (action) => {
    if (outfits.length === 0 || activeCardIndex >= outfits.length) return;
    
    if (action === 'like') {
      handleLike(outfits[activeCardIndex]);
    } else {
      handleDislike();
    }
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
        <Text style={[styles.headerTitle, { color: theme.text.primary }]}>AI Outfit Suggestions</Text>
        <TouchableOpacity style={styles.headerRight}>
          <Feather name="sliders" size={20} color={theme.text.primary} />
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
          <Text style={[styles.screenTitle, { color: theme.text.primary }]}>AI Outfit Suggestions</Text>
          <TouchableOpacity style={styles.filterButton}>
            <Feather name="sliders" size={20} color={theme.text.primary} />
          </TouchableOpacity>
        </View>
        
        {/* Description */}
        <Text style={[styles.description, { color: theme.text.secondary }]}>
          Swipe right to save outfits you like, or left to skip. Our AI learns your style preferences over time.
        </Text>
        
        {/* Style Filters */}
        <View style={styles.styleFiltersContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.styleFiltersScrollContent}
          >
            {styleFilters.map((filter) => (
              <StyleFilterButton
                key={filter.id}
                title={filter.name}
                isActive={activeStyleFilter === filter.id}
                onPress={() => setActiveStyleFilter(filter.id)}
              />
            ))}
          </ScrollView>
        </View>
        
        {/* Outfit Cards Stack */}
        <View style={styles.outfitCardsContainer}>
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <Feather name="loader" size={32} color={theme.primary} style={styles.loadingIcon} />
              <Text style={[styles.loadingText, { color: theme.text.secondary }]}>
                Finding perfect outfits for you...
              </Text>
            </View>
          ) : outfits.length === 0 ? (
            <View style={styles.noOutfitsContainer}>
              <Feather name="alert-circle" size={48} color={theme.text.secondary} />
              <Text style={[styles.noOutfitsText, { color: theme.text.secondary }]}>
                No outfit suggestions available for this style.
              </Text>
              <TouchableOpacity 
                style={[styles.tryAgainButton, { backgroundColor: theme.primary }]}
                onPress={() => setActiveStyleFilter('all')}
              >
                <Text style={styles.tryAgainButtonText}>Try All Styles</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              {outfits.map((outfit, index) => (
                <OutfitCard
                  key={outfit.id}
                  outfit={outfit}
                  index={index}
                  totalCards={outfits.length}
                  onLike={handleLike}
                  onDislike={handleDislike}
                  isActive={index === activeCardIndex}
                />
              ))}
              
              {/* Action Buttons */}
              <View style={styles.actionButtonsContainer}>
                <TouchableOpacity 
                  style={[styles.actionButton, styles.dislikeButton]}
                  onPress={() => handleActionButtonPress('dislike')}
                  disabled={activeCardIndex >= outfits.length}
                >
                  <Feather name="x" size={24} color="#FF8E3C" />
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.actionButton, styles.likeButton]}
                  onPress={() => handleActionButtonPress('like')}
                  disabled={activeCardIndex >= outfits.length}
                >
                  <Feather name="heart" size={24} color="#2CB67D" />
                </TouchableOpacity>
              </View>
              
              {activeCardIndex >= outfits.length && (
                <View style={styles.noMoreCardsContainer}>
                  <Text style={[styles.noMoreCardsText, { color: theme.text.primary }]}>
                    You've seen all outfits!
                  </Text>
                  <TouchableOpacity 
                    style={[styles.refreshButton, { backgroundColor: theme.primary }]}
                    onPress={() => setActiveCardIndex(0)}
                  >
                    <Feather name="refresh-cw" size={16} color="#fff" style={styles.refreshButtonIcon} />
                    <Text style={styles.refreshButtonText}>See Again</Text>
                  </TouchableOpacity>
                </View>
              )}
            </>
          )}
        </View>
        
        {/* Saved Outfits */}
        <View style={styles.savedOutfitsContainer}>
          <View style={styles.savedOutfitsHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text.primary }]}>
              Saved Outfits
            </Text>
            {savedOutfits.length > 0 && (
              <TouchableOpacity>
                <Text style={[styles.viewAllText, { color: theme.primary }]}>View All</Text>
              </TouchableOpacity>
            )}
          </View>
          
          {savedOutfits.length === 0 ? (
            <View style={[styles.noSavedOutfitsContainer, { borderColor: theme.border }]}>
              <Feather name="heart" size={32} color={theme.text.secondary} />
              <Text style={[styles.noSavedOutfitsText, { color: theme.text.secondary }]}>
                Swipe right on outfits you like to save them here.
              </Text>
            </View>
          ) : (
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.savedOutfitsScrollContent}
            >
              {savedOutfits.map((outfit) => (
                <SavedOutfitItem
                  key={outfit.id}
                  outfit={outfit}
                  onPress={() => {
                    // Navigate to outfit details
                  }}
                />
              ))}
            </ScrollView>
          )}
        </View>
        
        {/* AI Personalization */}
        <View style={[styles.aiPersonalizationContainer, { backgroundColor: theme.background.card, borderColor: theme.border }]}>
          <View style={styles.aiPersonalizationHeader}>
            <Feather name="cpu" size={20} color={theme.primary} />
            <Text style={[styles.aiPersonalizationTitle, { color: theme.text.primary }]}>
              AI Style Personalization
            </Text>
          </View>
          
          <Text style={[styles.aiPersonalizationText, { color: theme.text.secondary }]}>
            Our AI analyzes your preferences to suggest outfits that match your unique style. The more you interact, the better the suggestions become.
          </Text>
          
          <TouchableOpacity 
            style={[styles.aiPersonalizationButton, { borderColor: theme.border }]}
            activeOpacity={0.8}
          >
            <Text style={[styles.aiPersonalizationButtonText, { color: theme.text.primary }]}>
              Take Style Quiz
            </Text>
            <Feather name="chevron-right" size={16} color={theme.text.primary} />
          </TouchableOpacity>
        </View>
        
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
  filterButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  description: {
    fontSize: 16,
    lineHeight: 22,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  styleFiltersContainer: {
    marginBottom: 24,
  },
  styleFiltersScrollContent: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  styleFilterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: '#f0f0f0',
  },
  styleFilterButtonActive: {
    backgroundColor: '#7F5AF0',
  },
  styleFilterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  styleFilterTextActive: {
    color: '#fff',
  },
  outfitCardsContainer: {
    height: height * 0.55,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    position: 'relative',
  },
  outfitCard: {
    width: width * 0.85,
    height: height * 0.5,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  outfitImage: {
    width: '100%',
    height: '100%',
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
    padding: 20,
  },
  outfitName: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  outfitDescription: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 16,
    marginBottom: 16,
  },
  outfitTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  outfitTag: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  outfitTagText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  actionIndicator: {
    position: 'absolute',
    top: 40,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 2,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    transform: [{ rotate: '-30deg' }],
  },
  likeIndicator: {
    right: 20,
    borderColor: '#2CB67D',
  },
  dislikeIndicator: {
    left: 20,
    borderColor: '#FF8E3C',
  },
  actionIndicatorText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2CB67D',
    marginLeft: 8,
  },
  dislikeText: {
    color: '#FF8E3C',
  },
  actionButtonsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 16,
    gap: 40,
  },
  actionButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  dislikeButton: {
    borderWidth: 2,
    borderColor: '#FF8E3C',
  },
  likeButton: {
    borderWidth: 2,
    borderColor: '#2CB67D',
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  loadingIcon: {
    marginBottom: 16,
  },
  loadingText: {
    fontSize: 16,
  },
  noOutfitsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    padding: 20,
  },
  noOutfitsText: {
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
    fontSize: 16,
  },
  tryAgainButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  tryAgainButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  noMoreCardsContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  noMoreCardsText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  refreshButtonIcon: {
    marginRight: 8,
  },
  refreshButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  savedOutfitsContainer: {
    marginBottom: 24,
  },
  savedOutfitsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '500',
  },
  noSavedOutfitsContainer: {
    marginHorizontal: 16,
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  noSavedOutfitsText: {
    textAlign: 'center',
    marginTop: 12,
    fontSize: 14,
    lineHeight: 20,
  },
  savedOutfitsScrollContent: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  savedOutfitItem: {
    width: 120,
    height: 160,
    marginRight: 12,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  savedOutfitImage: {
    width: '100%',
    height: '100%',
  },
  savedOutfitGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '40%',
  },
  savedOutfitInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
  },
  savedOutfitName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  aiPersonalizationContainer: {
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
  },
  aiPersonalizationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  aiPersonalizationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  aiPersonalizationText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  aiPersonalizationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  aiPersonalizationButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 40,
  },
});

export default OutfitSuggestionsScreen;