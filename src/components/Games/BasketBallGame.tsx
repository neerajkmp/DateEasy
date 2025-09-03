import React from 'react';
import { WebView } from 'react-native-webview';
import { View, StyleSheet, Alert } from 'react-native';

const BasketBallGame = () => {
  const handleMessage = (event) => {
    console.log('Message from WebView:', event.nativeEvent.data);
    // Alert.alert('WebView Message', event.nativeEvent.data);
  };

  return (
    <View style={styles.container}>
      <WebView
        source={{uri: 'https://bb3d.netlify.app/?userId=677817b35e235ca37539908f&sessionId=01288900-7996-49e0-a933-aa1e75bed809'}}
        // source={{uri: 'https://basketball-unity.netlify.app/'}}
        originWhitelist={['*']}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        style={{ flex: 1 }}
        onMessage={handleMessage}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default BasketBallGame;
