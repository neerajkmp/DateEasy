import React, { useEffect, useState } from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import BottomToUpSlider from '../ProfileSection/BottomToUpSlider';
import BottomModal from '../BottomModal';
const InterestedIn = ({finalFilterdata, setFinalFilterData}:any) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [temp, setTemp] = useState({
    field: '',
    options: ["Female", "Male", "Non-Binary"],
  });
  console.log(finalFilterdata);

  const setFinalGenderData = (data: String) => {
    setFinalFilterData((prevState: any) => ({
      ...prevState,
      preferredGender: getShortForm(data)
    }));
  };

  const getFullForm = (data: String) => {
    if( data=="f" || data=="Female" )
      return "Female";
    else if( data=="m" || data=="Male" )
      return "Male";
    return "Non-Binary";
  };
  const getShortForm = (data: String) => {
    if( data=="f" || data=="Female" )
      return "f";
    else if( data=="m" || data=="Male" )
      return "m";
    return "o";
  };
  const handleSelection = (gender: any) => {
    setFinalFilterData((prevState: any) => ({
      ...prevState,
      preferredGender: gender,
    }));
    setModalVisible(false);
  };

  return (
    <View className="mb-4 mt-3">
      <Text
        style={{ marginBottom: hp('1%'), marginTop: hp('0.5%'), fontSize: rf(1.7) }}
        className="text-defaultText font-bold">Who's Your Vibe?</Text>
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        className="border p-3 rounded-2xl bg-white border border-[#CACACA]">
        <Text
            style={{ fontSize: rf(1.7) }}
            className="text-black font-bold mb-1">Interested In</Text>
        <View className="flex flex-row justify-between items-center">
          <Text
            style={{ fontSize: rf(1.7) }}
            className="text-defaultText font-bold text-gray-500">
              {getFullForm(finalFilterdata.preferredGender)}
            </Text>
          <Icon name="chevron-right" color="black" size={25} />
        </View>
      </TouchableOpacity>

      {/* Modal for Gender Selection */}
      { modalVisible && 
        <BottomModal
          finalData={finalFilterdata.preferredGender}
          setFinalData={setFinalGenderData}
          sliderContent={temp.options}
          setStatus={() => setModalVisible(false)}
          choice='single'
        />}
    </View>
  );
};

export default InterestedIn;
