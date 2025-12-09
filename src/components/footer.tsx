import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Image } from 'react-native';

type Props = {
  activeTab: string;
  onTabPress: (tabName: string) => void;
};

export default function Footer({ activeTab, onTabPress }: Props) {
  // Paths to your own icon images
  const homeIcon = require('../assets/icons/home.png');
  const agentsIcon = require('../assets/icons/support.png');
  const chatbotIcon = require('../assets/icons/chatbot.png');
  const dashboardIcon = require('../assets/icons/dashboard.png');
  const settingsIcon = require('../assets/icons/settings.png');

  return (
    <View style={styles.footer}>
      {/* Home */}
      <TouchableOpacity style={styles.tab} onPress={() => onTabPress('Home')}>
        <Image
          source={homeIcon}
          style={[styles.icon, activeTab === 'Home' && styles.activeIcon]}
          resizeMode="contain"
        />
        <Text style={[styles.tabText, activeTab === 'Home' && styles.activeText]}>Home</Text>
      </TouchableOpacity>

      {/* Agents */}
      <TouchableOpacity style={styles.tab} onPress={() => onTabPress('Agent')}>
        <Image
          source={agentsIcon}
          style={[styles.icon, activeTab === 'Agent' && styles.activeIcon]}
          resizeMode="contain"
        />
        <Text style={[styles.tabText, activeTab === 'Agent' && styles.activeText]}>Agent</Text>
      </TouchableOpacity>

      {/* Chatbot (center button) */}
      <TouchableOpacity
        style={[styles.chatbotTab, activeTab === 'Chatbot' && styles.activeChatbot]}
        onPress={() => onTabPress('Chatbot')}
      >
        <Image source={chatbotIcon} style={styles.chatbotIcon} resizeMode="contain" />
      </TouchableOpacity>

      {/* Dashboard */}
      <TouchableOpacity style={styles.tab} onPress={() => onTabPress('Dashboard')}>
        <Image
          source={dashboardIcon}
          style={[styles.icon, activeTab === 'Dashboard' && styles.activeIcon]}
          resizeMode="contain"
        />
        <Text style={[styles.tabText, activeTab === 'Dashboard' && styles.activeText]}>Dashboard</Text>
      </TouchableOpacity>

      {/* Settings */}
      <TouchableOpacity style={styles.tab} onPress={() => onTabPress('Settings')}>
        <Image
          source={settingsIcon}
          style={[styles.icon, activeTab === 'Settings' && styles.activeIcon]}
          resizeMode="contain"
        />
        <Text style={[styles.tabText, activeTab === 'Settings' && styles.activeText]}>Settings</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#E0E0E0',
    position: 'absolute',
    bottom: 0,
    width: '100%',
    elevation: 10,
  },
  tab: {
    alignItems: 'center',
  },
  tabText: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  activeText: {
    color: '#1B5E20',
    fontWeight: '600',
  },
  icon: {
    width: 26,
    height: 26,
    tintColor: '#888',
  },
  activeIcon: {
    tintColor: '#1B5E20',
  },
  chatbotTab: {
    backgroundColor: '#4CAF50',
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 6,
  },
  activeChatbot: {
    backgroundColor: '#2E7D32',
  },
  chatbotIcon: {
    width: 30,
    height: 30,
  },
});
