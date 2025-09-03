import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

const CompatibilityScore = ({ name, score }: any) => {
  return (
    <View style={styles.container} className="">
      <Text style={styles.title}>Your Compatibility Score With {name} is</Text>
      <Text className={`l-[4rem]`} style={styles.score}>{score}%</Text>
      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${score}%` }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: hp('2%'),
    borderRadius: 10,
    // alignItems: 'center',
  },
  title: {
    fontSize: rf(1.7),
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  progressBarContainer: {
    width: '100%',
    // height: 10,
    height: hp('1%'),
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#8a2be2', // Customize color as needed
  },
  score: {
    fontSize: rf(2.2),
    fontWeight: 'bold',
    color: '#8a2be2', // Match the color with the progress bar
    position: 'relative',
  },
});

export default CompatibilityScore;
