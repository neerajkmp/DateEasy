import { Text, View } from 'react-native'
import React from 'react';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

export default function InterestCapsule({ index, interest}: any) {

    return (
        <View
            key={index}
            className={`bg-[#f3f3f3] m-1 p-3 py-1 rounded-full flex flex-row justify-between items-center`}
        >
            <Text
                style={{ fontSize: rf(1.6) }}
                className={`text-black`}>
                {interest}
            </Text>
        </View>
    );
}
