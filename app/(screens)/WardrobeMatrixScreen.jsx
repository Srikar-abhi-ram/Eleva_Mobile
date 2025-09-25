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
  TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../utils/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

// Matrix item component
const MatrixItem = ({ item, onPress, isSelected }) => {
  const itemScale = useRef(new Animated.Value(0.9)).current;
  
  useEffect(() => {
    Animated.spring(itemScale, {
      toValue: 1,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, []);
  
  return (
    <Animated.View style={{ transform: [{ scale: itemScale }] }}>
      <TouchableOpacity
        style={[
          styles.matrixItem,
          isSelected && styles.matrixItemSelected
        ]}
        onPress={() => onPress(item)}
        activeOpacity={0.9}
      >
        <Image source={{ uri: item.image }} style={styles.matrixItemImage} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.matrixItemGradient}
        />
        <View style={styles.matrixItemInfo}>
          <Text style={styles.matrixItemName} numberOfLines={1}>{item.name}</Text>
          <View style={styles.matrixItemTags}>
            {item.tags.slice(0, 2).map((tag, index) => (
              <View key={index} style={styles.matrixItemTag}>
                <Text style={styles.matrixItemTagText}>{tag}</Text>
              </View>
            ))}
            {item.tags.length > 2 && (
              <View style={styles.matrixItemTag}>
                <Text style={styles.matrixItemTagText}>+{item.tags.length - 2}</Text>
              </View>
            )}
          </View>
        </View>
        {isSelected && (
          <View style={styles.selectedIndicator}>
            <Feather name="check-circle" size={24} color="#7F5AF0" />
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

// Filter chip component
const FilterChip = ({ label, isActive, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        styles.filterChip,
        isActive && styles.filterChipActive
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[
        styles.filterChipText,
        isActive && styles.filterChipTextActive
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

// Category button component
const CategoryButton = ({ icon, label, isActive, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        isActive && styles.categoryButtonActive
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Feather 
        name={icon} 
        size={20} 
        color={isActive ? '#fff' : '#666'} 
      />
      <Text style={[
        styles.categoryButtonText,
        isActive && styles.categoryButtonTextActive
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const WardrobeMatrixScreen = () => {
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
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeFilters, setActiveFilters] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [matrixItems, setMatrixItems] = useState([]);
  const [isGridView, setIsGridView] = useState(true);
  
  // Categories
  const categories = [
    { id: 'all', icon: 'grid', label: 'All' },
    { id: 'tops', icon: 'chevron-up', label: 'Tops' },
    { id: 'bottoms', icon: 'chevron-down', label: 'Bottoms' },
    { id: 'dresses', icon: 'square', label: 'Dresses' },
    { id: 'outerwear', icon: 'layers', label: 'Outerwear' },
    { id: 'shoes', icon: 'box', label: 'Shoes' },
    { id: 'accessories', icon: 'watch', label: 'Accessories' },
  ];
  
  // Filter options
  const filterOptions = [
    'Casual', 'Formal', 'Work', 'Party', 'Summer', 'Winter', 'Fall', 'Spring',
    'Favorite', 'New', 'Sustainable', 'Vintage'
  ];
  
  // Sample wardrobe data
  const wardrobeData = [
    {
      id: 'i1',
      name: 'White T-Shirt',
      category: 'tops',
      image: 'https://api.a0.dev/assets/image?text=White%20T-Shirt%20Wardrobe%20Item&aspect=1:1&seed=item1',
      tags: ['Casual', 'Summer', 'Basic'],
      color: 'White',
      brand: 'Basics Co.',
      lastWorn: '2 days ago',
    },
    {
      id: 'i2',
      name: 'Blue Jeans',
      category: 'bottoms',
      image: 'https://api.a0.dev/assets/image?text=Blue%20Jeans%20Wardrobe%20Item&aspect=1:1&seed=item2',
      tags: ['Casual', 'Versatile', 'Denim'],
      color: 'Blue',
      brand: 'Denim Brand',
      lastWorn: '1 week ago',
    },
    {
      id: 'i3',
      name: 'Black Blazer',
      category: 'outerwear',
      image: 'https://api.a0.dev/assets/image?text=Black%20Blazer%20Wardrobe%20Item&aspect=1:1&seed=item3',
      tags: ['Formal', 'Work', 'Elegant'],
      color: 'Black',
      brand: 'Business Attire',
      lastWorn: '2 weeks ago',
    },
    {
      id: 'i4',
      name: 'Floral Dress',
      category: 'dresses',
      image: 'https://api.a0.dev/assets/image?text=Floral%20Dress%20Wardrobe%20Item&aspect=1:1&seed=item4',
      tags: ['Party', 'Summer', 'Colorful'],
      color: 'Multicolor',
      brand: 'Summer Styles',
      lastWorn: '1 month ago',
    },
    {
      id: 'i5',
      name: 'White Sneakers',
      category: 'shoes',
      image: 'https://api.a0.dev/assets/image?text=White%20Sneakers%20Wardrobe%20Item&aspect=1:1&seed=item5',
      tags: ['Casual', 'Comfortable', 'Versatile'],
      color: 'White',
      brand: 'Urban Steps',
      lastWorn: '3 days ago',
    },
    {
      id: 'i6',
      name: 'Gold Necklace',
      category: 'accessories',
      image: 'https://api.a0.dev/assets/image?text=Gold%20Necklace%20Wardrobe%20Item&aspect=1:1&seed=item6',
      tags: ['Elegant', 'Favorite', 'Versatile'],
      color: 'Gold',
      brand: 'Luxury Accessories',
      lastWorn: '5 days ago',
    },
    {
      id: 'i7',
      name: 'Black Turtleneck',
      category: 'tops',
      image: 'https://api.a0.dev/assets/image?text=Black%20Turtleneck%20Wardrobe%20Item&aspect=1:1&seed=item7',
      tags: ['Winter', 'Elegant', 'Basic'],
      color: 'Black',
      brand: 'Cozy Wear',
      lastWorn: '2 months ago',
    },
    {
      id: 'i8',
      name: 'Pleated Skirt',
      category: 'bottoms',
      image: 'https://api.a0.dev/assets/image?text=Pleated%20Skirt%20Wardrobe%20Item&aspect=1:1&seed=item8',
      tags: ['Formal', 'Work', 'Elegant'],
      color: 'Navy',
      brand: 'Office Chic',
      lastWorn: '3 weeks ago',
    },
  ];
  
  // Filter items based on category, search, and filters
  useEffect(() => {
    let filteredItems = [...wardrobeData];
    
    // Filter by category
    if (activeCategory !== 'all') {
      filteredItems = filteredItems.filter(item => item.category === activeCategory);
    }
    
    // Filter by search query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      filteredItems = filteredItems.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.brand.toLowerCase().includes(query) ||
        item.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    // Filter by active filters
    if (activeFilters.length > 0) {
      filteredItems = filteredItems.filter(item => 
        activeFilters.some(filter => 
          item.tags.includes(filter) || 
          item.color === filter || 
          item.brand.includes(filter)
        )
      );
    }
    
    setMatrixItems(filteredItems);
  }, [activeCategory, searchQuery, activeFilters]);
  
  // Initialize with all items
  useEffect(() => {
    setMatrixItems(wardrobeData);
  }, []);
  
  // Handle item selection
  const handleItemPress = (item) => {
    if (selectedItems.some(selected => selected.id === item.id)) {
      setSelectedItems(prev => prev.filter(selected => selected.id !== item.id));
    } else {
      setSelectedItems(prev => [...prev, item]);
    }
  };
  
  // Handle filter toggle
  const toggleFilter = (filter) => {
    if (activeFilters.includes(filter)) {
      setActiveFilters(prev => prev.filter(f => f !== filter));
    } else {
      setActiveFilters(prev => [...prev, filter]);
    }
  };
  
  // Clear all filters
  const clearFilters = () => {
    setActiveFilters([]);
    setSearchQuery('');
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
        <Text style={[styles.headerTitle, { color: theme.text.primary }]}>Wardrobe Matrix</Text>
        <TouchableOpacity style={styles.headerRight}>
          <Feather name="plus" size={24} color={theme.text.primary} />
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
          <Text style={[styles.screenTitle, { color: theme.text.primary }]}>Wardrobe Matrix</Text>
          <TouchableOpacity style={styles.addButton}>
            <Feather name="plus" size={24} color={theme.text.primary} />
          </TouchableOpacity>
        </View>
        
        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: theme.background.card, borderColor: theme.border }]}>
          <Feather name="search" size={20} color={theme.text.secondary} style={styles.searchIcon} />
          <TextInput
            style={[styles.searchInput, { color: theme.text.primary }]}
            placeholder="Search your wardrobe..."
            placeholderTextColor={theme.text.secondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery !== '' && (
            <TouchableOpacity 
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
            >
              <Feather name="x" size={16} color={theme.text.secondary} />
            </TouchableOpacity>
          )}
        </View>
        
        {/* Categories */}
        <View style={styles.categoriesContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScrollContent}
          >
            {categories.map((category) => (
              <CategoryButton
                key={category.id}
                icon={category.icon}
                label={category.label}
                isActive={activeCategory === category.id}
                onPress={() => setActiveCategory(category.id)}
              />
            ))}
          </ScrollView>
        </View>
        
        {/* Active Filters */}
        {activeFilters.length > 0 && (
          <View style={styles.activeFiltersContainer}>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.activeFiltersScrollContent}
            >
              {activeFilters.map((filter) => (
                <FilterChip
                  key={filter}
                  label={filter}
                  isActive={true}
                  onPress={() => toggleFilter(filter)}
                />
              ))}
              <TouchableOpacity 
                style={styles.clearFiltersButton}
                onPress={clearFilters}
              >
                <Feather name="x" size={14} color={theme.text.secondary} />
                <Text style={[styles.clearFiltersText, { color: theme.text.secondary }]}>Clear</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        )}
        
        {/* View Toggle and Count */}
        <View style={styles.viewToggleContainer}>
          <Text style={[styles.itemCount, { color: theme.text.secondary }]}>
            {matrixItems.length} items
          </Text>
          <View style={styles.viewToggleButtons}>
            <TouchableOpacity 
              style={[
                styles.viewToggleButton, 
                styles.viewToggleButtonLeft,
                isGridView && styles.viewToggleButtonActive,
                { borderColor: theme.border }
              ]}
              onPress={() => setIsGridView(true)}
            >
              <Feather name="grid" size={16} color={isGridView ? theme.primary : theme.text.secondary} />
            </TouchableOpacity>
            <TouchableOpacity 
              style={[
                styles.viewToggleButton, 
                styles.viewToggleButtonRight,
                !isGridView && styles.viewToggleButtonActive,
                { borderColor: theme.border }
              ]}
              onPress={() => setIsGridView(false)}
            >
              <Feather name="list" size={16} color={!isGridView ? theme.primary : theme.text.secondary} />
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Matrix Grid */}
        {matrixItems.length === 0 ? (
          <View style={styles.noItemsContainer}>
            <Feather name="inbox" size={48} color={theme.text.secondary} />
            <Text style={[styles.noItemsText, { color: theme.text.secondary }]}>
              No items found. Try adjusting your filters or add new items to your wardrobe.
            </Text>
            <TouchableOpacity 
              style={[styles.addItemButton, { backgroundColor: theme.primary }]}
              activeOpacity={0.8}
            >
              <Feather name="plus" size={20} color="#fff" style={styles.addItemButtonIcon} />
              <Text style={styles.addItemButtonText}>Add New Item</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.matrixContainer}>
            <FlatList
              data={matrixItems}
              keyExtractor={(item) => item.id}
              numColumns={isGridView ? 2 : 1}
              key={isGridView ? 'grid' : 'list'}
              renderItem={({ item }) => (
                <MatrixItem
                  item={item}
                  onPress={handleItemPress}
                  isSelected={selectedItems.some(selected => selected.id === item.id)}
                />
              )}
              contentContainerStyle={[
                styles.matrixGrid,
                !isGridView && styles.matrixList
              ]}
            />
          </View>
        )}
        
        {/* Filter Options */}
        <View style={styles.filterOptionsContainer}>
          <View style={styles.filterOptionsHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text.primary }]}>
              Filter By
            </Text>
            {activeFilters.length > 0 && (
              <TouchableOpacity onPress={clearFilters}>
                <Text style={[styles.clearAllText, { color: theme.primary }]}>Clear All</Text>
              </TouchableOpacity>
            )}
          </View>
          
          <View style={styles.filterChipsContainer}>
            {filterOptions.map((filter) => (
              <FilterChip
                key={filter}
                label={filter}
                isActive={activeFilters.includes(filter)}
                onPress={() => toggleFilter(filter)}
              />
            ))}
          </View>
        </View>
        
        {/* Selected Items Actions */}
        {selectedItems.length > 0 && (
          <View style={[styles.selectedItemsContainer, { backgroundColor: theme.background.card }]}>
            <View style={styles.selectedItemsContent}>
              <View style={styles.selectedItemsInfo}>
                <Text style={[styles.selectedItemsCount, { color: theme.text.primary }]}>
                  {selectedItems.length} items selected
                </Text>
                <TouchableOpacity onPress={() => setSelectedItems([])}>
                  <Text style={[styles.deselectAllText, { color: theme.text.secondary }]}>
                    Deselect All
                  </Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.selectedItemsActions}>
                <TouchableOpacity 
                  style={[styles.actionButton, { borderColor: theme.border }]}
                  activeOpacity={0.8}
                >
                  <Feather name="tag" size={16} color={theme.text.primary} />
                  <Text style={[styles.actionButtonText, { color: theme.text.primary }]}>Tag</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.actionButton, { borderColor: theme.border }]}
                  activeOpacity={0.8}
                >
                  <Feather name="edit-2" size={16} color={theme.text.primary} />
                  <Text style={[styles.actionButtonText, { color: theme.text.primary }]}>Edit</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.actionButton, styles.deleteButton, { borderColor: theme.error }]}
                  activeOpacity={0.8}
                >
                  <Feather name="trash-2" size={16} color={theme.error} />
                  <Text style={[styles.actionButtonText, styles.deleteButtonText]}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
        
        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </Animated.ScrollView>
      
      {/* Floating Action Button */}
      <TouchableOpacity 
        style={[styles.fab, { backgroundColor: theme.primary }]}
        activeOpacity={0.8}
      >
        <Feather name="plus" size={24} color="#fff" />
      </TouchableOpacity>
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
    paddingBottom: 100, // Extra space for FAB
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
  addButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 16,
    paddingHorizontal: 16,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    height: '100%',
  },
  clearButton: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  categoriesContainer: {
    marginBottom: 16,
  },
  categoriesScrollContent: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: '#f0f0f0',
  },
  categoryButtonActive: {
    backgroundColor: '#7F5AF0',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    marginLeft: 6,
  },
  categoryButtonTextActive: {
    color: '#fff',
  },
  activeFiltersContainer: {
    marginBottom: 16,
  },
  activeFiltersScrollContent: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    backgroundColor: '#f0f0f0',
  },
  filterChipActive: {
    backgroundColor: '#7F5AF0',
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
  },
  filterChipTextActive: {
    color: '#fff',
  },
  clearFiltersButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  clearFiltersText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
  },
  viewToggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  itemCount: {
    fontSize: 14,
  },
  viewToggleButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewToggleButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  viewToggleButtonLeft: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    borderRightWidth: 0,
  },
  viewToggleButtonRight: {
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  viewToggleButtonActive: {
    backgroundColor: 'rgba(127, 90, 240, 0.1)',
  },
  matrixContainer: {
    flex: 1,
  },
  matrixGrid: {
    paddingHorizontal: 12,
  },
  matrixList: {
    paddingHorizontal: 16,
  },
  matrixItem: {
    flex: 1,
    margin: 4,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    height: isGridView => isGridView ? 200 : 100,
    flexDirection: isGridView => isGridView ? 'column' : 'row',
  },
  matrixItemSelected: {
    borderWidth: 2,
    borderColor: '#7F5AF0',
  },
  matrixItemImage: {
    width: '100%',
    height: '100%',
    flex: isGridView => isGridView ? 1 : 0,
    aspectRatio: isGridView => isGridView ? undefined : 1,
  },
  matrixItemGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  matrixItemInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 8,
  },
  matrixItemName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  matrixItemTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  matrixItemTag: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  matrixItemTagText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '500',
  },
  selectedIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 2,
  },
  noItemsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  noItemsText: {
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
    fontSize: 16,
  },
  addItemButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  addItemButtonIcon: {
    marginRight: 8,
  },
  addItemButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  filterOptionsContainer: {
    marginTop: 24,
    marginBottom: 16,
  },
  filterOptionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  clearAllText: {
    fontSize: 14,
    fontWeight: '500',
  },
  filterChipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 8,
  },
  selectedItemsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  selectedItemsContent: {
    gap: 16,
  },
  selectedItemsInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedItemsCount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  deselectAllText: {
    fontSize: 14,
  },
  selectedItemsActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  deleteButton: {
    backgroundColor: 'rgba(255, 0, 0, 0.05)',
  },
  deleteButtonText: {
    color: '#FF4D4F',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  bottomSpacing: {
    height: 40,
  },
});

export default WardrobeMatrixScreen;