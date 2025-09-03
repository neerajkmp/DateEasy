import {View, ScrollView, Image, Text, TextInput} from 'react-native';
import React, {useEffect, useState} from 'react';
import MaxDistance from './MaxDistance';
import AgeRange from './AgeRange';
import PremiumIcon from '../../../assets/PremiumIcon.png';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import PrefferedLanguage from './PrefferedLanguage';
import Switch from '../Switch';
import InterestedIn from './InterestedIn';
import StarTick from '../../AssetsComponents/General/StarTick.tsx';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import CircularLoader from '../CircularLoader.tsx';
export default function BasicFilter({
  finalFilterdata,
  setFinalFilterData,
}: any) {
  const [isEnabled, setIsEnabled] = useState(finalFilterdata.verified);
  useEffect(() => {
    setIsEnabled(finalFilterdata.verified);
  }, [finalFilterdata]);
  if (!isEnabled)
    return (
      <View
        style={{
          height: hp('70%'),
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <CircularLoader color="#5108C4" />
      </View>
    );
  else
    return (
      <View
        className="flex-1 px-3"
        contentContainerStyle={{flexGrow: 1}} // Ensures ScrollView takes available space
      >
        <View
          style={{paddingVertical: hp('1.2%'), paddingHorizontal: wp('3%')}}
          className="flex-row rounded-2xl border border-[#CACACA] justify-between w-[100%] items-center mb-4">
          <View className="flex flex-row justify-center items-center">
            <StarTick height={hp('2.2%')} width={hp('2.2%')} />
            <Text
              style={{fontSize: rf(1.7)}}
              className="text-base pl-3 text-[#1D252C] font-bold">
              Show Verified Profiles Only
            </Text>
          </View>
          <View className="flex">
            <Switch
              value={isEnabled}
              onValueChange={() => {
                setFinalFilterData((prevState: any) => ({
                  ...prevState,
                  verified: !prevState.verified,
                }));
                setIsEnabled(!isEnabled);
              }}
            />
          </View>
        </View>

        <Text
          style={{
            marginBottom: hp('1%'),
            marginTop: hp('0.5%'),
            fontSize: rf(1.7),
          }}
          className="text-defaultText font-bold">
          How Far Would You Go To Find The One?
        </Text>
        <MaxDistance
          finalFilterdata={finalFilterdata}
          setFinalFilterData={setFinalFilterData}
        />

        <View className=" mt-3">
          <InterestedIn
            finalFilterdata={finalFilterdata}
            setFinalFilterData={setFinalFilterData}
          />
        </View>
        <View className="mb-4 mt-1">
          <Text
            style={{
              marginBottom: hp('1%'),
              marginTop: hp('0.5%'),
              fontSize: rf(1.7),
            }}
            className="text-defaultText font-bold">
            What’s your perfect age match?
          </Text>
          <AgeRange
            finalFilterdata={finalFilterdata}
            setFinalFilterData={setFinalFilterData}
          />
        </View>
        <View className="mb-20">
          <PrefferedLanguage
            finalFilterdata={finalFilterdata}
            setFinalFilterData={setFinalFilterData}
          />
        </View>
      </View>
    );
}
