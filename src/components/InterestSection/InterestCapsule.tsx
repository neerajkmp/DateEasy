import {Text, TouchableOpacity} from 'react-native';
import React, {useEffect} from 'react';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import LinearGradient from 'react-native-linear-gradient';

export default function InterestCapsule({
  interest,
  selectedInterest,
  setSelectedInterest,
  
}: any) {
  const isSelected = selectedInterest.includes(interest);
  const handlePress = () => {
    if (isSelected) {
      setSelectedInterest(prevState =>
        prevState.filter(item => item !== interest),
      );
    } else {
      setSelectedInterest(prevState => [...prevState, interest]);
    }
  };

  return (
    <TouchableOpacity onPress={handlePress} style={{borderRadius: 50}}>
      <LinearGradient
        colors={isSelected ? ['#994ECC', '#5108C4'] : ['#FFFFFF', '#FFFFFF']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={{
          borderColor: '#651BC7',
          borderWidth: 2,
          paddingHorizontal: 12,
          paddingVertical: 6,
          marginHorizontal: 4,
          marginVertical: 6,
          borderRadius: 50,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <Text
          style={{
            color: isSelected ? 'white' : '#651BC7', // 'text-white' and 'text-blueText' equivalent
            fontFamily: 'Satoshi', // Optional font family
          }}>
          {interest}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}
