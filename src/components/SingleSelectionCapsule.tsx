import { Text, TouchableOpacity } from 'react-native';
import React from 'react';

export default function SingleSelectionCapsule({ options, index, select, setSelect }) {
    const isSelected = select === options;

    const handlePress = () => {
        setSelect(options);
    };

    return (
        <TouchableOpacity
            key={index}
            onPress={handlePress}
            className={`m-1 p-3 py-1 rounded-full border-[2px] ${isSelected ? 'bg-blueText border-blueText' : 'border-blueText'} flex flex-row justify-between items-center`}
        >
            <Text className={`text-defaultText ${isSelected ? 'text-white' : ''}`}>
                {options}
            </Text>
        </TouchableOpacity>
    );
}
