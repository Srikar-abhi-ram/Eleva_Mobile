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
  TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../utils/theme';
// import BodyModelPreview fr'./BodyModelPreviewiew';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import Svg, { Path, Circle, Line } from 'react-native-svg';

const { width, height } = Dimensions.get('window');


const MeasurementInput = ({ label, value, onChangeText, unit }) => {
  const inputAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(inputAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);
  
  return (
    <Animated.View 
      style={[
        styles.inputContainer,
        {
          opacity: inputAnim,
          transform: [
            { 
              translateY: inputAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              })
            }
          ]
        }
      ]}
    >
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          keyboardType="numeric"
          placeholderTextColor="#999"
        />
        <Text style={styles.inputUnit}>{unit}</Text>
      </View>
    </Animated.View>
  );
};

const BodyTypeCard = ({ title, description, image, isSelected, onSelect }) => {
  return (
    <TouchableOpacity 
      style={[
        styles.bodyTypeCard,
        isSelected && styles.bodyTypeCardSelected
      ]}
      onPress={onSelect}
      activeOpacity={0.9}
    >
      <Image source={{ uri: image }} style={styles.bodyTypeImage} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.7)']}
        style={styles.bodyTypeGradient}
      />
      <View style={styles.bodyTypeContent}>
        <Text style={styles.bodyTypeTitle}>{title}</Text>
        <Text style={styles.bodyTypeDescription}>{description}</Text>
      </View>
      {isSelected && (
        <View style={styles.selectedIndicator}>
          <Feather name="check-circle" size={24} color="#7F5AF0" />
        </View>
      )}
    </TouchableOpacity>
  );
};

const BodyCalculatorScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const scrollY = useRef(new Animated.Value(0)).current;
  const [gender, setGender] = useState('female'); // or 'male'

  // State for measurements
  const [height, setHeight] = useState('170');
  const [weight, setWeight] = useState('65');
  const [chest, setChest] = useState('90');
  const [waist, setWaist] = useState('75');
  const [hips, setHips] = useState('95');
  const [selectedBodyType, setSelectedBodyType] = useState(null);
  
  // Animation values
  const modelOpacity = useRef(new Animated.Value(0)).current;
  const modelScale = useRef(new Animated.Value(0.9)).current;
  const resultsOpacity = useRef(new Animated.Value(0)).current;
  
  // Body types
    // Body types
    const bodyTypes = [
      {
        id: 'hourglass',
        title: 'Hourglass',
        description: 'Balanced shoulders and hips with a defined waist',
        image: 'https://api.a0.dev/assets/image?text=Hourglass%20Body%20Type%20Fashion%20Silhouette&aspect=1:1&seed=body1'
      },
      {
        id: 'rectangle',
        title: 'Rectangle',
        description: 'Straight figure with similar measurements throughout',
        image: 'https://api.a0.dev/assets/image?text=Rectangle%20Body%20Type%20Fashion%20Silhouette&aspect=1:1&seed=body2'
      },
      {
        id: 'pear',
        title: 'Pear',
        description: 'Narrower shoulders with wider hips',
        image: 'https://api.a0.dev/assets/image?text=Pear%20Body%20Type%20Fashion%20Silhouette&aspect=1:1&seed=body3'
      },
      {
        id: 'apple',
        title: 'Apple',
        description: 'Fuller midsection with slimmer legs',
        image: 'https://api.a0.dev/assets/image?text=Apple%20Body%20Type%20Fashion%20Silhouette&aspect=1:1&seed=body4'
      },
    ];
    
    // Calculate results when measurements change
    useEffect(() => {
      if (height && weight && chest && waist && hips) {
        // Show results with animation
        Animated.sequence([
          Animated.parallel([
            Animated.timing(modelOpacity, {
              toValue: 1,
              duration: 600,
              useNativeDriver: true,
            }),
            Animated.timing(modelScale, {
              toValue: 1,
              duration: 600,
              useNativeDriver: true,
            }),
          ]),
          Animated.timing(resultsOpacity, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
        ]).start();
      }
    }, [height, weight, chest, waist, hips]);
    
    // Calculate body type based on measurements
    const calculateBodyType = () => {
      const waistToHip = parseFloat(waist) / parseFloat(hips);
      const shoulderToHip = parseFloat(chest) / parseFloat(hips);
      
      if (waistToHip <= 0.75 && shoulderToHip >= 0.95 && shoulderToHip <= 1.05) {
        return 'hourglass';
      } else if (waistToHip >= 0.8 && shoulderToHip >= 0.95 && shoulderToHip <= 1.05) {
        return 'rectangle';
      } else if (shoulderToHip < 0.95) {
        return 'pear';
      } else {
        return 'apple';
      }
    };
    
    // Calculate BMI
    const calculateBMI = () => {
      const heightInM = parseFloat(height) / 100;
      const weightInKg = parseFloat(weight);
      
      if (heightInM > 0 && weightInKg > 0) {
        return (weightInKg / (heightInM * heightInM)).toFixed(1);
      }
      return '0';
    };
    const generateBodyShapePath = (chest, waist, hips, gender) => {
      const c = parseFloat(chest);
      const w = parseFloat(waist);
      const h = parseFloat(hips);
    
      // Normalize
      const scale = 1.2;
      const top = 80 + (gender === 'male' ? -5 : 0);
      const cWidth = c * scale;
      const wWidth = w * scale;
      const hWidth = h * scale;
    
      return `
        M 100,20
        C ${100 - cWidth / 2},${top} ${100 - wWidth / 2},150 ${100 - hWidth / 2},230
        L ${100 + hWidth / 2},230
        C ${100 + wWidth / 2},150 ${100 + cWidth / 2},${top} 100,20
        Z
      `;
    };
    useEffect(() => {
      const updatedBMI = calculateBMI();
      const updatedBodyType = calculateBodyType();
    
      setSelectedBodyType(updatedBodyType);
    }, [height, weight, chest, waist, hips]);
    
    
    // Header animation
    const headerOpacity = scrollY.interpolate({
      inputRange: [0, 100],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    });
    
  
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
        <Text style={[styles.headerTitle, { color: theme.text.primary }]}>Body Calculator</Text>
        <View style={styles.headerRight} />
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
          <Text style={[styles.screenTitle, { color: theme.text.primary }]}>Body Calculator</Text>
        </View>
        
        {/* Description */}
        <Text style={[styles.description, { color: theme.text.secondary }]}>
          Enter your measurements to discover your body type and get personalized style recommendations.
        </Text>
        
        {/* 3D Model Visualization */}
        <Animated.View 
          style={[
            styles.modelContainer,
            {
              opacity: modelOpacity,
              transform: [{ scale: modelScale }]
            }
          ]}
        >
          <Image 
            source={{ uri: 'https://api.a0.dev/assets/image?text=3D%20Body%20Model%20Fashion%20Customizable%20Measurements&aspect=1:1&seed=bodymodel' }}
            style={styles.modelImage}
            resizeMode="contain"
          />

{/* <View style={styles.bodyShapeContainer}>
  <Svg width={200} height={400} viewBox="0 0 200 400">
    <Path
      d={generateBodyShapePath(chest, waist, hips, gender)}
      fill={gender === 'female' ? '#C084FC' : '#60A5FA'}
      opacity={0.8}
    />
  </Svg>
</View> */}

          {/* Measurement Indicators */}
          <View style={[styles.measurementIndicator, styles.chestIndicator]}>
            <Text style={styles.measurementValue}>{chest}cm</Text>
          </View>
          <View style={[styles.measurementIndicator, styles.waistIndicator]}>
            <Text style={styles.measurementValue}>{waist}cm</Text>
          </View>
          <View style={[styles.measurementIndicator, styles.hipsIndicator]}>
            <Text style={styles.measurementValue}>{hips}cm</Text>
          </View>
        </Animated.View>
        
        {/* Measurement Inputs */}
        <View style={styles.measurementsContainer}>
          <Text style={[styles.sectionTitle, { color: theme.text.primary }]}>Your Measurements</Text>
          
          <View style={styles.sliderContainer}>
            <View style={styles.sliderLabelContainer}>
              <Text style={[styles.sliderLabel, { color: theme.text.primary }]}>Height</Text>
              <Text style={[styles.sliderValue, { color: theme.primary }]}>{height} cm</Text>
            </View>
            <Slider
              style={styles.slider}
              minimumValue={140}
              maximumValue={210}
              step={1}
              value={parseFloat(height)}
              onValueChange={(value) => setHeight(value.toString())}
              minimumTrackTintColor={theme.primary}
              maximumTrackTintColor={theme.border}
              thumbTintColor={theme.primary}
            />
          </View>
          
          <View style={styles.sliderContainer}>
            <View style={styles.sliderLabelContainer}>
              <Text style={[styles.sliderLabel, { color: theme.text.primary }]}>Weight</Text>
              <Text style={[styles.sliderValue, { color: theme.primary }]}>{weight} kg</Text>
            </View>
            <Slider
              style={styles.slider}
              minimumValue={40}
              maximumValue={120}
              step={1}
              value={parseFloat(weight)}
              onValueChange={(value) => setWeight(value.toString())}
              minimumTrackTintColor={theme.primary}
              maximumTrackTintColor={theme.border}
              thumbTintColor={theme.primary}
            />
          </View>
          
          <View style={styles.inputRow}>
            <MeasurementInput 
              label="Chest" 
              value={chest} 
              onChangeText={setChest} 
              unit="cm" 
            />
            <MeasurementInput 
              label="Waist" 
              value={waist} 
              onChangeText={setWaist} 
              unit="cm" 
            />
            <MeasurementInput 
              label="Hips" 
              value={hips} 
              onChangeText={setHips} 
              unit="cm" 
            />
          </View>
        </View>
        
        {/* Results Section */}
        <Animated.View 
          style={[
            styles.resultsContainer,
            { 
              opacity: resultsOpacity,
              backgroundColor: theme.background.card,
              borderColor: theme.border,
            }
          ]}
        >
          <LinearGradient
            colors={['rgba(127, 90, 240, 0.1)', 'rgba(44, 182, 125, 0.1)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.resultGradient}
          />
          
          <Text style={[styles.resultTitle, { color: theme.text.primary }]}>Your Results</Text>
          
          <View style={styles.resultRow}>
            <View style={styles.resultItem}>
              <Text style={[styles.resultLabel, { color: theme.text.secondary }]}>BMI</Text>
              <Text style={[styles.resultValue, { color: theme.text.primary }]}>{calculateBMI()}</Text>
              <Text style={[styles.resultSubtext, { color: theme.text.secondary }]}>
                {parseFloat(calculateBMI()) < 18.5 ? 'Underweight' : 
                 parseFloat(calculateBMI()) < 25 ? 'Normal' : 
                 parseFloat(calculateBMI()) < 30 ? 'Overweight' : 'Obese'}
              </Text>
            </View>
            
            <View style={styles.resultDivider} />
            
            <View style={styles.resultItem}>
              <Text style={[styles.resultLabel, { color: theme.text.secondary }]}>Body Type</Text>
              <Text style={[styles.resultValue, { color: theme.text.primary }]}>
                {bodyTypes.find(type => type.id === calculateBodyType())?.title || 'Calculating...'}
              </Text>
              <Text style={[styles.resultSubtext, { color: theme.text.secondary }]}>
                Based on your proportions
              </Text>
            </View>
          </View>
        </Animated.View>
        
        {/* Body Type Selection */}
        <View style={styles.bodyTypeSection}>
          <Text style={[styles.sectionTitle, { color: theme.text.primary }]}>Select Your Body Type</Text>
          <Text style={[styles.sectionSubtitle, { color: theme.text.secondary }]}>
            Choose the body type that best represents you
          </Text>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.bodyTypeScrollContent}
          >
            {bodyTypes.map((type) => (
              <BodyTypeCard
                key={type.id}
                title={type.title}
                description={type.description}
                image={type.image}
                isSelected={selectedBodyType === type.id}
                onSelect={() => setSelectedBodyType(type.id)}
              />
            ))}
          </ScrollView>
        </View>
        
        {/* Recommendations */}
        <View style={styles.recommendationsContainer}>
          <Text style={[styles.sectionTitle, { color: theme.text.primary }]}>Style Recommendations</Text>
          
          <View style={[styles.recommendationCard, { backgroundColor: theme.background.card, borderColor: theme.border }]}>
            <View style={styles.recommendationHeader}>
              <Feather name="check-circle" size={20} color={theme.primary} />
              <Text style={[styles.recommendationTitle, { color: theme.text.primary }]}>
                Recommended Styles
              </Text>
            </View>
            
            <Text style={[styles.recommendationText, { color: theme.text.secondary }]}>
              {selectedBodyType === 'hourglass' ? 
                'Fitted dresses, high-waisted bottoms, wrap styles that accentuate your waist.' :
               selectedBodyType === 'rectangle' ?
                'Layered tops, belted waists, ruffles and details to create curves.' :
               selectedBodyType === 'pear' ?
                'A-line skirts, boat necks, structured tops to balance proportions.' :
               selectedBodyType === 'apple' ?
                'Empire waists, V-necks, flared bottoms to create balance.' :
                'Complete your measurements to get personalized recommendations.'}
            </Text>
          </View>
          
          <View style={[styles.recommendationCard, { backgroundColor: theme.background.card, borderColor: theme.border }]}>
            <View style={styles.recommendationHeader}>
              <Feather name="x-circle" size={20} color={theme.error} />
              <Text style={[styles.recommendationTitle, { color: theme.text.primary }]}>
                Styles to Avoid
              </Text>
            </View>
            
            <Text style={[styles.recommendationText, { color: theme.text.secondary }]}>
              {selectedBodyType === 'hourglass' ? 
                'Boxy silhouettes, shapeless garments that hide your natural waist.' :
               selectedBodyType === 'rectangle' ?
                "Shapeless styles, straight-cut dresses that don't define the waist." :
               selectedBodyType === 'pear' ?
                'Skinny jeans, tight bottoms, large pockets on hips or thighs.' :
               selectedBodyType === 'apple' ?
                'Clingy fabrics around midsection, low-rise pants, bulky tops.' :
                'Complete your measurements to get personalized recommendations.'}
            </Text>
          </View>
        </View>
        
        {/* Save Button */}
        <TouchableOpacity 
          style={[styles.saveButton, { backgroundColor: theme.primary }]}
          activeOpacity={0.8}
        >
          <Text style={styles.saveButtonText}>Save to My Profile</Text>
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
  genderToggleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 12,
  },
  genderButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#aaa',
    marginHorizontal: 6,
  },
  genderButtonSelected: {
    backgroundColor: '#7F5AF0',
    borderColor: '#7F5AF0',
  },

  bodyShapeContainer: {
    alignItems: 'center',
    marginVertical: 16,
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
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 16,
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
  },
  modelImage: {
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: 20,
  },
  measurementIndicator: {
    position: 'absolute',
    backgroundColor: 'rgba(127, 90, 240, 0.9)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  chestIndicator: {
    top: '25%',
    right: '10%',
  },
  waistIndicator: {
    top: '45%',
    left: '10%',
  },
  hipsIndicator: {
    bottom: '25%',
    right: '15%',
  },
  measurementValue: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  measurementsContainer: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  sliderContainer: {
    marginBottom: 16,
  },
  sliderLabelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sliderLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  sliderValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  inputContainer: {
    flex: 1,
    marginHorizontal: 4,
  },
  inputLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 44,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  inputUnit: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  resultsContainer: {
    margin: 16,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  resultGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  resultItem: {
    alignItems: 'center',
    flex: 1,
  },
  resultDivider: {
    width: 1,
    height: 50,
    backgroundColor: '#ddd',
  },
  resultLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  resultSubtext: {
    fontSize: 12,
  },
  bodyTypeSection: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionSubtitle: {
    fontSize: 14,
    marginBottom: 16,
  },
  bodyTypeScrollContent: {
    paddingRight: 16,
    paddingBottom: 8,
  },
  bodyTypeCard: {
    width: 160,
    height: 220,
    marginRight: 12,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  bodyTypeCardSelected: {
    borderColor: '#7F5AF0',
  },
  bodyTypeImage: {
    width: '100%',
    height: '100%',
  },
  bodyTypeGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  bodyTypeContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
  },
  bodyTypeTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  bodyTypeDescription: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    lineHeight: 16,
  },
  selectedIndicator: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 2,
  },
  recommendationsContainer: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  recommendationCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
  },
  recommendationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  recommendationText: {
    fontSize: 14,
    lineHeight: 20,
  },
  saveButton: {
    marginHorizontal: 16,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomSpacing: {
    height: 40,
  },
});

export default BodyCalculatorScreen;