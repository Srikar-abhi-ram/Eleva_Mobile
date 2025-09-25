// components/BodyModelModal.js

import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { MotiView } from 'moti';
import { Feather } from '@expo/vector-icons';

const BodyModelModal = ({ visible, onClose, measurements = {}, gender = 'female' }) => {
  const { height = 170, chest = 90, waist = 70, hip = 95 } = measurements;

  const [scaleX, setScaleX] = useState(1);
  const [scaleY, setScaleY] = useState(1);

  useEffect(() => {
    // Calculate scale based on average body dimensions
    const avgHeight = 170;
    const avgWidth = (90 + 70 + 95) / 3;

    const userHeight = parseFloat(height);
    const userWidth = (parseFloat(chest) + parseFloat(waist) + parseFloat(hip)) / 3;

    const newScaleY = Math.min(1.5, Math.max(0.8, userHeight / avgHeight));
    const newScaleX = Math.min(1.5, Math.max(0.8, userWidth / avgWidth));

    setScaleY(newScaleY);
    setScaleX(newScaleX);
  }, [chest, height, waist, hip]);

  const placeholderImage =
    gender === 'male'
      ? 'https://api.a0.dev/assets/image?text=Male%20Body%20Side&aspect=2:3&seed=male_body'
      : 'https://api.a0.dev/assets/image?text=Female%20Body%20Side&aspect=2:3&seed=female_body';

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Feather name="x" size={24} color="#000" />
          </TouchableOpacity>

          <Text style={styles.title}>2D Body Preview</Text>

          <MotiView
            from={{ scaleX: 1, scaleY: 1 }}
            animate={{ scaleX, scaleY }}
            transition={{ type: 'timing', duration: 500 }}
            style={styles.imageContainer}
          >
            <Image
              source={{ uri: placeholderImage }}
              style={styles.image}
              resizeMode="contain"
            />
          </MotiView>

          <Text style={styles.measurementNote}>
            Height: {height} cm | Chest: {chest} cm | Waist: {waist} cm | Hip: {hip} cm
          </Text>
        </View>
      </View>
    </Modal>
  );
};

export default BodyModelModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#000000aa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#fff',
    width: '90%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  imageContainer: {
    width: 180,
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  measurementNote: {
    fontSize: 12,
    marginTop: 12,
    color: 'gray',
    textAlign: 'center',
  },
});
