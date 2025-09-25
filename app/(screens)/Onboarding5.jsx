import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function UploadWardrobeScreen() {
  const router = useRouter();
  const uploadedItems = [
    require("../../assets/images/item1.png"),
    require("../../assets/images/item2.png"),
    require("../../assets/images/item3.png"),
    require("../../assets/images/item4.png"),
    // require("../../assets/images/item5.png"),
    // require("../../assets/images/item6.png"),
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity>
            <Ionicons name="chevron-back" size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Title */}
        <View style={styles.dotsContainer}>
                        <View style={styles.dotInactive} />
                        <View style={styles.dotInactive} />
                        <View style={styles.dotInactive} />
                        <View style={styles.dotInactive} />
                        <View style={styles.dotActive} />
                      </View>
        <Text style={styles.title}>Upload your wardrobe</Text>
        <Text style={styles.subtitle}>
          Take photos of your clothes or select from your gallery. This helps us
          understand your style and recommend colors that complement your wardrobe.
        </Text>

        {/* Uploaded Items */}
        <View style={styles.grid}>
          {uploadedItems.map((item, index) => (
            <View key={index} style={styles.imageWrapper}>
              <Image source={item} style={styles.itemImage} resizeMode="cover" />
            </View>
          ))}
          {/* Add More Items */}
          <TouchableOpacity style={styles.addMore}>
            <Ionicons name="add" size={28} color="#555" />
            <Text style={styles.addMoreText}>Add More Items</Text>
          </TouchableOpacity>
        </View>

        {/* Complete Button */}
        <TouchableOpacity
          style={styles.completeButton}
          onPress={() => console.log("Wardrobe uploaded:", uploadedItems)}
        >
          <Text style={styles.completeButtonText} onPress={()=>router.push("/(tabs)/HomeScreen")}>Complete</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 16 },
  header: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  stepText: { fontSize: 14, marginLeft: 10, color: "#666" },
  title: { fontSize: 18, fontWeight: "700", marginTop: 16 , textAlign: "center" },
  subtitle: { fontSize: 13, color: "#666", marginVertical: 12 , textAlign: "center", marginHorizontal: 20 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 10,
    marginHorizontal: 20,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 12,
  },
  imageWrapper: {
    width: "48%",
    aspectRatio: 1,
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 12,
  },
  itemImage: { width: "100%", height: "100%" },
  addMore: {
    width: "48%",
    aspectRatio: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    backgroundColor: "#fafafa",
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
  addMoreText: { fontSize: 13, color: "#555", marginTop: 4 },
  completeButton: {
    backgroundColor: "#dbe7ff",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 40,
    marginHorizontal: 40,
  },
  completeButtonText: { fontSize: 16, fontWeight: "600", color: "#000" },
});
