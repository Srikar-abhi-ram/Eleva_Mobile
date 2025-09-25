import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Animated,
  Dimensions,
  FlatList,
  StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../utils/theme';
import { useRouter } from 'expo-router';
import { Card, SectionTitle } from '../../components/UIComponents';

const { width } = Dimensions.get('window');
const GRID_GAP = 12;
const CARD_W = (width - 16 * 2 - GRID_GAP) / 2;

// THEME COLORS
const PRIMARY_DARK = '#122C4F';
const BG_CREAM = 'white';
const TEXT_BLACK = '#000000';
const ACCENT_BLUE = '#5B88B2';
const BORDER_COLOR = '#D0D0C8'; 
const TEXT_SECONDARY = '#5B88B2'; 


const HomeScreen = () => {
  const navigation = useNavigation();
  const router = useRouter();
  const { theme, isDark, toggleTheme } = useTheme();

  // State
  const scrollY = useRef(new Animated.Value(0)).current;
  const [weather, setWeather] = useState({
    temp: '22°C',
    condition: 'Sunny',
    location: 'Hyderabad',
  });

  // Animations
  const fadeAnims = useRef([...Array(6)].map(() => new Animated.Value(0))).current;
  const scaleAnims = useRef([...Array(6)].map(() => new Animated.Value(0.98))).current;

  useEffect(() => {
    fadeAnims.forEach((anim, i) => {
      Animated.timing(anim, {
        toValue: 1,
        duration: 380,
        delay: i * 90,
        useNativeDriver: true,
      }).start();
    });
    scaleAnims.forEach((anim, i) => {
      Animated.timing(anim, {
        toValue: 1,
        duration: 380,
        delay: i * 90,
        useNativeDriver: true,
      }).start();
    });
  }, []);

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 40],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  // Data
  const featureCards = [
    {
      id: '1',
      title: 'Body Type Calculator',
      description: 'Find your perfect body shape and get personalized recommendations',
      icon: 'activity',
      screen: '/(screens)/BodyCalculatorScreen',
      color: ACCENT_BLUE,
      image: 'https://api.a0.dev/assets/image?text=Body%20Type%20Calculator&aspect=1:1&seed=123',
    },
    {
      id: '2',
      title: 'Virtual Makeup Try-On',
      description: 'Try different makeup looks with our AR technology',
      icon: 'eye',
      screen: '/(screens)/MakeupTryOnScreen',
      color: ACCENT_BLUE,
      image: 'https://api.a0.dev/assets/image?text=Makeup%20Try-On&aspect=1:1&seed=456',
    },
    {
      id: '3',
      title: 'Weather-Based Outfits',
      description: 'Get outfit suggestions based on current weather',
      icon: 'cloud',
      screen: '/(screens)/WeatherOutfitScreen',
      color: ACCENT_BLUE,
      image: 'https://api.a0.dev/assets/image?text=Weather%20Outfits&aspect=1:1&seed=789',
    },
    {
      id: '4',
      title: 'AI Outfit Suggestions',
      description: 'Get personalized outfit recommendations from our AI',
      icon: 'shopping-bag',
      screen: '/(screens)/OutfitSuggestionsScreen',
      color: ACCENT_BLUE,
      image: 'https://api.a0.dev/assets/image?text=AI%20Outfit%20Suggestions&aspect=1:1&seed=101',
    },
    {
      id: '5',
      title: 'Virtual Try-On',
      description: 'Try clothes virtually before you buy them',
      icon: 'camera',
      screen: '/(screens)/VirtualTryOnScreen',
      color: ACCENT_BLUE,
      image: 'https://api.a0.dev/assets/image?text=Virtual%20Try-On&aspect=1:1&seed=112',
    },
    {
      id: '6',
      title: 'Wardrobe Matrix',
      description: 'Organize your wardrobe with our smart matrix system',
      icon: 'grid',
      screen: '/(screens)/WardrobeMatrixScreen',
      color: ACCENT_BLUE,
      image: 'https://api.a0.dev/assets/image?text=Wardrobe%20Matrix&aspect=1:1&seed=131',
    },
  ];

  const trendingStyles = [
    {
      id: '1',
      title: 'Summer Collection',
      description: 'Explore the latest summer trends',
      image: 'https://api.a0.dev/assets/image?text=Summer%20Collection&aspect=4:5&seed=summer2'
    },
    {
      id: '2',
      title: "Men's Fashion",
      description: 'Discover stylish menswear picks',
      image: 'https://api.a0.dev/assets/image?text=Mens%20Fashion&aspect=4:5&seed=mens'
    },
    {
      id: '3',
      title: 'Sustainable Fashion',
      description: 'Eco-friendly styles you’ll love',
      image: 'https://api.a0.dev/assets/image?text=Sustainable&aspect=4:5&seed=eco2'
    }
  ];

  const renderFeatureCard = ({ item, index }) => (
    <Animated.View
      style={{
        opacity: fadeAnims[index],
        transform: [{ scale: scaleAnims[index] }],
        width: CARD_W,
        marginBottom: GRID_GAP,
      }}
    >
      <TouchableOpacity
        style={styles.featureCardContainer}
        activeOpacity={0.9}
        onPress={() => router.push(item.screen)}
      >
        <View style={styles.featureIconPill}>
          <Feather name={item.icon} size={18} color={ACCENT_BLUE} />
        </View>
        <Text style={styles.featureTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.featureDescription} numberOfLines={2}>{item.description}</Text>
      </TouchableOpacity>
    </Animated.View>
  );

  const renderTrendingStyle = ({ item }) => (
    <TouchableOpacity style={styles.trendingCard}>
      <Card style={styles.trendingCardInner}>
        <Image source={{ uri: item.image }} style={styles.trendingImage} />
        <Text style={styles.trendingTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.trendingDesc} numberOfLines={1}>{item.description}</Text>
      </Card>
    </TouchableOpacity>
  );

  const QuickAction = ({ label, active = false, onPress }) => (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.pill, active ? styles.pillActive : styles.pillIdle]}
    >
      <Text style={[styles.pillText, active ? styles.pillTextActive : styles.pillTextIdle]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['right', 'left']}>
      <StatusBar barStyle={'dark-content'} backgroundColor={BG_CREAM} />
      <Animated.View style={[styles.floatHeader, { opacity: headerOpacity }]}>
        
      </Animated.View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        <View style={styles.topBar}>
          <TouchableOpacity onPress={()=>router.push("(tabs)/ProfileScreen")}>
            <Image
              source={{ uri: 'https://api.a0.dev/assets/image?text=Eva&aspect=1:1&seed=eva' }}
              style={styles.avatar}
            />
          </TouchableOpacity>
          <Text style={styles.appTitle}>Eleva</Text>
          <View style={styles.topActions}>
            <Feather name="search" size={22} color={TEXT_BLACK} />
          </View>
        </View>

        {/* <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.pillsRow}>
            <QuickAction label="Virtual Try-On" active onPress={() => router.push('/(screens)/VirtualTryOnScreen')} />
            <QuickAction label="Measurements" onPress={() => router.push('/(screens)/BodyCalculatorScreen')} />
            <QuickAction label="Outfit Recommendations" onPress={() => router.push('/(screens)/OutfitSuggestionsScreen')} />
            <QuickAction label="Favorites" onPress={() => router.push('/(screens)/WardrobeMatrixScreen')} />
          </View>
        </View> */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today’s Weather</Text>
          <Card style={styles.weatherCard}>
            <View style={styles.weatherLeft}>
              <Feather name="sun" size={24} color={TEXT_BLACK} />
              <View style={{ marginLeft: 10 }}>
                <Text style={styles.weatherMain}>{weather.condition}</Text>
                <Text style={styles.weatherSub}>{weather.temp}</Text>
              </View>
            </View>
            <Text style={styles.weatherLoc}>{weather.location}</Text>
          </Card>
        </View>

        <TouchableOpacity onPress={() => router.push('ChatScreen')} activeOpacity={0.9}>
          <Card style={styles.assistantCard}>
            <View style={styles.assistantLeft}>
              <View style={styles.assistantAvatar}>
                <Feather name="message-circle" size={22} color={ACCENT_BLUE} />
              </View>
              <View>
                <Text style={styles.assistantTitle}>Eva — Fashion Assistant</Text>
                <Text style={styles.assistantSubtitle}>Ask me anything about style</Text>
              </View>
            </View>
            <Feather name="chevron-right" size={22} color={TEXT_SECONDARY} />
          </Card>
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Features</Text>
          <View style={styles.featuresGrid}>
            {featureCards.map((item, index) => (
              <View key={item.id} style={{ width: CARD_W }}>
                {renderFeatureCard({ item, index })}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trending Styles</Text>
          <FlatList
            data={trendingStyles}
            keyExtractor={(i) => i.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingRight: 8 }}
            renderItem={renderTrendingStyle}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Style Tips</Text>
          <Card style={styles.tipCard}>
            <View style={styles.tipHeader}>
              <View style={styles.tipIcon}>
                <Feather name="info" size={18} color={ACCENT_BLUE} />
              </View>
              <Text style={styles.tipTitle}>Layering 101</Text>
            </View>
            <Text style={styles.tipBody}>
              Start with thin, fitted pieces and add thicker items to create depth and handle changing temperatures.
            </Text>
            <TouchableOpacity>
              <Text style={styles.tipLink}>Read More</Text>
            </TouchableOpacity>
          </Card>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG_CREAM },

  floatHeader: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    height: 56,
    backgroundColor: BG_CREAM,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: BORDER_COLOR,
    zIndex: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  floatHeaderTitle: { fontSize: 16, fontWeight: '600', color: TEXT_BLACK },

  scroll: { flex: 1 },
  scrollContent: { paddingTop: 56 + 12, paddingBottom: 40 },

  topBar: {
    paddingHorizontal: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  appTitle: { fontSize: 20, fontWeight: '700', color: TEXT_BLACK },
  avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: BORDER_COLOR },
  topActions: { flexDirection: 'row', alignItems: 'center', gap: 12 },

  section: { paddingHorizontal: 16, marginTop: 8, marginBottom: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: TEXT_BLACK, marginBottom: 12 },

  // Quick actions
  pillsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: {
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderWidth: 1,
  },
  pillIdle: { borderColor: BORDER_COLOR, backgroundColor: BG_CREAM },
  pillActive: { borderColor: ACCENT_BLUE, backgroundColor: ACCENT_BLUE },
  pillText: { fontSize: 13, fontWeight: '600' },
  pillTextIdle: { color: TEXT_BLACK },
  pillTextActive: { color: BG_CREAM },

  // Weather
  weatherCard: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    backgroundColor: BG_CREAM,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  weatherLeft: { flexDirection: 'row', alignItems: 'center' },
  weatherMain: { fontSize: 14, color: TEXT_BLACK, fontWeight: '600' },
  weatherSub: { fontSize: 12, color: TEXT_SECONDARY, marginTop: 2 },
  weatherLoc: { fontSize: 12, color: TEXT_SECONDARY },

  // Assistant
  assistantCard: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    backgroundColor: BG_CREAM,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  assistantLeft: { flexDirection: 'row', alignItems: 'center' },
  assistantAvatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#DCE6F1',
    alignItems: 'center', justifyContent: 'center',
    marginRight: 12
  },
  assistantTitle: { fontSize: 15, color: TEXT_BLACK, fontWeight: '600' },
  assistantSubtitle: { fontSize: 12, color: TEXT_SECONDARY, marginTop: 2 },

  // Features
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },
  featureCardContainer: {
    backgroundColor: BG_CREAM,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    padding: 14,
    minHeight: 130,
    justifyContent: 'flex-start'
  },
  featureIconPill: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#DCE6F1',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 10
  },
  featureTitle: { fontSize: 14, fontWeight: '600', color: TEXT_BLACK, marginBottom: 6 },
  featureDescription: { fontSize: 12, color: TEXT_SECONDARY },

  // Trending
  trendingCard: { marginRight: 14 },
  trendingCardInner: {
    padding: 10, paddingBottom: 12,
    borderRadius: 14, borderWidth: 1, borderColor: BORDER_COLOR,
    backgroundColor: BG_CREAM, width: 160
  },
  trendingImage: { width: '100%', height: 200, borderRadius: 10, marginBottom: 8 },
  trendingTitle: { fontSize: 14, fontWeight: '600', color: TEXT_BLACK },
  trendingDesc: { fontSize: 12, color: TEXT_SECONDARY, marginTop: 2 },

  // Tips
  tipCard: {
    borderRadius: 14,
    borderWidth: 1,
   
    backgroundColor: '#FFFFFF',
    padding: 14,
  },
  tipHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  tipIcon: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: '#F3F0FF',
    alignItems: 'center', justifyContent: 'center',
    marginRight: 10
  },
  tipTitle: { fontSize: 16, fontWeight: '600', color: TEXT_SECONDARY },
  tipBody: { fontSize: 13, color: TEXT_SECONDARY, lineHeight: 20, marginBottom: 10 },
  tipLink: { fontSize: 13, fontWeight: '600', color: 'purple' },
});

export default HomeScreen;
