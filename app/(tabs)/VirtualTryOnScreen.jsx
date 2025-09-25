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
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { PanGestureHandler } from 'react-native-gesture-handler';

const { width, height } = Dimensions.get('window');

// Clothing item component
const ClothingItem = ({ item, onSelect, isSelected }) => {
  return (
    <TouchableOpacity
      style={[
        styles.clothingItem,
        isSelected && styles.clothingItemSelected
      ]}
      onPress={() => onSelect(item)}
      activeOpacity={0.9}
    >
      <Image source={{ uri: item.image }} style={styles.clothingItemImage} />
      {isSelected && (
        <View style={styles.selectedOverlay}>
          <Feather name="check-circle" size={24} color="#fff" />
        </View>
      )}
      <View style={styles.clothingItemInfo}>
        <Text style={styles.clothingItemName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.clothingItemBrand}>{item.brand}</Text>
      </View>
    </TouchableOpacity>
  );
};

// Filter button component
const FilterButton = ({ title, isActive, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        styles.filterButton,
        isActive && styles.filterButtonActive
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[
        styles.filterButtonText,
        isActive && styles.filterButtonTextActive
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const VirtualTryOnScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const scrollY = useRef(new Animated.Value(0)).current;
  
  // Animation values
  const [userImageUri, setUserImageUri] = useState(null);

const handleUploadUserImage = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    quality: 1,
  });
  if (!result.cancelled) {
    setUserImageUri(result.uri);
  }
};

  const modelOpacity = useRef(new Animated.Value(0)).current;
  const modelScale = useRef(new Animated.Value(0.9)).current;
  const clothingOpacity = useRef(new Animated.Value(0)).current;
  const controlsOpacity = useRef(new Animated.Value(0)).current;
  
  // State
  const [activeCategory, setActiveCategory] = useState('tops');
  const [selectedItems, setSelectedItems] = useState({
    tops: null,
    bottoms: null,
    shoes: null,
    accessories: null
  });
  const [zoomLevel, setZoomLevel] = useState(1);
  const [modelRotation, setModelRotation] = useState(0);
  
  // Sample clothing data
  const clothingData = {
    tops: [
      { id: 't1', name: 'Classic White Tee', brand: 'Basics Co.', image: 'https://api.a0.dev/assets/image?text=White%20T-Shirt%20Fashion%20Item&aspect=1:1&seed=top1' },
      { id: 't2', name: 'Blue Oxford Shirt', brand: 'Modern Fit', image: 'https://api.a0.dev/assets/image?text=Blue%20Oxford%20Shirt%20Fashion%20Item&aspect=1:1&seed=top2' },
      { id: 't3', name: 'Black Turtleneck', brand: 'Luxe Style', image: 'https://api.a0.dev/assets/image?text=Black%20Turtleneck%20Fashion%20Item&aspect=1:1&seed=top3' },
      { id: 't4', name: 'Striped Sweater', brand: 'Cozy Knits', image: 'https://api.a0.dev/assets/image?text=Striped%20Sweater%20Fashion%20Item&aspect=1:1&seed=top4' },
    ],
    bottoms: [
      { id: 'b1', name: 'Slim Fit Jeans', brand: 'Denim Co.', image: 'https://api.a0.dev/assets/image?text=Slim%20Fit%20Jeans%20Fashion%20Item&aspect=1:1&seed=bottom1' },
      { id: 'b2', name: 'Black Trousers', brand: 'Office Chic', image: 'https://api.a0.dev/assets/image?text=Black%20Trousers%20Fashion%20Item&aspect=1:1&seed=bottom2' },
      { id: 'b3', name: 'Pleated Skirt', brand: 'Modern Woman', image: 'https://api.a0.dev/assets/image?text=Pleated%20Skirt%20Fashion%20Item&aspect=1:1&seed=bottom3' },
    ],
    shoes: [
      { id: 's1', name: 'White Sneakers', brand: 'Urban Step', image: 'https://api.a0.dev/assets/image?text=White%20Sneakers%20Fashion%20Item&aspect=1:1&seed=shoe1' },
      { id: 's2', name: 'Black Loafers', brand: 'Classic Foot', image: 'https://api.a0.dev/assets/image?text=Black%20Loafers%20Fashion%20Item&aspect=1:1&seed=shoe2' },
    ],
    accessories: [
      { id: 'a1', name: 'Gold Necklace', brand: 'Shine Co.', image: 'https://api.a0.dev/assets/image?text=Gold%20Necklace%20Fashion%20Item&aspect=1:1&seed=acc1' },
      { id: 'a2', name: 'Leather Watch', brand: 'Time Piece', image: 'https://api.a0.dev/assets/image?text=Leather%20Watch%20Fashion%20Item&aspect=1:1&seed=acc2' },
    ]
  };
  
  // Categories
  const categories = [
    { id: 'tops', name: 'Tops' },
    { id: 'bottoms', name: 'Bottoms' },
    { id: 'shoes', name: 'Shoes' },
    { id: 'accessories', name: 'Accessories' }
  ];
  
  // Animation on mount
  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(modelOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(modelScale, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(clothingOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(controlsOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);
  
  // Handle item selection
  const handleSelectItem = (item) => {
    setSelectedItems(prev => ({
      ...prev,
      [activeCategory]: item
    }));
  };
  
  // Handle zoom
  const handleZoomIn = () => {
    if (zoomLevel < 1.5) {
      setZoomLevel(prev => prev + 0.1);
    }
  };
  
  const handleZoomOut = () => {
    if (zoomLevel > 0.8) {
      setZoomLevel(prev => prev - 0.1);
    }
  };
  
  // Handle rotation
  const handleRotateLeft = () => {
    setModelRotation(prev => prev - 30);
  };
  
  const handleRotateRight = () => {
    setModelRotation(prev => prev + 30);
  };
  
  // Header animation
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  
  // Get model image based on selected items
  const getModelImage = () => {
    // In a real app, this would dynamically generate or select an image based on selected items
    // For now, we'll use a placeholder with different seeds based on selections
    
    const topSeed = selectedItems.tops ? selectedItems.tops.id : 'default';
    const bottomSeed = selectedItems.bottoms ? selectedItems.bottoms.id : 'default';
    
    return `https://api.a0.dev/assets/image?text=3D%20Fashion%20Model%20Virtual%20Try%20On&aspect=1:1&seed=${topSeed}${bottomSeed}`;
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
        <Text style={[styles.headerTitle, { color: theme.text.primary }]}>Virtual Try-On</Text>
        <TouchableOpacity style={styles.headerRight}>
          <Feather name="share" size={20} color={theme.text.primary} />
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
          <Text style={[styles.screenTitle, { color: theme.text.primary }]}>Virtual Try-On</Text>
          <TouchableOpacity style={styles.shareButton}>
            <Feather name="share" size={20} color={theme.text.primary} />
          </TouchableOpacity>
        </View>
        
        {/* Description */}
        <Text style={[styles.description, { color: theme.text.secondary }]}>
          Mix and match clothes to see how they look together before you buy.
        </Text>
        <TouchableOpacity
  style={[styles.uploadImageButton, { backgroundColor: theme.primary }]}
  onPress={handleUploadUserImage}
>
  <Feather name="upload" size={20} color="#fff" style={styles.buttonIcon} />
  <Text style={styles.primaryButtonText}>Upload Your Image</Text>
</TouchableOpacity>
        {/* 3D Model Visualization */}
        <Animated.View 
          style={[
            styles.modelContainer,
            {
              opacity: modelOpacity,
              transform: [
                { scale: modelScale },
                { scaleX: zoomLevel },
                { scaleY: zoomLevel },
                { rotate: `${modelRotation}deg` }
              ]
            }
          ]}
        >
          <ImageBackground 
            source={{ uri: getModelImage() }}
            style={styles.modelImage}
            resizeMode="contain"
          >
            {/* Overlay items on the model */}
            {selectedItems.accessories && (
              <Image 
                source={{ uri: selectedItems.accessories.image }}
                style={styles.accessoryOverlay}
                resizeMode="contain"
              />
            )}
          </ImageBackground>
          
          {/* Floating info tags */}
          {selectedItems.tops && (
            <View style={[styles.infoTag, styles.topInfoTag]}>
              <Text style={styles.infoTagText}>{selectedItems.tops.name}</Text>
            </View>
          )}
          
          {selectedItems.bottoms && (
            <View style={[styles.infoTag, styles.bottomInfoTag]}>
              <Text style={styles.infoTagText}>{selectedItems.bottoms.name}</Text>
            </View>
          )}
        </Animated.View>
        
        {/* Controls */}
        <Animated.View 
          style={[
            styles.controlsContainer,
            { 
              opacity: controlsOpacity,
              backgroundColor: theme.background.card,
              borderColor: theme.border,
            }
          ]}
        >
          <View style={styles.controlRow}>
            <TouchableOpacity 
              style={[styles.controlButton, { backgroundColor: theme.background.default }]}
              onPress={handleZoomOut}
            >
              <Feather name="minus" size={20} color={theme.text.primary} />
            </TouchableOpacity>
            
            <Text style={[styles.controlLabel, { color: theme.text.primary }]}>Zoom</Text>
            
            <TouchableOpacity 
              style={[styles.controlButton, { backgroundColor: theme.background.default }]}
              onPress={handleZoomIn}
            >
              <Feather name="plus" size={20} color={theme.text.primary} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.controlDivider} />
          
          <View style={styles.controlRow}>
            <TouchableOpacity 
              style={[styles.controlButton, { backgroundColor: theme.background.default }]}
              onPress={handleRotateLeft}
            >
              <Feather name="rotate-ccw" size={20} color={theme.text.primary} />
            </TouchableOpacity>
            
            <Text style={[styles.controlLabel, { color: theme.text.primary }]}>Rotate</Text>
            
            <TouchableOpacity 
              style={[styles.controlButton, { backgroundColor: theme.background.default }]}
              onPress={handleRotateRight}
            >
              <Feather name="rotate-cw" size={20} color={theme.text.primary} />
            </TouchableOpacity>
          </View>
        </Animated.View>
        
        {/* Category Selection */}
        <Animated.View style={[styles.categoriesContainer, { opacity: clothingOpacity }]}>
          <Text style={[styles.sectionTitle, { color: theme.text.primary }]}>Select Items</Text>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScrollContent}
          >
            {categories.map((category) => (
              <FilterButton
                key={category.id}
                title={category.name}
                isActive={activeCategory === category.id}
                onPress={() => setActiveCategory(category.id)}
              />
            ))}
          </ScrollView>
        </Animated.View>
        
        {/* Clothing Items */}
        <Animated.View style={[styles.clothingContainer, { opacity: clothingOpacity }]}>
          <FlatList
            data={clothingData[activeCategory]}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.clothingList}
            renderItem={({ item }) => (
              <ClothingItem
                item={item}
                onSelect={handleSelectItem}
                isSelected={selectedItems[activeCategory]?.id === item.id}
              />
            )}
          />
        </Animated.View>
        
        {/* Outfit Summary */}
        <View style={[styles.outfitSummary, { backgroundColor: theme.background.card, borderColor: theme.border }]}>
          <Text style={[styles.outfitSummaryTitle, { color: theme.text.primary }]}>Current Outfit</Text>
          
          <View style={styles.outfitItemsContainer}>
            {Object.entries(selectedItems).map(([category, item]) => (
              item && (
                <View key={category} style={styles.outfitItem}>
                  <Image source={{ uri: item.image }} style={styles.outfitItemImage} />
                  <View style={styles.outfitItemInfo}>
                    <Text style={[styles.outfitItemName, { color: theme.text.primary }]} numberOfLines={1}>
                      {item.name}
                    </Text>
                    <Text style={[styles.outfitItemBrand, { color: theme.text.secondary }]}>
                      {item.brand}
                    </Text>
                  </View>
                  <TouchableOpacity 
                    style={styles.removeButton}
                    onPress={() => {
                      setSelectedItems(prev => ({
                        ...prev,
                        [category]: null
                      }));
                    }}
                  >
                    <Feather name="x" size={16} color={theme.text.secondary} />
                  </TouchableOpacity>
                </View>
              )
            ))}
            
            {!Object.values(selectedItems).some(item => item) && (
              <Text style={[styles.emptyOutfitText, { color: theme.text.secondary }]}>
                No items selected yet. Choose from the categories above.
              </Text>
            )}
          </View>
        </View>
        
        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.secondaryButton, { borderColor: theme.border }]}
            activeOpacity={0.8}
          >
            <Feather name="save" size={20} color={theme.text.primary} style={styles.buttonIcon} />
            <Text style={[styles.secondaryButtonText, { color: theme.text.primary }]}>Save Outfit</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.primaryButton, { backgroundColor: theme.primary }]}
            activeOpacity={0.8}
          >
            <Feather name="shopping-bag" size={20} color="#fff" style={styles.buttonIcon} />
            <Text style={styles.primaryButtonText}>Shop Items</Text>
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
  uploadImageButton: {
  alignSelf: 'center',
  paddingVertical: 12,
  paddingHorizontal: 20,
  borderRadius: 30,
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 16,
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
  shareButton: {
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
    marginBottom: 24,
  },
  modelContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    position: 'relative',
    height: height * 0.5,
  },
  modelImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  accessoryOverlay: {
    position: 'absolute',
    width: '30%',
    height: '30%',
    top: '10%',
    alignSelf: 'center',
  },
  infoTag: {
    position: 'absolute',
    backgroundColor: 'rgba(127, 90, 240, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  topInfoTag: {
    top: '20%',
    right: '10%',
  },
  bottomInfoTag: {
    bottom: '30%',
    left: '10%',
  },
  infoTagText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  controlsContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    justifyContent: 'space-around',
  },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlLabel: {
    marginHorizontal: 12,
    fontSize: 14,
    fontWeight: '500',
  },
  controlDivider: {
    width: 1,
    height: '80%',
    backgroundColor: '#ddd',
    marginHorizontal: 16,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  categoriesScrollContent: {
    paddingRight: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: '#f0f0f0',
  },
  filterButtonActive: {
    backgroundColor: '#7F5AF0',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  clothingContainer: {
    marginBottom: 24,
  },
  clothingList: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  clothingItem: {
    width: 120,
    marginRight: 12,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  clothingItemSelected: {
    borderWidth: 2,
    borderColor: '#7F5AF0',
  },
  clothingItemImage: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  selectedOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(127, 90, 240, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clothingItemInfo: {
    padding: 8,
  },
  clothingItemName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  clothingItemBrand: {
    fontSize: 10,
    color: '#666',
  },
  outfitSummary: {
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
  },
  outfitSummaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  outfitItemsContainer: {
    gap: 12,
  },
  outfitItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  outfitItemImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 12,
  },
  outfitItemInfo: {
    flex: 1,
  },
  outfitItemName: {
    fontSize: 14,
    fontWeight: '500',
  },
  outfitItemBrand: {
    fontSize: 12,
  },
  removeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f0f0',
  },
  emptyOutfitText: {
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
    paddingVertical: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 16,
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButton: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  buttonIcon: {
    marginRight: 8,
  },
  bottomSpacing: {
    height: 40,
  },
});

export default VirtualTryOnScreen;