import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LoadingScreen({ navigation, route }) {
  const { scores, name, bio } = route.params;

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      navigation.replace('Result', { scores, name, bio });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>人格產出中</Text>
      <Text style={styles.subText}>Loading.....</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8ca2f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    // 次要標題文字
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 10,
    lineHeight: 25,
    letterSpacing: 1,
  },
  subText: {
    // 內文
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    lineHeight: 25,
    letterSpacing: 2,
  },
});
