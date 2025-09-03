import { Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import LinearGradient from 'react-native-linear-gradient';

export default function InterestCapsule({ 
    index, 
    interest, 
    setSelectedInterest, 
    selectedInterest 
}: any) {
    const handlePress = () => {
        setSelectedInterest(interest);
    };

    return (
        <TouchableOpacity
            key={index}
            onPress={handlePress}>
        <LinearGradient
          colors={ selectedInterest === interest 
                    ? ['#994ECC', '#5108C4']
                    : ['#FFFFFF', '#FFFFFF'] }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1 }}
          className={`${
            selectedInterest === interest ? "" : "text-blueText"
        } m-1 p-3 py-1 rounded-full border-[2px] border-blueText flex flex-row justify-between items-center`}>
        
            <Text
                style={{fontFamily: 'Satoshi', fontSize: rf(2)}}
                className={`${
                    selectedInterest === interest ? "text-white" : "text-blueText"
                }`}
            >
                {interest}
            </Text>
        
        </LinearGradient>
        </TouchableOpacity>
    );
}