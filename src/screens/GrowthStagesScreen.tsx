import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ActivityIndicator,
  ScrollView,
  Platform,
  PermissionsAndroid,
  Linking,
} from 'react-native';
import { launchCamera, launchImageLibrary, CameraOptions, ImageLibraryOptions } from 'react-native-image-picker';

const API_URL = 'http://10.0.2.2:8000/predict'; 

export default function GrowthStagesScreen({ navigation }: any) {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  const requestAndroidPermissions = async (forCamera: boolean): Promise<boolean> => {
    if (Platform.OS !== 'android') return true;

    try {
      const permissions = forCamera
        ? [PermissionsAndroid.PERMISSIONS.CAMERA]
        : [PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES];

      const granted = await PermissionsAndroid.requestMultiple(permissions);
      const allGranted = permissions.every(p => granted[p] === PermissionsAndroid.RESULTS.GRANTED);

      if (!allGranted) {
        Alert.alert(
          'Permissions Required',
          'Please allow permissions in app settings to continue.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
          ]
        );
      }

      return allGranted;
    } catch (err) {
      console.warn('Permission request failed', err);
      return false;
    }
  };

  /** Pick Image */
  const pickImage = async (fromCamera: boolean) => {
    const hasPermission = await requestAndroidPermissions(fromCamera);
    if (!hasPermission) return;

    const options: CameraOptions | ImageLibraryOptions = {
      mediaType: 'photo',
      quality: 0.8,
      saveToPhotos: true,
    };

    try {
      const response = fromCamera ? await launchCamera(options) : await launchImageLibrary(options);
      if (!response || response.didCancel) return;
      if (response.errorCode) {
        Alert.alert('Error', response.errorMessage || 'Image selection failed');
        return;
      }

      const asset = response.assets?.[0];
      if (!asset?.uri) return;

      setImageUri(asset.uri);
      setResult(null);
      setLastChecked(new Date());
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Something went wrong while selecting the image.');
    }
  };

  /** Send image to YOLO backend and display detections */
  const trackGrowthStage = async () => {
    if (!imageUri) {
      Alert.alert('No Image', 'Please upload or capture an image first.');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', {
        uri: imageUri,
        name: 'image.jpg',
        type: 'image/jpeg',
      } as any);

      const response = await fetch(API_URL, {
        method: 'POST',
        body: formData,
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const data = await response.json();

      if (!data.detections || !data.image_base64) {
        Alert.alert('Error', 'No detections or image returned');
        return;
      }

      setResult({
        detections: data.detections,
        image_base64: data.image_base64,
      });
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to analyze the image.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Functional Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>◀ Back</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Track Growth Stage</Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Last Checked: {lastChecked ? lastChecked.toLocaleString() : 'No record yet'}
          </Text>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.button} onPress={() => pickImage(true)}>
            <Text style={styles.buttonText}>Capture Image</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={() => pickImage(false)}>
            <Text style={styles.buttonText}>Upload Image</Text>
          </TouchableOpacity>
        </View>

        {imageUri && !result && (
          <View style={styles.previewContainer}>
            <Image source={{ uri: imageUri }} style={styles.imagePreview} resizeMode="cover" />
          </View>
        )}

        {result && result.image_base64 && (
          <View style={styles.previewContainer}>
            <Image
              source={{ uri: `data:image/jpeg;base64,${result.image_base64}` }}
              style={styles.imagePreview}
              resizeMode="cover"
            />
          </View>
        )}

        <TouchableOpacity
          style={[styles.trackButton, loading && { opacity: 0.7 }]}
          onPress={trackGrowthStage}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.trackText}>Analyze Growth Stage</Text>}
        </TouchableOpacity>

        {result && result.detections && (
          <View style={styles.resultBox}>
            <Text style={styles.resultTitle}>Growth Stage Details</Text>
            {result.detections.map((det: any, index: number) => (
              <Text key={index} style={styles.resultText}>
                {det.class_name} (Confidence: {det.confidence.toFixed(2)})
              </Text>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F8FAF8', padding: 20, alignItems: 'center', paddingBottom: 100 },
  title: { fontSize: 24, fontWeight: '700', marginTop: 70, color: '#1B5E20', marginVertical: 20 },
  infoBox: { backgroundColor: '#E8F5E9', borderRadius: 12, padding: 15, width: '100%', marginBottom: 20 },
  infoText: { fontSize: 14, color: '#2E7D32' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 20 },
  button: { backgroundColor: '#1B5E20', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 18, flex: 1, marginHorizontal: 5, alignItems: 'center' },
  secondaryButton: { backgroundColor: '#4CAF50' },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  previewContainer: { backgroundColor: '#fff', borderRadius: 16, padding: 10, elevation: 2, marginBottom: 20, width: '100%', alignItems: 'center' },
  imagePreview: { width: 300, height: 300, borderRadius: 10 },
  trackButton: { backgroundColor: '#388E3C', borderRadius: 14, paddingVertical: 14, paddingHorizontal: 25, alignItems: 'center', marginBottom: 20, width: '100%' },
  trackText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  resultBox: { backgroundColor: '#FFF', padding: 15, borderRadius: 14, width: '100%', elevation: 2, marginBottom: 20 },
  resultTitle: { fontSize: 18, fontWeight: '700', color: '#1B5E20', marginBottom: 8 },
  resultText: { fontSize: 14, color: '#1B5E20', marginBottom: 6 },
  backButton: { position: 'absolute', top: 40, left: 20, zIndex: 10 },
  backText: { fontSize: 16, color: '#1B5E20', fontWeight: '600' },
});
