import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import InterestCapsule from '../InterestSection/InterestCapsule';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import MaxDistance from './MaxDistance';
import HeightFilter from './HeightFilter';
import LifeStylePreferencesAdvance from './LifeStylePreferencesAdvance';
import HeartLongingCompFilterAdvance from './HeartLongingCompFilterAdvance';
import CircularLoader from '../CircularLoader';

export default function AdvancedFilter({ finalFilterdata, setFinalFilterData }: any) {
  const [isEnabled, setIsEnabled] = useState(finalFilterdata.verified);
  // State to track selected interest in the required format
  // const [selectedInterests, setSelectedInterests] = useState([]);
  // const [expandedCategory, setExpandedCategory] = useState(null);
  // const interestDemo = [
  //   {
  //     code: 'smoking',
  //     interestCategory: 'Do you smoke?',
  //     interests: [
  //       '🚬 Yes, Regularly',
  //       '💨 Occasionally',
  //       '🚫 No',
  //       '🤷 Prefer Not To Say',
  //     ],
  //   },
  //   {
  //     code: 'religion',
  //     interestCategory: 'Could you please specify your religion?',
  //     interests: [
  //       '✝️ Christianity',
  //       '🕉️ Hinduism',
  //       '🕌 Islam',
  //       '🌟 Prefer Not To Say',
  //       '🚫 Atheist',
  //       '🌏 Other',
  //     ],
  //   },
  //   {
  //     code: 'own_pet',
  //     interestCategory: 'Do you own a pet?',
  //     interests: [
  //       '😺 Yes, Cat',
  //       '🐶 Yes, Dog',
  //       '🐰 Yes, Other',
  //       '🦖 Yes, Exotic Pets',
  //       '🐾 Yes, Both',
  //       '🚫 No Pets',
  //     ],
  //   },
  //   {
  //     code: 'drink',
  //     interestCategory: 'Do you drink alcohol?',
  //     interests: [
  //       '🍺 Yes, Regularly',
  //       '🍷 Occasionally',
  //       '🚫 No',
  //       '🤷 Prefer Not To Say',
  //     ],
  //   },
  // ];
  // const handleCategoryPress = (index: any) => {
  //   setExpandedCategory((prevIndex) => (prevIndex === index ? null : index));
  // };
  // const handleInterestSelection = (interest: any, code: any, title: any) => {
  //   setSelectedInterests((prevState: any) => {
  //     // Check if the category already has a selected answer
  //     const existingIndex = prevState.findIndex((item: any) => item.code === code);

  //     if (existingIndex !== -1) {
  //       // Update the existing selection
  //       const updatedState = [...prevState];
  //       updatedState[existingIndex] = { code, title, answer: interest };
  //       return updatedState;
  //     }

  //     // Add a new selection
  //     console.log(selectedInterests)
  //     return [...prevState, { code, title, answer: interest }];
  //   });
  // };
  // useEffect(() => {
  //   setFinalFilterData((prevState: any) => ({
  //     ...prevState,
  //     specInterests: selectedInterests
  //   }));
  // }, [selectedInterests]);
  
  if( !isEnabled )
    return(
      <View 
        style={{
          height: hp('70%'),
          justifyContent: "center",
          alignItems: "center"
        }}>
          <CircularLoader color='#5108C4' />
      </View>
    );
  else
  return (
    <View className="flex-1 px-3 mb-20">

      {/* DONT REMOVE THIS CODE, THIS WAS CODE FOR HEIGHT PREFERENCE
          WE WILL ADD THIS CODE BACK, WHEN HEIGHT PREFERENCE BACKEND IS IMPLEMENTED */}

      {/* <Text
        style={{ marginBottom: hp('3%'), fontSize: rf(1.8) }}
        className="text-defaultText font-bold">
        How tall do they stand in the eyes of love?
      </Text>
      <HeightFilter
        finalFilterdata={finalFilterdata}
        setFinalFilterData={setFinalFilterData}
      /> */}

      <Text
        style={{ marginBottom: hp('1%'), marginTop: hp('0%'), fontSize: rf(1.7) }}
        className="text-defaultText font-bold">
        What are your lifestyle preferences?
      </Text>
      <LifeStylePreferencesAdvance 
        finalFilterdata={finalFilterdata}
        setFinalFilterData={setFinalFilterData} />
      <Text
        style={{ marginBottom: hp('1%'), marginTop: hp('3%'), fontSize: rf(1.7) }}
        className="text-defaultText font-bold">
        What is their heart longing for?
      </Text>
      <HeartLongingCompFilterAdvance 
        finalFilterdata={finalFilterdata}
        setFinalFilterData={setFinalFilterData} />
      
    </View>
  );
}
