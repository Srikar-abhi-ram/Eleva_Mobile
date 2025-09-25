import React, { useRef, useEffect, useState } from "react";
import { View, Text, StyleSheet, Animated, PanResponder, Dimensions, Platform, ActivityIndicator } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from "expo-image";
import { AntDesign } from "@expo/vector-icons";
import { Easing } from "react-native";
import LoginScreen from "./auth/login"; 
import { auth } from "../firebase"; // your firebase config
import { onAuthStateChanged } from "firebase/auth";
import HomeScreen from "../app/(tabs)/HomeScreen";

const { height, width } = Dimensions.get("window");

export default function SplashOverlay() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // show loader while checking
  const translateY = useRef(new Animated.Value(0)).current;
  const arrowAnim = useRef(new Animated.Value(0)).current;

  // PanResponder for swipe
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => Math.abs(gestureState.dy) > 5,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 0) return;
        translateY.setValue(gestureState.dy);
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy < -100) {
          Animated.timing(translateY, {
            toValue: -height,
            duration: 400,
            useNativeDriver: true,
          }).start();
        } else {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  // Animate arrow
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(arrowAnim, {
          toValue: -15,
          duration: 500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(arrowAnim, {
          toValue: 0,
          duration: 500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  // Check Firebase user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // If user is already logged in, skip splash/login
  if (user) {
    return <HomeScreen />;
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Login screen always in the background */}
      <LoginScreen />

      {/* Splash overlay */}
      <Animated.View
        style={[StyleSheet.absoluteFillObject, { transform: [{ translateY }] }]}
        {...panResponder.panHandlers}
      >
        <View style={styles.container}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1617883141545-8a35b52ff90d?w=1080",
            }}
            style={styles.heroImage}
          />
          <Text style={styles.title}>Eleva</Text>
          <View style={styles.underline} />
          <Text style={styles.subtitle}>Your Personal Fashion Design Assistant</Text>
          <Animated.View
            style={{ position: "absolute", bottom: 40, transform: [{ translateY: arrowAnim }] }}
          >
            <AntDesign name="arrowup" size={28} color="#5B88B2" />
          </Animated.View>
          <Text style={styles.swipeHint}> Swipe up to continue</Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FBF9E4",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  heroImage: {
    width: width * 0.7,
    height: height * 0.4,
    marginBottom: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    color: "#122C4F",
    fontFamily: Platform.OS === "ios" ? "Avenir Next" : "sans-serif",
  },
  underline: {
    width: 60,
    height: 3,
    backgroundColor: "#5B88B2",
    marginVertical: 10,
    borderRadius: 2,
  },
  subtitle: {
    fontSize: 16,
    color: "#000000",
    textAlign: "center",
    paddingHorizontal: 20,
  },
  swipeHint: {
    position: "absolute",
    bottom: 40,
    marginTop:50,
    fontSize: 14,
    color: "#122C4F",
    opacity: 0.7,
  },
});
