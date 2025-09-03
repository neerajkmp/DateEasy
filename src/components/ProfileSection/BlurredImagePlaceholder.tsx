import {View, Text, ImageBackground, StyleSheet} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import React from 'react';

export default function BlurredImagePlaceholder({uri}: any) {
  return (
    <ImageBackground
      source={{uri: uri}}
      style={{width: '100%', height: '100%'}}>
      <BlurView
        style={StyleSheet.absoluteFill}
        blurType="light"
        blurAmount={10}
      />
      <View style={styles.overlay} className='bg-[#82828299] translate-y-36 '>
        <Text style={styles.overlayText}>Add More Photos On Your Profile To View</Text>
      </View>

    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  background: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    padding: 10,
  },
  overlayText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
});