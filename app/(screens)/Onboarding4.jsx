import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

/**
 * Onboarding4 component
 * 
 * This component is the 4th screen of the onboarding process.
 * It provides a form for the user to input their height, weight, bust, waist, and hips.
 * The user can also select their gender.
 * The component displays a live body type calculation based on the user's input.
 * The user can also upload a photo for more accurate results.
 * The component has a save button that navigates to the next screen.
 * 
 * @param {Object} props - The props passed to the component
 * @returns {ReactElement} The rendered component
 */
export default function Onboarding4() {
  const [form, setForm] = useState({
    height: "",
    weight: "",
    bust: "",
    waist: "",
    hips: "",
  });
  const router = useRouter();
  const [gender, setGender] = useState("female");
  const [bodyType, setBodyType] = useState("");
  const [selectedShape, setSelectedShape] = useState(null);
  
  const femaleBodyShapes = [
    require("../../assets/images/bodyshape1.png"),
    require("../../assets/images/bodyshape2.png"), 
    require("../../assets/images/bodyshape3.png"),
    require("../../assets/images/bodyshape4.png"),
  ];

  const maleBodyShapes = [
    require("../../assets/images/male_bodyshape1.png"),
    require("../../assets/images/male_bodyshape2.png"),
    require("../../assets/images/male_bodyshape3.png"),
    require("../../assets/images/male_bodyshape4.png"),
  ];

  const skinTones = ["#f9e4d5", "#f4d0b6", "#d2a97b", "#a87b57", "#7a5a44", "#4b3b2f"];

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    calculateBodyType();
  }, [form, gender]);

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
  
  const calculateBodyType = () => {
    const bust = parseFloat(form.bust);
    const waist = parseFloat(form.waist);
    const hips = parseFloat(form.hips);

    if (!bust || !waist || !hips) {
      setBodyType("");
      return;
    }

    if (gender === "female") {
      if (Math.abs(bust - hips) <= 2 && waist < bust && waist < hips) {
        setBodyType("Hourglass");
      } else if (hips > bust && hips - bust >= 3) {
        setBodyType("Pear");
      } else if (bust > hips && bust - hips >= 3) {
        setBodyType("Inverted Triangle");
      } else {
        setBodyType("Rectangle");
      }
    } else {
      if (waist / hips < 0.9) {
        setBodyType("V-Shape");
      } else if (waist / hips >= 0.9 && waist / hips <= 1) {
        setBodyType("Rectangle");
      } else {
        setBodyType("Oval");
      }
    }
  };

  const currentShapes = gender === "female" ? femaleBodyShapes : maleBodyShapes;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={()=>router.push("/(screens)/Onboarding3")}>
            <Ionicons name="chevron-back" size={24} color="#000" />
          </TouchableOpacity>
          
        </View>

        {/* Title */}
        <View style={styles.dotsContainer}>
                <View style={styles.dotInactive} />
                <View style={styles.dotInactive} />
                <View style={styles.dotInactive} />
                <View style={styles.dotActive} />
                <View style={styles.dotInactive} />
              </View>
        <Text style={styles.title}>Body Type Calculator</Text>

        {/* Gender Selector */}
        <View style={styles.genderSelector}>
          <TouchableOpacity
            style={[styles.genderButton, gender === "female" && styles.genderActive]}
            onPress={() => setGender("female")}
          >
            <Text style={styles.genderText}>Female</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.genderButton, gender === "male" && styles.genderActive]}
            onPress={() => setGender("male")}
          >
            <Text style={styles.genderText}>Male</Text>
          </TouchableOpacity>
        </View>

        {/* Inputs */}
        {["height", "weight", "bust", "waist", "hips"].map((field) => (
          <TextInput
            key={field}
            style={styles.input}
            placeholder={`Enter your ${field} in cm`}
            placeholderTextColor="#888" 
            value={form[field] || ""}    
            onChangeText={(text) => handleChange(field, text)}
            keyboardType="numeric"
          />
        ))}
        <Text style={styles.sectionTitle}>Body Shape</Text>
        <View style={styles.bodyShapeContainer}>
        {currentShapes.map((shape, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.shapeButton,
              selectedShape === index && styles.selectedShapeOutline // outline when selected
            ]}
            onPress={() => setSelectedShape(index)}
          >
            <Image source={shape} style={styles.shapeImage} resizeMode="cover" />
          </TouchableOpacity>
        ))}
      </View>
        {bodyType ? (
          <Text style={styles.resultText}>Detected Body Type: {bodyType}</Text>
        ) : null}
        {/* Optional Photo Upload */}
        <Text style={styles.optionalTitle}>Optional: Photo Upload</Text>
        <Text style={styles.optionalText}>
          Upload a full-body photo for more accurate results. Your privacy is our priority.
        </Text>
        <TouchableOpacity style={styles.uploadBox} onPress={pickImage}>
          <Ionicons name="camera" size={24} color="#000" />
          <Text style={styles.uploadText}>Upload Photo</Text>
          <Text style={styles.uploadSubText}>Tap to upload a photo</Text>
        </TouchableOpacity>

        {/* Body Shape */}
        {/* <View style={styles.bodyShapeContainer}>
          {currentShapes.map((shape, index) => (
            <TouchableOpacity key={index} style={styles.shapeButton}>
              <Image source={shape} style={styles.shapeImage} resizeMode="contain" />
            </TouchableOpacity>
          ))}
        </View> */}

        {/* Skin Tone */}
        <Text style={styles.sectionTitle}>Skin Tone</Text>
        <View style={styles.skinToneContainer}>
          {skinTones.map((color, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.skinToneCircle, { backgroundColor: color }]}
            />
          ))}
        </View>
          <TouchableOpacity style={styles.saveButton} onPress={() => router.push("/(screens)/Onboarding5")}>
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        {/* Live Body Type Display */}
     
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 30, paddingVertical:20 },
  header: { flexDirection: "row", alignItems: "center", margin: 20 },
  headerStep: { fontSize: 16, marginLeft: 10, color: "#666" },
  title: { fontSize: 20, fontWeight: "700", margin: 10 },
  saveButton:{
    backgroundColor: "#000",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 20,
    marginVertical: 10,
  },
  saveButtonText:{
    color:"#fff",
    fontSize:14,
    fontWeight:"600"
  },
  genderSelector: { flexDirection: "row", marginBottom: 16, gap: 10 },
  genderButton: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    margin:10,
    borderRadius: 8,
    alignItems: "center",
  },
  genderActive: { backgroundColor: "#dbe7ff", borderColor: "#8cb0ff" },
  genderText: { fontSize: 14, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginHorizontal: 20,
    marginVertical: 5,
    fontSize: 14,
  },
  dotsContainer: { flexDirection: "row", justifyContent: "center", marginVertical: 12 },
  dotActive: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#000", marginHorizontal: 4 },
  dotInactive: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#ccc", marginHorizontal: 4 },
  optionalTitle: { fontSize: 14, fontWeight: "600", marginTop: 20  , marginHorizontal:20},
  optionalText: { fontSize: 12, color: "#666", marginVertical: 4, lineHeight: 18 ,marginHorizontal:20},
  uploadBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    borderStyle: "dashed",
    paddingVertical: 20,
    alignItems: "center",
    marginBottom: 20,
    marginHorizontal:20,
  },
  uploadText: { fontSize: 14, fontWeight: "600" },
  uploadSubText: { fontSize: 12, color: "#888" },
  sectionTitle: { fontSize: 14, fontWeight: "600", marginBottom: 10 ,marginHorizontal:20},
  bodyShapeContainer: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 20,marginHorizontal:20 },
  shapeButton: { width: 60, height: 100, borderRadius: 8, overflow: "hidden", marginRight: 10 },
  shapeImage: { width: "100%", height: "100%" },
  skinToneContainer: { flexDirection: "row", marginBottom: 30, gap: 8 ,marginHorizontal:20},
  skinToneCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#ccc",
    marginHorizontal:20
  },
  resultText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    marginBottom: 40,
  },
});
