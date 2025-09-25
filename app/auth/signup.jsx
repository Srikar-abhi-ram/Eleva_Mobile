import React, { useState, useRef } from 'react';
import { useRouter } from 'expo-router';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Animated, 
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../../utils/theme';
import { InputField, Button } from '../../components/UIComponents';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase';
const SignUp = () => {
  const { theme, isDark } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

const router = useRouter();

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  
  React.useEffect(() => {
    // Start animations when component mounts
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
  
  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) {
      // Show error
      return;
    }
    
    if (password !== confirmPassword) {
      // Show error
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert('Signup successful!');
      router.push('/(screens)/Onboarding1');
      //handleLogin();
      // router.push('/auth/login');
    } catch (error) {
      alert(error.message);
    }
    finally{
      setIsLoading(false)
    }
   
  };
  
  const handleLogin = () => {
    router.push('/auth/login');
  };
  
  return (
    <View style={styles.container}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <LinearGradient
        colors={[theme.background.gradient.start, theme.background.gradient.end]}
        style={styles.gradient}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoid}
        >
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >    
            <Animated.View 
              style={[
                styles.headerContainer, 
                { 
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }]
                }
              ]}
            >
              <Text style={[styles.headerText, { color: theme.text.primary }]}>
                Create Account
              </Text>
              <Text style={[styles.subheaderText, { color: theme.text.secondary }]}>
                Join the fashion revolution
              </Text>
            </Animated.View>
            
            <Animated.View 
              style={[
                styles.formContainer,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                  backgroundColor: theme.background.card,
                }
              ]}
            >
              <View style={styles.form}>
                <InputField
                  label="Full Name"
                  value={name}
                  onChangeText={setName}
                  placeholder="Enter your full name"
                  autoCapitalize="words"
                  icon={<Feather name="user" size={20} color={theme.text.secondary} />}
                />
                
                <InputField
                  label="Email"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  icon={<Feather name="mail" size={20} color={theme.text.secondary} />}
                />
                
                <InputField
                  label="Password"
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Create a password"
                  secureTextEntry={!showPassword}
                  icon={<Feather name="lock" size={20} color={theme.text.secondary} />}
                  rightIcon={
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                      <Feather 
                        name={showPassword ? "eye-off" : "eye"} 
                        size={20} 
                        color={theme.text.secondary} 
                      />
                    </TouchableOpacity>
                  }
                />
                
                <InputField
                  label="Confirm Password"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Confirm your password"
                  secureTextEntry={!showConfirmPassword}
                  icon={<Feather name="lock" size={20} color={theme.text.secondary} />}
                  rightIcon={
                    <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                      <Feather 
                        name={showConfirmPassword ? "eye-off" : "eye"} 
                        size={20} 
                        color={theme.text.secondary} 
                      />
                    </TouchableOpacity>
                  }
                />
                
                <View style={styles.termsContainer}>
                  <TouchableOpacity style={styles.checkbox}>
                    <Feather 
                      name="check-square" 
                      size={18} 
                      color={theme.primary} 
                    />
                  </TouchableOpacity>
                  <Text style={[styles.termsText, { color: theme.text.secondary }]}>
                    I agree to the <Text style={{ color: theme.primary }}>Terms of Service</Text> and <Text style={{ color: theme.primary }}>Privacy Policy</Text>
                  </Text>
                </View>
                
                <Button
                  title="Create Account"
                  onPress={handleSignup}
                  loading={isLoading}
                  style={styles.signupButton}
                />
{/*                 
                <View style={styles.divider}>
                  <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
                  <Text style={[styles.dividerText, { color: theme.text.secondary }]}>
                    or sign up with
                  </Text>
                  <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
                </View> */}
                
                {/* <View style={styles.socialButtons}>
                  <TouchableOpacity 
                    style={[
                      styles.socialButton, 
                      { backgroundColor: isDark ? '#333' : '#fff', borderColor: theme.border }
                    ]}
                  >
                    <Feather name="facebook" size={20} color="#4267B2" />
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[
                      styles.socialButton, 
                      { backgroundColor: isDark ? '#333' : '#fff', borderColor: theme.border }
                    ]}
                  >
                    <Feather name="twitter" size={20} color="#1DA1F2" />
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[
                      styles.socialButton, 
                      { backgroundColor: isDark ? '#333' : '#fff', borderColor: theme.border }
                    ]}
                  >
                    <Feather name="github" size={20} color={isDark ? '#fff' : '#000'} />
                  </TouchableOpacity>
                </View> */}
              </View>
            </Animated.View>
            
            <Animated.View 
              style={[
                styles.loginContainer,
                {
                  opacity: fadeAnim,
                }
              ]}
            >
              <Text style={[styles.haveAccountText, { color: theme.text.secondary }]}>
                Already have an account?
              </Text>
              <TouchableOpacity onPress={handleLogin}>
                <Text style={[styles.loginText, { color: theme.primary }]}>
                  Sign In
                </Text>
              </TouchableOpacity>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </View>
  );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FBF9E4",
  },
  gradient: {
    flex: 1,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 40,
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subheaderText: {
    fontSize: 16,
  },
  formContainer: {
    width: width - 40,
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
    marginBottom: 20,
  },
  form: {
    width: '100%',
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  checkbox: {
    marginRight: 10,
  },
  termsText: {
    flex: 1,
    fontSize: 14,
     color: '#122C4F'
  },
  signupButton: {
    marginBottom: 24,
    backgroundColor:"#122c4F"
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  haveAccountText: {
    fontSize: 14,
    marginRight: 5,
  },
  loginText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default SignUp;