import React, { useState, useEffect } from 'react';
import { View, Text, TextInput } from 'react-native';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import Switch from '../Switch';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

const AgeRange = ({ finalFilterdata, setFinalFilterData }: any) => {
  // Initialize local state from finalFilterdata
  const [ageRange, setAgeRange] = useState({
    min: finalFilterdata.ageRange?.min || 18,
    max: finalFilterdata.ageRange?.max || 100,
  });
  const [isEnabled, setIsEnabled] = useState(finalFilterdata?.exceedAge);

  
  useEffect(() => {
    if (finalFilterdata?.exceedAge !== undefined) {
      setIsEnabled(finalFilterdata.exceedAge);
    }
  }, [finalFilterdata.exceedAge]);

  // Sync local state with finalFilterdata whenever it changes
  useEffect(() => {
    setAgeRange(finalFilterdata.ageRange);
  }, [finalFilterdata.ageRange]);

  // Update local state on slider interaction
  const handleSliderChange = (values: any) => {
    const newRange = { min: values[0], max: values[1] };
    setAgeRange(newRange);

    // Real-time update to parent state
    setFinalFilterData((prevdata: any) => ({
      ...prevdata,
      ageRange: newRange,
    }));
  };

  // Update local state and parent state on manual input
  const handleManualInput = (value: any, type: any) => {
    const parsedValue = parseInt(value, 10);
    if (!isNaN(parsedValue)) {
      const updatedRange = { ...ageRange, [type]: parsedValue };

      // Ensure min is less than max
      if (updatedRange.min >= 18 && updatedRange.max <= 100 && updatedRange.min <= updatedRange.max) {
        setAgeRange(updatedRange);

        // Real-time update to parent state
        setFinalFilterData((prevdata: any) => ({
          ...prevdata,
          ageRange: updatedRange,
        }));
      }
    }
  };

  return (
    <View className="bg-white border border-[#CACACA] rounded-2xl p-3">
      {/* Age Range Text */}
      <View className="flex-row justify-between items-center">
        <Text 
          style={{ fontSize: rf(1.7) }}
          className="font-medium text-black  font-bold">Age Range</Text>
        <Text 
          style={{ fontSize: rf(1.7) }}
          className="text-base  text-gray-700 font-bold">{`${ageRange.min} - ${ageRange.max}`}</Text>
      </View>

      {/* Manual Input Fields */}
      {/* <View className="flex-row justify-between mb-3">
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 5,
            color: 'black',
            padding: 8,
            width: '45%',
            textAlign: 'center',
          }}
          keyboardType="numeric"
          value={ageRange.min.toString()}
          onChangeText={(value) => handleManualInput(value, 'min')}
          placeholder="Min Age"
        />
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 5,
            color: 'black',
            padding: 8,
            width: '45%',
            textAlign: 'center',
          }}
          keyboardType="numeric"
          value={ageRange.max.toString()}
          onChangeText={(value) => handleManualInput(value, 'max')}
          placeholder="Max Age"
        />
      </View> */}

      {/* Range Slider */}
      <View className="w-[100%] justify-center items-center">
        <MultiSlider
          values={[ageRange.min, ageRange.max]}
          onValuesChange={handleSliderChange} // Real-time updates on slider move
          min={18}
          max={100}
          step={1}
          sliderLength={wp("80%")}
          selectedStyle={{
            backgroundColor: '#5108C4', // Track filled color
          }}
          unselectedStyle={{
            backgroundColor: 'gray', // Track unfilled color
          }}
          trackStyle={{
            height: 2, // Track height
          }}
          markerStyle={{
            height: 13,
            width: 13,
            borderRadius: 12.5,
            backgroundColor: '#5108C4', // Thumb color
          }}
        />
      </View>
      {/* Toggle Switch */}
      <View className="flex flex-row items-center justify-between ">
        <Text 
          style={{ fontSize: rf(1.7) }}
          className="text-black  flex flex-wrap w-[87%] font-bold">
          Show Profiles Slightly Beyond My Preferred Distance If I Run Out Of Matches.
        </Text>
        <Switch
          value={isEnabled}
          onValueChange={
            () => {
              setFinalFilterData((prevState: any) => ({
                ...prevState,
                exceedAge: !isEnabled
              }));
              setIsEnabled(!isEnabled);
            }
          }
        />
      </View>
    </View>
  );
};

export default AgeRange;
