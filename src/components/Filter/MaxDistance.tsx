import Slider from '@react-native-community/slider';
import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import Switch from '../Switch';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

const MaxDistance = ({ finalFilterdata, setFinalFilterData }: any) => {
  const [isEnabled, setIsEnabled] = useState(finalFilterdata.exceedDistance);
  
  useEffect(() => {
    if (finalFilterdata?.exceedAge !== undefined) {
      setIsEnabled(finalFilterdata.exceedDistance);
    }
  }, [finalFilterdata.exceedDistance]);

  const handleSliderComplete = (value: any) => {
    setFinalFilterData((prevState: any) => ({
      ...prevState,
      distance: value,
    }));
  };

  return (
    <View className="p-3 mt-1 bg-white rounded-2xl border border-[#CACACA]">
      {/* Maximum Distance */}
      <View className="flex-row justify-between mb-2">
        <Text
            style={{ fontSize: rf(1.7) }}
            className=" font-bold text-defaultText">Maximum Distance</Text>
        <Text
             style={{ fontSize: rf(1.7) }}
             className="font-bold text-gray-500">{finalFilterdata.distance} Km</Text>
      </View>
      <Slider
        value={finalFilterdata.distance}
        onValueChange={value => 
          { 
              setFinalFilterData((prevState: any) => ({
                ...prevState,
                distance: value
              }));
          }}
        onSlidingComplete={handleSliderComplete}
        minimumValue={1}
        maximumValue={100}
        step={1}
        className="mb-2"
        minimumTrackTintColor="black"
        maximumTrackTintColor="gray"
        thumbTintColor="black"
        style={{height: 25, width: "106%", marginLeft: "-3%"}}
        thumbStyle={{
          width: 30,
          height: 30,
          borderRadius: 15,
        }}
      />

      <View className="flex-row justify-between items-center">
        <Text
            style={{ fontSize: rf(1.7) }}
            className="w-[75%] text-black font-bold">
          Show Profiles Further Away If I Run Out Of Matches.
        </Text>
        <View style={{justifyContent: 'end', alignItems: 'center'}}>
          {/* <Switch value={isEnabled} onValueChange={setIsEnabled} /> */}
          <Switch
            value={isEnabled}
            onValueChange={
              () => {
                setFinalFilterData((prevState: any) => ({
                  ...prevState,
                  exceedDistance: !isEnabled
                }));
                setIsEnabled(!isEnabled);
              }
            }
          />
        </View>
      </View>
    </View>
  );
};

export default MaxDistance;
