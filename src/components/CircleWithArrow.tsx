import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import {useNavigation} from '@react-navigation/native';

const CircleWithArrow = ({
  radius,
  arrowSize,
  backgroundColor,
  arrowColor,
  navigateTo,
}) => {
  const navigation = useNavigation();
  const navigationSupport = () => {
    if (navigateTo != null) navigation.navigate(navigateTo);
  };
  return (
    <TouchableOpacity onPress={navigationSupport}>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          height: radius * 2,
          width: radius * 2,
          borderRadius: radius,
          backgroundColor: backgroundColor || 'white',
        }}>
        <Icon
          name="arrow-right"
          size={arrowSize || 30} 
          color={arrowColor || 'black'} 
        />
      </View>
    </TouchableOpacity>
  );
};

export default CircleWithArrow;
