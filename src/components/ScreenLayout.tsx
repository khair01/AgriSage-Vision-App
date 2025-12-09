import React from 'react';
import { View, StyleSheet } from 'react-native';
import Footer from './footer'; // Your footer component

type Props = {
  children: React.ReactNode;
};

export default function ScreenLayout({ children }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>{children}</View>
      <Footer activeTab="" onTabPress={() => {}} />  {/* Pass props as needed */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAF8',
  },
  content: {
    flex: 1, // take all remaining space above footer
  },
});
