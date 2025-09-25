import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  Animated, 
  Dimensions,
  Image,
  StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../utils/theme';
import { Card, SectionTitle, Button } from '../../components/UIComponents';

const WardrobeScreen = () => {
  const navigation = useNavigation();
  const { theme, isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  
  // Animation values for initial screen animation
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  
  // Create a map to store animation values for each item
  const itemAnimations = useRef(new Map()).current;
  
  React.useEffect(() => {
    // Start animations when component mounts
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);
  
  // Wardrobe categories
  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'tops', name: 'Tops' },
    { id: 'bottoms', name: 'Bottoms' },
    { id: 'dresses', name: 'Dresses' },
    { id: 'outerwear', name: 'Outerwear' },
    { id: 'shoes', name: 'Shoes' },
    { id: 'accessories', name: 'Accessories' },
  ];
  
  // Sample wardrobe items
  const wardrobeItems = [
    { id: '1', name: 'White T-Shirt', category: 'tops', color: '#FFFFFF', brand: 'Basics Co.' },
    { id: '2', name: 'Blue Jeans', category: 'bottoms', color: '#3B5998', brand: 'Denim Republic' },
    { id: '3', name: 'Black Dress', category: 'dresses', color: '#000000', brand: 'Elegance' },
    { id: '4', name: 'Leather Jacket', category: 'outerwear', color: '#8B4513', brand: 'Urban Edge' },
    { id: '5', name: 'Sneakers', category: 'shoes', color: '#FF5733', brand: 'StepUp' },
    { id: '6', name: 'Gold Necklace', category: 'accessories', color: '#FFD700', brand: 'Shine' },
    { id: '7', name: 'Striped Shirt', category: 'tops', color: '#87CEEB', brand: 'Basics Co.' },
    { id: '8', name: 'Black Pants', category: 'bottoms', color: '#000000', brand: 'Office Chic' },
    { id: '9', name: 'Summer Dress', category: 'dresses', color: '#FF69B4', brand: 'Sunshine' },
    { id: '10', name: 'Winter Coat', category: 'outerwear', color: '#708090', brand: 'Cozy' },
    { id: '11', name: 'Boots', category: 'shoes', color: '#8B4513', brand: 'Hiker' },
    { id: '12', name: 'Watch', category: 'accessories', color: '#C0C0C0', brand: 'Timeless' },
  ];
  
  // Filter items based on active tab
  const filteredItems = activeTab === 'all' 
    ? wardrobeItems 
    : wardrobeItems.filter(item => item.category === activeTab);
  
  // Render category tab
  const renderCategoryTab = ({ item }) => {
    const isActive = activeTab === item.id;
    
    return (
      <TouchableOpacity
        style={[
          styles.categoryTab,
          isActive && { backgroundColor: theme.primary },
        ]}
        onPress={() => setActiveTab(item.id)}
      >
        <Text 
          style={[
            styles.categoryTabText,
            { color: isActive ? '#FFFFFF' : theme.text.secondary },
          ]}
        >
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };
  
  // Render wardrobe item in grid view
  const renderGridItem = ({ item, index }) => {
    // Get or create animation values for this item
    if (!itemAnimations.has(item.id)) {
      itemAnimations.set(item.id, {
        fade: new Animated.Value(0),
        slide: new Animated.Value(20)
      });
    }
    
    const animations = itemAnimations.get(item.id);
    
    // Calculate animation delay based on index
    const animationDelay = index * 100;
    
    React.useEffect(() => {
      Animated.parallel([
        Animated.timing(animations.fade, {
          toValue: 1,
          duration: 500,
          delay: animationDelay,
          useNativeDriver: true,
        }),
        Animated.timing(animations.slide, {
          toValue: 0,
          duration: 500,
          delay: animationDelay,
          useNativeDriver: true,
        })
      ]).start();
    }, [activeTab, index]);
    
    return (
      <Animated.View 
        style={[
          styles.gridItemContainer,
          { 
            opacity: animations.fade,
            transform: [{ translateY: animations.slide }]
          }
        ]}
      >
        <TouchableOpacity 
          style={styles.gridItem}
          onPress={() => console.log('Item pressed:', item.name)}
        >
          <View 
            style={[
              styles.itemImageContainer,
              { backgroundColor: theme.background.card }
            ]}
          >
            <View 
              style={[
                styles.itemColorIndicator,
                { backgroundColor: item.color }
              ]}
            />
            <Feather name="image" size={30} color={theme.text.secondary} />
          </View>
          <Text 
            style={[styles.itemName, { color: theme.text.primary }]}
            numberOfLines={1}
          >
            {item.name}
          </Text>
          <Text 
            style={[styles.itemBrand, { color: theme.text.secondary }]}
            numberOfLines={1}
          >
            {item.brand}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };
  
  // Render wardrobe item in list view
  const renderListItem = ({ item, index }) => {
    // Get or create animation values for this item
    if (!itemAnimations.has(`list-${item.id}`)) {
      itemAnimations.set(`list-${item.id}`, {
        fade: new Animated.Value(0),
        slide: new Animated.Value(20)
      });
    }
    
    const animations = itemAnimations.get(`list-${item.id}`);
    
    // Calculate animation delay based on index
    const animationDelay = index * 100;
    
    React.useEffect(() => {
      Animated.parallel([
        Animated.timing(animations.fade, {
          toValue: 1,
          duration: 500,
          delay: animationDelay,
          useNativeDriver: true,
        }),
        Animated.timing(animations.slide, {
          toValue: 0,
          duration: 500,
          delay: animationDelay,
          useNativeDriver: true,
        })
      ]).start();
    }, [activeTab, index]);
    
    return (
      <Animated.View 
        style={[
          { 
            opacity: animations.fade,
            transform: [{ translateY: animations.slide }]
          }
        ]}
      >
        <Card style={styles.listItem}>
          <View style={styles.listItemContent}>
            <View 
              style={[
                styles.listItemImageContainer,
                { backgroundColor: theme.background.card }
              ]}
            >
              <Feather name="image" size={24} color={theme.text.secondary} />
            </View>
            <View style={styles.listItemDetails}>
              <Text 
                style={[styles.listItemName, { color: theme.text.primary }]}
                numberOfLines={1}
              >
                {item.name}
              </Text>
              <Text 
                style={[styles.listItemBrand, { color: theme.text.secondary }]}
                numberOfLines={1}
              >
                {item.brand}
              </Text>
              <View style={styles.listItemTags}>
                <View 
                  style={[
                    styles.listItemTag,
                    { backgroundColor: theme.primary + '20' }
                  ]}
                >
                  <Text style={[styles.listItemTagText, { color: theme.primary }]}>
                    {item.category}
                  </Text>
                </View>
                <View 
                  style={[
                    styles.listItemColorTag,
                    { backgroundColor: item.color }
                  ]}
                />
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.listItemAction}>
            <Feather name="more-vertical" size={20} color={theme.text.secondary} />
          </TouchableOpacity>
        </Card>
      </Animated.View>
    );
  };
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background.gradient.start }]} edges={['right', 'left', 'top']}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.text.primary }]}>My Wardrobe</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity 
            style={[styles.iconButton, { backgroundColor: theme.background.card }]}
            onPress={() => console.log('Search pressed')}
          >
            <Feather name="search" size={20} color={theme.text.primary} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.iconButton, { backgroundColor: theme.background.card }]}
            onPress={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
          >
            <Feather name={viewMode === 'grid' ? 'list' : 'grid'} size={20} color={theme.text.primary} />
          </TouchableOpacity>
        </View>
      </View>
      
      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <FlatList
          data={categories}
          renderItem={renderCategoryTab}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>
      
      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: theme.background.card }]}>
          <Text style={[styles.statValue, { color: theme.text.primary }]}>
            {wardrobeItems.length}
          </Text>
          <Text style={[styles.statLabel, { color: theme.text.secondary }]}>
            Total Items
          </Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.background.card }]}>
          <Text style={[styles.statValue, { color: theme.text.primary }]}>
            {new Set(wardrobeItems.map(item => item.category)).size}
          </Text>
          <Text style={[styles.statLabel, { color: theme.text.secondary }]}>
            Categories
          </Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.background.card }]}>
          <Text style={[styles.statValue, { color: theme.text.primary }]}>
            {new Set(wardrobeItems.map(item => item.brand)).size}
          </Text>
          <Text style={[styles.statLabel, { color: theme.text.secondary }]}>
            Brands
          </Text>
        </View>
      </View>
      
      {/* Items */}
      <View style={styles.itemsContainer}>
        <View style={styles.itemsHeader}>
          <Text style={[styles.itemsTitle, { color: theme.text.primary }]}>
            {activeTab === 'all' ? 'All Items' : categories.find(cat => cat.id === activeTab)?.name}
          </Text>
          <Text style={[styles.itemsCount, { color: theme.text.secondary }]}>
            {filteredItems.length} items
          </Text>
        </View>
        
        {viewMode === 'grid' ? (
          <FlatList
            data={filteredItems}
            renderItem={renderGridItem}
            keyExtractor={item => item.id}
            numColumns={3}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.gridContainer}
          />
        ) : (
          <FlatList
            data={filteredItems}
            renderItem={renderListItem}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
          />
        )}
      </View>
      
      {/* Add Button */}
      <TouchableOpacity 
        style={[styles.addButton, { backgroundColor: theme.primary }]}
        onPress={() => console.log('Add item pressed')}
      >
        <Feather name="plus" size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const { width } = Dimensions.get('window');
const gridItemWidth = (width - 48) / 3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerActions: {
    flexDirection: 'row',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  categoriesContainer: {
    paddingVertical: 12,
  },
  categoriesList: {
    paddingHorizontal: 16,
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  categoryTabText: {
    fontSize: 14,
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  statCard: {
    width: (width - 48) / 3,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
  },
  itemsContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  itemsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  itemsTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  itemsCount: {
    fontSize: 14,
  },
  gridContainer: {
    paddingHorizontal: 12,
    paddingBottom: 80,
  },
  gridItemContainer: {
    width: gridItemWidth,
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  gridItem: {
    alignItems: 'center',
  },
  itemImageContainer: {
    width: gridItemWidth - 8,
    height: gridItemWidth - 8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    position: 'relative',
    overflow: 'hidden',
  },
  itemColorIndicator: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: 4,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
    textAlign: 'center',
    width: '100%',
  },
  itemBrand: {
    fontSize: 12,
    textAlign: 'center',
    width: '100%',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 80,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  listItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  listItemImageContainer: {
    width: 60,
    height: 60,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  listItemDetails: {
    flex: 1,
  },
  listItemName: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  listItemBrand: {
    fontSize: 14,
    marginBottom: 8,
  },
  listItemTags: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listItemTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },
  listItemTagText: {
    fontSize: 12,
    fontWeight: '500',
  },
  listItemColorTag: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  listItemAction: {
    padding: 8,
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
});

export default WardrobeScreen;