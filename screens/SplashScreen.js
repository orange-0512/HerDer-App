import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SplashScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000); // 2秒後自動跳轉

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>HerDer</Text>
      <Text style={styles.tagline}>喝der</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8FA3D1', // 可以改成您的品牌色
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    // 大標題文字
    fontSize: 40,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 10,
    lineHeight: 50,
    letterSpacing: 2,
  },
  tagline: {
    // 次要標題文字
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    lineHeight: 25,
    letterSpacing: 1,
  },
});
