import Slider from '@react-native-community/slider';
import React, {useEffect, useState} from 'react';
import {View, Text} from 'react-native';
import Switch from '../Switch';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';

const HeightFilter = ({finalFilterdata, setFinalFilterData}: any) => {
  // We are assuming that we get height of User in cm in finalFilterdata.height
  const [heightCm, setHeightCm] = useState(finalFilterdata.height || 0);
  const CMtoFIConverter = value => {
    // Convert CM to inches
    const totalInches = value / 2.54;

    // Calculate feet (integer part of totalInches / 12)
    const feet = Math.floor(totalInches / 12);

    // Calculate remaining inches (remainder)
    const inches = Math.round(totalInches % 12); // Round to the nearest whole number

    return `${feet}'${inches}"`;
  };

  const [heightFI, setHeightFI] = useState(
    CMtoFIConverter(finalFilterdata.height),
  );
  const [isEnabled, setIsEnabled] = useState(
    finalFilterdata.exceedHeight || false,
  );
  const handleSliderComplete = () => {
    // write code to update setFinalFilterData with the data.
  };
  useEffect(() => {
    setHeightFI(CMtoFIConverter(heightCm));
  }, [heightCm]);

  return (
    <View className="p-3 mt-1 bg-white rounded-2xl border border-[#CACACA]">
      {/* Height */}
      <View className="flex-row justify-between mb-1">
        <Text
          style={{fontSize: rf(1.8)}}
          className=" font-bold text-defaultText">
          Height
        </Text>
        <Text style={{fontSize: rf(1.8)}} className="font-bold text-gray-500">
          {heightFI}
        </Text>
      </View>
      <Slider
        // value={finalFilterdata.height}
        value={heightCm}
        onValueChange={value => {
          setHeightCm(value);
        }}
        onSlidingComplete={handleSliderComplete}
        minimumValue={50}
        maximumValue={300}
        step={1}
        className="mb-2"
        minimumTrackTintColor="black"
        maximumTrackTintColor="gray"
        thumbTintColor="black"
        style={{height: 25}}
        thumbStyle={{
          width: 30,
          height: 30,
          borderRadius: 15,
        }}
      />

      <View className="flex-row justify-between items-center mt-1">
        <Text
          style={{fontSize: rf(1.8)}}
          className="w-[75%] text-black font-bold">
          Show other people if I run out
        </Text>
        <View style={{justifyContent: 'end', alignItems: 'center'}}>
          {/* <Switch value={isEnabled} onValueChange={setIsEnabled} /> */}
          <Switch
            value={isEnabled}
            onValueChange={() => {
              setIsEnabled(!isEnabled);
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default HeightFilter;
