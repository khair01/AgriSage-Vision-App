import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  FlatList,
} from 'react-native';
import auth from '@react-native-firebase/auth';
import Footer from '../components/footer';

type NewsItem = {
  title: string;
  description?: string;
  url?: string;
};

export default function HomeScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState('Home');
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [weather, setWeather] = useState<any>(null);

  // Farm info (later can come from backend)
  const farmInfo = {
    id: '2223333',
    name: 'John Doe',
    area: '5 acres',
    location: 'Karachi, PK',
    crop: 'Basmati Rice',
    soil: 'Clay Loam',
    irrigation: 'Canal Water',
    seedingDate: '2025-06-15',
    fertilizer: 'Urea + DAP',
  };

  const handleLogout = async () => {
    try {
      await auth().signOut();
      Alert.alert('Goodbye 👋', 'You have been logged out successfully');
      navigation.replace('Login');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const apiKey = 'b08b5fe1970b4da5bd0acb4b8591cbd0';
        const url = `https://newsapi.org/v2/everything?q=rice+market+pakistan&language=en&apiKey=${apiKey}`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.articles && Array.isArray(data.articles)) {
          const limited = data.articles.slice(0, 10).map((a: any) => ({
            title: a.title,
            description: a.description,
            url: a.url,
          }));
          setNewsList(limited);
        }
      } catch (err) {
        console.error('News fetch error:', err);
      }
    };

    const fetchWeather = async () => {
      try {
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=24.86&longitude=67.01&current_weather=true`;
        const res = await fetch(weatherUrl);
        const data = await res.json();
        setWeather(data.current_weather);
      } catch (err) {
        console.error('Weather fetch error:', err);
      }
    };

    fetchNews();
    fetchWeather();
  }, []);

  const renderNewsItem = ({ item }: { item: NewsItem }) => (
    <TouchableOpacity
      style={styles.newsItem}
      onPress={() =>
        item.url && navigation.navigate('WebViewScreen', { url: item.url })
      }>
      <Text style={styles.newsTitle}>{item.title}</Text>
      {item.description && (
        <Text style={styles.newsDesc}>{item.description}</Text>
      )}
    </TouchableOpacity>
  );

  const onTabPress = (tab: string) => {
    setActiveTab(tab);
    navigation.navigate(tab);
  };

  return (
    <View style={styles.mainContainer}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <Text style={styles.title}>🌾 Rice Farm Management</Text>

        {/* Farm Info Box */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>Farm ID: {farmInfo.id}</Text>
          <Text style={styles.infoText}>Farmer: {farmInfo.name}</Text>
          <Text style={styles.infoText}>Location: {farmInfo.location}</Text>
          <Text style={styles.infoText}>Area: {farmInfo.area}</Text>
          <Text style={styles.infoText}>Crop: {farmInfo.crop}</Text>
          {/* <Text style={styles.infoText}>Soil Type: {farmInfo.soil}</Text> */}
          {/* <Text style={styles.infoText}>Irrigation: {farmInfo.irrigation}</Text> */}
          <Text style={styles.infoText}>
            Seeding Date: {farmInfo.seedingDate}
          </Text>
          <Text style={styles.infoText}>
            Fertilizer Used: {farmInfo.fertilizer}
          </Text>
        </View>

        {/* Weather Box */}
        <View style={styles.weatherBox}>
          <Text style={styles.sectionTitle}>🌤 Current Weather</Text>
          {weather ? (
            <>
              <Text style={styles.weatherText}>
                Temperature: {weather.temperature}°C
              </Text>
              <Text style={styles.weatherText}>
                Wind Speed: {weather.windspeed} km/h </Text>
              <Text style={styles.weatherText}>
                Time: {new Date(weather.time).toLocaleTimeString()}
              </Text>
            </>
          ) : (
            <Text style={styles.loadingText}>Fetching weather data...</Text>
          )}
        </View>

        {/* Crop Status */}
        <View style={styles.cropBox}>
          <Text style={styles.sectionTitle}>🌱 Crop Status</Text>
          <Text style={styles.cropText}>Growth Stage: headimg</Text>
          <Text style={styles.cropText}>Health: Optimal ✅</Text>
          {/* <Text style={styles.cropText}>Next Action: Apply fertilizer in 3 days</Text> */}
        </View>

        {/* Market Updates */}
        <Text style={styles.sectionTitle}>📈 Market Updates</Text>
        {newsList.length > 0 ? (
          <FlatList
            data={newsList}
            keyExtractor={(item, idx) => idx.toString()}
            renderItem={renderNewsItem}
            style={styles.newsList}
            scrollEnabled={false}
          />
        ) : (
          <Text style={styles.loadingText}>Loading latest updates...</Text>
        )}
      </ScrollView>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <Footer activeTab={activeTab} onTabPress={onTabPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F2FCE2',
  },
  container: {
    alignItems: 'center',
    padding: 20,
    paddingBottom: 120,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1B5E20',
    marginTop: 60,
    marginBottom: 15,
  },
  infoBox: {
    backgroundColor: '#E8F5E9',
    borderRadius: 16,
    padding: 15,
    width: '100%',
    marginBottom: 20,
    elevation: 2,
  },
  infoText: {
    fontSize: 15,
    color: '#2E7D32',
    marginBottom: 5,
  },
  weatherBox: {
    backgroundColor: '#C8E6C9',
    borderRadius: 16,
    padding: 15,
    width: '100%',
    marginBottom: 20,
    elevation: 2,
  },
  weatherText: {
    fontSize: 15,
    color: '#2E7D32',
    marginBottom: 5,
  },
  cropBox: {
    backgroundColor: '#FFF3E0',
    borderRadius: 16,
    padding: 15,
    width: '100%',
    marginBottom: 25,
    elevation: 2,
  },
  cropText: {
    fontSize: 15,
    color: '#E65100',
    marginBottom: 5,
  },
  sectionTitle: {
    fontSize: 20,
    color: '#1B5E20',
    fontWeight: '700',
    marginBottom: 8,
  },
  newsList: {
    width: '100%',
  },
  newsItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 4,
  },
  newsDesc: {
    fontSize: 14,
    color: '#555',
  },
  loadingText: {
    color: '#666',
    fontStyle: 'italic',
    marginTop: 5,
  },
  logoutButton: {
    marginVertical: 10,
    alignItems: 'center',
  },
  logoutText: {
    color: '#1B5E20',
    fontWeight: '600',
  },
});
