// GreetingCard.tsx

import React from 'react';
import { View, Text, TouchableOpacity, ImageBackground } from "react-native";
import CircleWithArrow from '../CircleWithArrow.tsx';
import GreetingCardTaskComp from '../../AssetsComponents/General/GreetingCardTaskComp.tsx';
import GreetingImage from '../../../assets/greeting_card.png';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
const GreetingCard = ({userName, tasksDone, totalTasks, navigateTo}) => {
      return (
            <ImageBackground
              source={require('../../../assets/greeting_card.png')} // Use require for local assets
              style={{
                marginHorizontal: wp('5%'),
                borderRadius: 20, // Add border radius for rounded corners
                overflow: 'hidden', // Ensure the image respects border radius
              }}
            >
              <View className="mx-4 px-4 pt-6 rounded-xl flex-row justify-between">
                <View className="h-[15vh] justify-between">
                  <Text 
                        style={{ fontSize: rf(2.2) }}
                        className="text-white m-0">Greeting {userName}!</Text>
                  <View className="flex-row items-baseline my-4">
                    <Text 
                        style={{ fontSize: rf(3.5) }}
                        className="text-white font-bold mt-2 mr-2">
                      {tasksDone}/{totalTasks}
                    </Text>
                    <Text 
                        style={{ fontSize: rf(1.8) }}
                        className="text-white text-sm mt-1 content-end">Task Completed</Text>
                  </View>
                </View>
        
                <View className="self-end mt-4 pb-4">
                  <CircleWithArrow
                    radius={hp('2.5%')}
                    arrowSize={hp('2.5%')}
                    backgroundColor={'white'}
                    arrowColor={'black'}
                    navigateTo={navigateTo}
                  />
                </View>
              </View>
            </ImageBackground>
          );
};

export default GreetingCard;

