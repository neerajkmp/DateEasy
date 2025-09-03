import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

const TaskTabs = ({ tab1, tab2, sendValueToParent }) => {
  const [activeTabFlag, setActiveTabFlag] = useState(tab1);

  const onTabChange = (tab) => {
    setActiveTabFlag(tab);
    sendValueToParent(tab);
  };

  return (
    <View className="flex-row justify-center items-center pb-2 bg-white border-b border-gray-300 mb-5">

      <View className="border-2 border-blueText w-[80%] h-[4.5vh] rounded-2xl mx-auto my-4 flex flex-row items-center">
          <View
            className={`absolute h-full w-full flex ${
              activeTabFlag==tab1 ? 'flex-row' : 'flex-row-reverse'
            }`}>
            <View className="h-[101%] w-1/2 bg-blueText rounded-xl"></View>
          </View>
          <TouchableOpacity
            onPress={() => onTabChange(tab1)}
            className="w-1/2 h-full flex items-center justify-center">
            <Text
              style={{ fontSize: rf(1.8) }}
              className={`${activeTabFlag==tab2 ? 'text-defaultText' : 'text-white'} text-[16px]`}>
              {tab1}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => onTabChange(tab2)}
            className="w-1/2 h-full flex items-center justify-center">
            <Text
              style={{ fontSize: rf(1.8) }}
              className={`${
                activeTabFlag==tab1 ? 'text-defaultText' : 'text-white'
              } text-[16px]`}>
              {tab2}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

    // </View>
  );
};

export default TaskTabs;
