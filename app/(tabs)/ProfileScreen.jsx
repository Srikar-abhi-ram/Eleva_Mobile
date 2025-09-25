import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Animated,
  Dimensions,
  StatusBar,
  Switch
} from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';

import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../utils/theme';
import { Card, SectionTitle } from '../../components/UIComponents';
import OnboardingProgress from '../(screens)/components/OnboardingProgress'
import { useRouter } from 'expo-router';
const ProfileScreen = () => {
  const navigation = useNavigation();
  const { theme, isDark, toggleTheme } = useTheme();
  const scrollY = useRef(new Animated.Value(0)).current;
  const router = useRouter();
  const [profile, setProfile] = useState({
    name: 'Sophia Carter',
    email: 'Fashion Enthusiast',
    bodyType: 'Hourglass',
    stylePreferences: ['Casual', 'Bohemian', 'Minimalist', 'Classic', 'Edgy'],
    favoriteColors: ['#253449', '#665E5C', '#C07B62'],
    measurements: {
      bust: '34"',
      waist: '26"',
      hips: '36"',
      shoulders: '15"',
      height: '5\'6"',
      weight: '120 lbs',
    },
    notifications: true,
    dataSharing: false,
  });

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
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

  const toggleNotifications = () => {
    setProfile(prev => ({
      ...prev,
      notifications: !prev.notifications,
    }));
  };
  const renderSettingItem = ({ icon, title, value, onToggle, description }) => {
    return (
      <View style={[styles.settingItem, { borderBottomColor: theme.border }]}>
        <View style={styles.settingIconContainer}>
          <View style={[styles.settingIcon, { backgroundColor: theme.primary + '20' }]}>
            <Feather name={icon} size={20} color={theme.primary} />
          </View>
        </View>
        <View style={styles.settingContent}>
          <Text style={[styles.settingTitle, { color: theme.text.primary }]}>{title}</Text>
          {description && (
            <Text style={[styles.settingDescription, { color: theme.text.secondary }]}>
              {description}
            </Text>
          )}
        </View>
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: '#767577', true: theme.primary + '80' }}
          thumbColor={value ? theme.primary : '#f4f3f4'}
        />
      </View>
    );
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      console.log('User signed out successfully');
      router.push('../auth/login'); // Redirect to auth screen
      // No need to navigate manually if using onAuthStateChanged
    } catch (error) {
      console.error('Logout error: ', error);
    }
  };
  const toggleDataSharing = () => {
    setProfile(prev => ({
      ...prev,
      dataSharing: !prev.dataSharing,
    }));
  };

  const renderTag = (tag, index) => (
    <View key={index} style={styles.tag}>
      <Text style={styles.tagText}>{tag}</Text>
    </View>
  );

  const renderColor = (color, index) => (
    <View key={index} style={styles.colorBox}>
      <View style={[styles.colorSwatch, { backgroundColor: color }]} />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Profile Top Section */}
        <View style={styles.profileTop}>
          <Image
             source={{ uri: 'https://api.a0.dev/assets/image?text=Eva&aspect=1:1&seed=eva' }}
            style={styles.profileImage}
          />
          <Text style={styles.profileName}>{profile.name}</Text>
          <Text style={styles.profileRole}>{profile.email}</Text>
        </View>
        <View>
          <OnboardingProgress/>
        </View>
        {/* Color Palette */}
        <View style={styles.paletteCard}>
          <LinearGradient
            colors={profile.favoriteColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.paletteGradient}
          />
          <Text style={styles.paletteText}>Based on your skin tone analysis</Text>
        </View>

        {/* Measurements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Measurements</Text>
          <View style={styles.measurementsGrid}>
            {Object.entries(profile.measurements).map(([key, value], i) => (
              <View style={styles.measurementItem} key={i}>
                <Text style={styles.measurementValue}>{value}</Text>
                <Text style={styles.measurementLabel}>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Style Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Style Preferences</Text>
          <View style={styles.tagsContainer}>
            {profile.stylePreferences.map(renderTag)}
          </View>
        </View>

        {/* Wardrobe */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Wardrobe</Text>
          <TouchableOpacity style={styles.wardrobeButton}>
            <Text style={styles.wardrobeButtonText}>View Wardrobe</Text>
          </TouchableOpacity>
        </View>

        <Animated.View 
          style={[
            styles.section,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
          ]}
        >
          <SectionTitle title="Settings" />
          <Card style={styles.settingsCard}>
            {renderSettingItem({
              icon: 'bell',
              title: 'Notifications',
              value: profile.notifications,
              onToggle: toggleNotifications,
              description: 'Receive style tips and outfit suggestions',
            })}
            
            {renderSettingItem({
              icon: 'share-2',
              title: 'Data Sharing',
              value: profile.dataSharing,
              onToggle: toggleDataSharing,
              description: 'Share anonymized data to improve recommendations',
            })}
            
            <TouchableOpacity 
              style={styles.settingButton}
              onPress={() => console.log('Privacy policy')}
            >
              <View style={styles.settingIconContainer}>
                <View style={[styles.settingIcon, { backgroundColor: theme.primary + '20' }]}>
                  <Feather name="shield" size={20} color={theme.primary} />
                </View>
              </View>
              <View style={styles.settingContent}>
                <Text style={[styles.settingTitle, { color: theme.text.primary }]}>
                  Privacy Policy
                </Text>
              </View>
              <Feather name="chevron-right" size={20} color={theme.text.secondary} />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.settingButton}
              onPress={() => console.log('Terms of service')}
            >
              <View style={styles.settingIconContainer}>
                <View style={[styles.settingIcon, { backgroundColor: theme.primary + '20' }]}>
                  <Feather name="file-text" size={20} color={theme.primary} />
                </View>
              </View>
              <View style={styles.settingContent}>
                <Text style={[styles.settingTitle, { color: theme.text.primary }]}>
                  Terms of Service
                </Text>
              </View>
              <Feather name="chevron-right" size={20} color={theme.text.secondary} />
            </TouchableOpacity>
          </Card>
        </Animated.View>
        
        {/* Logout Button */}
        <TouchableOpacity 
          style={[styles.logoutButton, { backgroundColor: isDark ? '#333' : '#F0F0F0' }]}
          onPress={() => navigation.navigate('Auth')}
        >
          <Text style={[styles.logoutText, { color: theme.text.primary }]} onPress={handleLogout}>
            Log Out
          </Text>
        </TouchableOpacity>
        
        <Text style={[styles.versionText, { color: theme.text.secondary }]}>
          Version 1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  profileTop: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 45,
    marginBottom: 12,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  profileRole: {
    fontSize: 14,
    color: '#7A7A7A',
    marginTop: 2,
  },
  paletteCard: {
    marginHorizontal: 20,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
  },
  paletteGradient: {
    height: 90,
    width: '100%',
  },
  paletteText: {
    fontSize: 12,
    color: '#7A7A7A',
    paddingVertical: 8,
    paddingHorizontal: 4,
    textAlign: 'center',
  },
  settingsCard: {
    padding: 0,
    marginTop:20,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  settingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  settingIconContainer: {
    marginRight: 16,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 12,
  },
  logoutButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom:16,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
  },
  versionText: {
    textAlign: 'center',
    fontSize: 12,
    marginBottom: 20,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#000',
  },
  measurementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: '#EAEAEA',
  },
  measurementItem: {
    width: '50%',
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#EAEAEA',
    paddingVertical: 14,
    alignItems: 'center',
  },
  measurementValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  measurementLabel: {
    fontSize: 12,
    color: '#7A7A7A',
    marginTop: 2,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: '#F3F3F3',
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 13,
    color: '#000',
  },
  wardrobeButton: {
    backgroundColor: '#F3F3F3',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  wardrobeButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000',
  },
  colorBox: {
    flexDirection: 'row',
  },
  colorSwatch: {
    width: width / 3,
    height: 90,
  },
});

export default ProfileScreen;