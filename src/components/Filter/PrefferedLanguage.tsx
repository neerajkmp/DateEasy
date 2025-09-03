import React, { useEffect, useState } from 'react';
import { View, Text, Modal, TouchableOpacity, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import BottomModal from '../BottomModal';

const PrefferedLanguage = ({ finalFilterdata, setFinalFilterData }) => {
  const [isModalVisible, setModalVisible] = useState(false);

  useEffect(()=>{
    setSelectedLanguage(finalFilterdata?.language);
  },[finalFilterdata?.language]);

  const languages = [
    'English',
    'Spanish',
    'French',
    'German',
    'Italian',
    'Portuguese',
    'Chinese',
    'Japanese',
    'Hindi',
    'Arabic',
  ];

  const setSelectedLanguage = (data) => {
    setFinalFilterData(prevdata => ({
      ...prevdata,
      language: data,
    }));
  };
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  return (
    <View>
      {/* Preferred Language */}
      <View className="mb-4">
        <Text
            style={{ marginBottom: hp('1%'), marginTop: hp('0.5%'), fontSize: rf(1.7) }}
            className="text-defaultText font-bold">
          What's The Language Of Love For You?
        </Text>
        <TouchableOpacity
          onPress={toggleModal}
          className="bg-white p-3 rounded-2xl flex flex-row justify-between border border-[#CACACA]">
          <Text
            style={{ fontSize: rf(1.7) }}
            className="text-defaultText justify-center mt-1 font-bold">
            {finalFilterdata?.language ? finalFilterdata?.language : 'Preferred Language'}
          </Text>
          <Icon name="chevron-right" color="black" size={30} />
        </TouchableOpacity>
      </View>

      { isModalVisible && 
        <BottomModal
          finalData={finalFilterdata?.language}
          setFinalData={setSelectedLanguage}
          sliderContent={languages}
          setStatus={() => setModalVisible(false)}
          choice='single'
        />}
    </View>
  );
};

export default PrefferedLanguage;
