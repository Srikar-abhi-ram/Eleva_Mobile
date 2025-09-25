import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Animated, 
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { InputField, Button } from '../../components/UIComponents';
import * as Animatable from 'react-native-animatable';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const router = useRouter();

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);
  
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }
    try {
      setIsLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      Alert.alert("Success", "Login Successful");
      router.push('/(tabs)/HomeScreen');
    } catch (error) {
      Alert.alert("Login Failed", error.message);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSignup = () => {
    router.push('/auth/signup');
  };
  
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
     
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoid}
        >
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Logo Section */}
            <Animated.View 
              style={[
                styles.logoContainer, 
                { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
              ]}
            >
              <Animatable.View 
                animation="pulse" 
                iterationCount="infinite" 
                duration={2000}
                style={styles.logoWrapper}
              >
                <LinearGradient
                  colors={['#FBF9E4', '#5B88B2']}
                  style={styles.logoBackground}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.logoText}>Eleva</Text>
                </LinearGradient>
              </Animatable.View>
              <Text style={styles.tagline}>
                Elevate Your Fashion Game
              </Text>
            </Animated.View>
            
            {/* Form Section */}
            <Animated.View 
              style={[
                styles.formContainer,
                { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
              ]}
            >
              <Text style={styles.welcomeText}>Welcome Back</Text>
              <Text style={styles.subtitleText}>
                Sign in to continue to your fashion journey
              </Text>
              
              <View style={styles.form}>
                <InputField
                  label="Email"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  icon={<Feather name="mail" size={20} color="#5B88B2" />}
                />
                
                <InputField
                  label="Password"
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  secureTextEntry={!showPassword}
                  icon={<Feather name="lock" size={20} color="#5B88B2" />}
                  rightIcon={
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                      <Feather 
                        name={showPassword ? "eye-off" : "eye"} 
                        size={20} 
                        color="#5B88B2" 
                      />
                    </TouchableOpacity>
                  }
                />
                
                <TouchableOpacity style={styles.forgotPassword}>
                  <Text style={styles.forgotPasswordText}>
                    Forgot Password?
                  </Text>
                </TouchableOpacity>
                
                <Button
                  title="Sign In"
                  onPress={handleLogin}
                  loading={isLoading}
                  style={styles.loginButton}
                  textStyle={{ color: '#FBF9E4' }}
                  gradientColors={['#5B88B2', '#122C4F']}
                />
              </View>
            </Animated.View>
            
            {/* Signup Link */}
            <Animated.View style={[styles.signupContainer, { opacity: fadeAnim }]}>
              <Text style={styles.noAccountText}>Don't have an account?</Text>
              <TouchableOpacity onPress={handleSignup}>
                <Text style={styles.signupText}>Sign Up</Text>
              </TouchableOpacity>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>

    </View>
  );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: { flex: 1,  
    backgroundColor: "#FBF9E4",
    alignItems: "center",
    justifyContent: "center", },
  gradient: { flex: 1 },
  keyboardAvoid: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    alignItems: 'center',
  },
  logoContainer: { alignItems: 'center', marginBottom: 30 },
  logoWrapper: {
    width: 100, height: 100, borderRadius: 50, overflow: 'hidden',
    marginBottom: 16, elevation: 10, shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8,
  },
  logoBackground: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logoText: { color: '#000', fontSize: 20, fontWeight: 'bold' },
  tagline: { fontSize: 18, fontWeight: '600', color: '#000000', textAlign: 'center' },
  formContainer: {
    width: width - 40, borderRadius: 20, padding: 24,
    backgroundColor: 'white',
    shadowColor: '#000', shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1, shadowRadius: 20, elevation: 5, marginBottom: 20,
  },
  welcomeText: { fontSize: 24, fontWeight: 'bold', color: '#122C4F', marginBottom: 8 },
  subtitleText: { fontSize: 14, color: '#5B88B2', marginBottom: 24 },
  form: { width: '100%' },
  forgotPassword: { alignSelf: 'flex-end', marginBottom: 24 },
  forgotPasswordText: { fontSize: 14, fontWeight: '500', color: '#5B88B2' },
  loginButton: { marginBottom: 24 ,backgroundColor:"#122c4F"},
  signupContainer: { flexDirection: 'row', marginTop: 20 },
  noAccountText: { fontSize: 14, marginRight: 5, color: '#000000' },
  signupText: { fontSize: 14, fontWeight: 'bold', color: '#122c4F' },
});

export default LoginScreen;
