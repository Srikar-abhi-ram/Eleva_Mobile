import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { Button } from "@react-navigation/elements";

export default function Onboarding3() {
  const daytimeColors = ["#D9B8A8", "#3A89C9", "#B6B6B6", "#C7B3E5"];
  const nighttimeColors = ["#0E4A47", "#7C1F2C", "#4C4C4C", "#2E2E2E"];
  const avoidColors = ["#D4D800", "#E86B1D", "#F08BA3", "#FF5B7F"];

  const [userImage, setUserImage] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showColorPalete,setShowColorPalete] = useState(false);
  const router = useRouter();
const analyzeUserSkin = async()=>{
  try{
    setIsLoading(true);
    setTimeout(()=>{
      setShowColorPalete(true);
    },2000)
  }catch(e){
     console.log(e)
  }finally{
    setIsLoading(false);
  }

}
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 1,
    });

    if (!result.canceled) {
      setUserImage(result.assets[0].uri);
    }
  };

  const handleColorSelect = (color) => {
    setSelectedColor(color);
  };

  const renderColorGrid = (colors) => {
    return (
      <View style={styles.colorGrid}>
        {colors.map((color, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.colorBox, { backgroundColor: color }]}
            onPress={() => handleColorSelect(color)}
          />
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
       <View style={styles.skipContainer}>
                    <TouchableOpacity onPress={()=>router.push("/(screens)/Onboarding4")}>
                      <Text style={styles.skipText}>Skip</Text>
                    </TouchableOpacity>
                  </View>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push("/(screens)/Onboarding2")}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Color Analysis</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Progress Dots */}
      <View style={styles.dotsContainer}>
        <View style={styles.dotInactive} />
        <View style={styles.dotInactive} />
        <View style={styles.dotActive} />
        <View style={styles.dotInactive} />
        <View style={styles.dotInactive} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Your Color Palette</Text>
        <Text style={styles.description}>
          Tap a color to see how it looks with your skin tone.
        </Text>

        {/* User Image Preview */}
        <TouchableOpacity style={styles.imageUploadBox} onPress={pickImage}>
          {userImage ? (
            <View style={[styles.previewContainer, { backgroundColor: selectedColor || "#fff" }]}>
              <Image source={{ uri: userImage }} style={styles.userImage} />
              
            </View>
          ) : (
            <>
               <Ionicons name="camera" size={24} color="#000" />
               <Text style={styles.uploadText}>Upload Your Photo</Text>
               <Text style={{paddingHorizontal:60, paddingVertical:20, fontSize:12}}>For more accurate analysis, please upload a selfie of yourself.</Text>
            </>
         
          )}
        </TouchableOpacity>

        {/* Daytime Colors */}
        <TouchableOpacity>
          {showColorPalete == true?(
            <>
            <Text style={styles.sectionTitle}>Daytime Colors</Text>
        {renderColorGrid(daytimeColors)}

        {/* Nighttime Colors */}
        <Text style={styles.sectionTitle}>Nighttime Colors</Text>
        {renderColorGrid(nighttimeColors)}

        {/* Avoid Colors */}
        <Text style={styles.sectionTitle}>Colors to Avoid</Text>
        {renderColorGrid(avoidColors)}
      </>
      ):(<>
      </>)}
        
        </TouchableOpacity>
       
        {/* Save */}
        <TouchableOpacity 
            style={styles.saveButton} 
            onPress={
              showColorPalete
                ? () => router.push("/(screens)/Onboarding4")
                : () => analyzeUserSkin()
            }
            disabled={userImage==null} 
          >
            {isLoading ? (
              <LoadingSpinner /> 
            ) : (
              <Text style={styles.saveButtonText}>
                {showColorPalete ? "Save Palette" : "Generate Color Palette"}
              </Text>
            )}
          </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 16 },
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
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 10 },
  headerTitle: { fontSize: 16, fontWeight: "600" },
  dotsContainer: { flexDirection: "row", justifyContent: "center", marginVertical: 12 },
  dotActive: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#000", marginHorizontal: 4 },
  dotInactive: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#ccc", marginHorizontal: 4 },
  title: { fontSize: 18, fontWeight: "700", textAlign: "center", marginTop: 10 },
  description: { fontSize: 14, color: "#666", textAlign: "center", marginTop: 8 },
  sectionTitle: { fontSize: 16, fontWeight: "600", margin: 10 },
  colorGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginHorizontal: 10 },
  colorBox: { width: "48%", height: 60, borderRadius: 10, marginBottom: 12 },
  imageUploadBox: { marginVertical: 20, alignItems: "center" },
  uploadText: { color: "#888", fontSize: 14 },
  button: {
    marginTop: 20,
    backgroundColor: '#dbe7ff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent:"center",
    alignItems:"center"
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    fontWeight: "600", 
    color: "#000"
  },
  previewContainer: { borderRadius: 10, padding: 10 },
  userImage: { width: 200, height: 250, borderRadius: 10, resizeMode: "cover" },
  saveButton: { backgroundColor: "#dbe7ff", paddingVertical: 14, borderRadius: 10, alignItems: "center", margin: 40 },
  saveButtonText: { fontSize: 16, fontWeight: "600", color: "#000" },
});
