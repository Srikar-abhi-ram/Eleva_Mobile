import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import { useRouter } from 'expo-router';

export default function Onboarding1() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Skip Button */}
      <View style={styles.skipContainer}>
        <TouchableOpacity onPress={()=>router.push("(tabs)/HomeScreen")}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Progress Dots */}
      <View style={styles.dotsContainer}>
        <View style={styles.dotActive} />
        <View style={styles.dotInactive} />
        <View style={styles.dotInactive} />
        <View style={styles.dotInactive} />
        <View style={styles.dotInactive} />
      </View>

      {/* Title */}
      <Text style={styles.title}>Meet Eva, your personal stylist</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Eva is here to help you discover your style, organize your wardrobe, and look your best every day.
      </Text>

      {/* Illustration */}
      <Image
        source={require("../../assets/images/eva-stylist.png")} // replace with your illustration
        style={styles.image}
        resizeMode="contain"
      />

      {/* Next Button */}
      <TouchableOpacity style={styles.nextButton} onPress={()=>router.push("/(screens)/Onboarding2")}>
        <Text style={styles.nextButtonText} >Next</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    justifyContent: "space-between",
  },
  skipContainer: {
    alignItems: "flex-end",
    marginTop: 10,
    marginRight:20,
  },
  skipText: {
    fontSize: 16,
    color: "#555",
    fontWeight: "500",
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },
  dotActive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#000",
    marginHorizontal: 4,
  },
  dotInactive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ccc",
    marginHorizontal: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 20,
    color: "#000",
  },
  subtitle: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    marginHorizontal: 20,
    marginTop: 10,
    lineHeight: 22,
  },
  image: {
    width: "100%",
    height: 260,
    alignSelf: "center",
    marginVertical: 20,
  },
  nextButton: {
    backgroundColor: "#dbe7ff",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    margin:30,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
});
