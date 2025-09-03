import React from 'react';
import { View, Text } from 'react-native';
import InterestCapsule from './InterestCapsule2';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';


export default function InterestSection({ interestCategory, interests, onSelect, selectedInterest }: any) {
    return (
        <View 
            style={{paddingVertical: hp('2%')}}
            className="border-b border-gray-300 w-[90%] mx-auto">
            {/* Category Header */}
            <Text 
                style={{fontFamily: 'Satoshi', fontSize: rf(2.4)}}
                className="p-3 text-defaultText">{interestCategory}</Text>

            {/* Capsule Grid */}
            <View className="flex flex-row flex-wrap">
                {interests?.map((interest: string, index: number) => (
                    <InterestCapsule
                        key={index}
                        index={index}
                        interest={interest}
                        selectedInterest={selectedInterest}
                        setSelectedInterest={onSelect}
                    />
                ))}
            </View>
        </View>
    );
}
