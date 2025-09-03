import { Text, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function BackButton({ navigation } : any) {
    return (
        <TouchableOpacity
            className="absolute top-4 left-4"
            onPress={() => navigation.goBack()}>
            <Text className="text-defaultText text-[25px]">
              <Icon name="chevron-left" color={'#000'} size={45} />
            </Text>
        </TouchableOpacity>
    );
}