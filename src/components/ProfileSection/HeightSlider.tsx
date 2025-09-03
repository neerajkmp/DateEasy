import React, { useRef, useState } from 'react';
import { View, Text, FlatList, Dimensions } from 'react-native';
import { tw } from 'nativewind'; // Optional if not directly using tw function

const HEIGHTS = Array.from({ length: 121 }, (_, i) => i + 140); // Heights from 140cm to 260cm
const ITEM_HEIGHT = 40;
const SCREEN_HEIGHT = Dimensions.get('window').height;

const HeightSlider = () => {
    const [selectedHeight, setSelectedHeight] = useState(170); // Default height value
    const listRef = useRef(null);

    const handleScroll = (event: any) => {
        const index = Math.round(event.nativeEvent.contentOffset.y / ITEM_HEIGHT);
        setSelectedHeight(HEIGHTS[index]);
    };

    const renderItem = ({ item }: any) => (
        <View className="h-10 flex justify-center items-center">
            <Text className={`text-xl ${item === selectedHeight ? 'text-red-500 font-bold' : 'text-gray-400'}`}>
                {item} cm
            </Text>
        </View>
    );

    return (
        <View className="flex-1 items-center justify-center">
            <View
                className="absolute z-10 py-2 px-5 rounded-lg bg-white/80"
                style={{ top: SCREEN_HEIGHT / 2 - ITEM_HEIGHT / 2 }}
            >
                <Text className="text-3xl font-bold text-gray-700">{selectedHeight} cm</Text>
            </View>

            <FlatList
                ref={listRef}
                data={HEIGHTS}
                keyExtractor={(item) => item.toString()}
                renderItem={renderItem}
                getItemLayout={(data, index) => ({
                    length: ITEM_HEIGHT,
                    offset: ITEM_HEIGHT * index,
                    index,
                })}
                showsVerticalScrollIndicator={false}
                snapToInterval={ITEM_HEIGHT}
                decelerationRate="fast"
                onScroll={handleScroll}
                initialScrollIndex={HEIGHTS.indexOf(selectedHeight)}
            />
        </View>
    );
};

export default HeightSlider;
