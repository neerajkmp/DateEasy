import React from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';
import ProfileCard from '../components/MatchPage/ProfileCard';
import TempComp from './TempComp';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

export const renderItem =
  ({rounded = false}) =>
  ({item}) => {
    return (
      <View>
        <ProfileCard partn={item.match} />
        <TempComp/>
      </View>
    );
  };

const styles = StyleSheet.create({
  item: {
    width: 400,
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rounded: {
    borderRadius: 20,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
