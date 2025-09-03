import {ImageBackground, Text, View} from 'react-native';
import React, {Component} from 'react';
import {Image} from 'react-native';
import BirthDateImageComp from '../../assets/AdhaarVerify.png';

export default class TempComp extends Component {
  render() {
    return (
      <View>
        <Text className="text-black">TempComp</Text>
        <ImageBackground source={BirthDateImageComp} className="w-[70%] h-[70%]" />
        <Text className='text-black'>my name is deepak</Text>
      </View>
    );
  }
}
