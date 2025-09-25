import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from 'expo-router';

export default function Onboarding2() {
  const router = useRouter();
  const [selectedStyle, setSelectedStyle] = useState(null);

  const stylesList = [
    { id: 1, label: "Casual", image: require("../../assets/images/style1.png") },
    { id: 2, label: "Formal", image: require("../../assets/images/style2.png") },
    { id: 3, label: "Bohemian", image: require("../../assets/images/style3.png") },
    { id: 4, label: "Business", image: require("../../assets/images/style4.png") },
  ];

  const handleSelect = (style) => {
    setSelectedStyle(style.id);
    console.log("User selected style:", style.label);
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Header */}
      <View style={styles.header}>
      <TouchableOpacity onPress={() => router.push("/(screens)/Onboarding1")}>
      <Ionicons name="chevron-back" size={24} color="#000" />
    </TouchableOpacity>

        <Text style={styles.headerTitle}>Style Quiz</Text>
        <View style={{ width: 24 }} /> {/* placeholder to balance layout */}
      </View>

      {/* Progress Dots */}
         <View style={styles.dotsContainer}>
              <View style={styles.dotInactive} />
              <View style={styles.dotActive} />
              <View style={styles.dotInactive} />
              <View style={styles.dotInactive} />
              <View style={styles.dotInactive} />
            </View>

      {/* Question */}
      <Text style={styles.question}>What's your preferred style?</Text>

      {/* Options */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {stylesList.map((style) => (
          <TouchableOpacity
            key={style.id}
            style={[
              styles.optionContainer,
              selectedStyle === style.id && styles.selectedOption,
            ]}
            onPress={() => handleSelect(style)}
          >
            <Image source={style.image} style={styles.optionImage} resizeMode="cover" />
            <Text style={styles.optionText}>{style.label}</Text>
          </TouchableOpacity>
        ))}

        {/* Next Button */}
        <TouchableOpacity style={styles.nextButton} onPress={()=>router.push("/(screens)/Onboarding3")}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
  },
  
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 12,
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
  question: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
    marginTop: 10,
  },
  optionContainer: {
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "transparent",
    zIndex:0,
  },
  optionText: {
    position:"absolute",
    bottom:0,
    right:0,
    fontSize: 20,
    fontFamily:"Poppins_500Medium",
    padding:10,
    fontWeight: "500",
    textAlign: "center",
    marginTop: 10,
    zIndex:1,
  },
  selectedOption: {
    borderColor: "#000",
  },
  optionImage: {
    width: "100%",
    height: 120,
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
