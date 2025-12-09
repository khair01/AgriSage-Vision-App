import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
} from 'react-native';
import Footer from '../components/footer';

export default function AgentsScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = React.useState('Agents');

  const onTabPress = (tab: string) => {
    setActiveTab(tab);
    navigation.navigate(tab);
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Active Agents</Text>

        <TouchableOpacity
          style={styles.imageCard}
          onPress={() => navigation.navigate('GrowthStages')}
        >
          <ImageBackground
            source={require('../assets/growth.jpeg')}
            style={styles.imageBackground}
            imageStyle={{ borderRadius: 16 }}
          >
            <Text style={styles.imageCardText}>Track Growth Stages</Text>
          </ImageBackground>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.imageCard}
          onPress={() => navigation.navigate('DetectDiseases')}
        >
          <ImageBackground
            source={require('../assets/disease.webp')}
            style={styles.imageBackground}
            imageStyle={{ borderRadius: 16 }}
          >
            <Text style={styles.imageCardText}>Detect Diseases</Text>
          </ImageBackground>
        </TouchableOpacity>
      </ScrollView>

      <Footer activeTab={activeTab} onTabPress={onTabPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F2FCE2',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 100,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1B5E20',
    alignSelf: 'flex-start',
    marginTop: 70, // 🔹 pushed heading a bit downward
    marginBottom: 25,
    marginLeft: 10,
  },
  imageCard: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    elevation: 4,
    backgroundColor: '#fff',
  },
  imageBackground: {
    flex: 1,
    justifyContent: 'flex-end', // 🔹 move text to bottom
    alignItems: 'flex-start',   // 🔹 align text to left
    padding: 15,                // 🔹 add some space from edges
  },
  imageCardText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    textShadowColor: 'rgba(0,0,0,0.5)', // 🔹 subtle shadow for readability
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});
