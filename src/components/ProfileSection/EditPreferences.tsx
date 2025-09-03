import React, {useState} from 'react';
import {View, Text, Image, TouchableOpacity, ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import EditPersonalInfo from './EditPersonalInfo';
import PhotoPicker from './PhotoPicker';
import EditPrompts from './EditPrompts';
import PremiumIcon from '../../../assets/PremiumIcon.png';
import StarTick from '../../AssetsComponents/General/StarTick';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import SlidingTabsExample from './SlidingTabsExample';
import PrefferedLanguage from '../Filter/PrefferedLanguage';
import {useToast} from 'react-native-toast-notifications';
import BottomModal from '../BottomModal';

const EditPreferences = ({
  finalData,
  setFinalData,
  personalInfo,
  setPersonalInfo,
  handleChildData,
}: any) => {
  const navigation = useNavigation();
  const {
    gender,
    lookingFor,
    relationshipPreference,
    smoke,
    religion,
    pet,
    alcohol,
    gym,
    weather,
    interests,
    language,
    specInterests,
  } = finalData;
  const [isModalVisible, setModalVisible] = useState(false);
  const [sliderOptions, setSliderOptions] = useState([]);
  const [modalField, setModalField] = useState('');
  const [modalDataType, setModalDataType] = useState('');
  const openInterestEditor = () => {
    navigation.navigate('EditInterest', {
      initialSelectedInterests: finalData.interests || [],
      onInterestsUpdate: updatedInterests => {
        setFinalData(prev => ({
          ...prev,
          interests: updatedInterests,
        }));
      },
    });
  };
  const updateLifestyleModalData = (value: string) => {
    const tempArr = finalData?.specInterests.map((element: any) => {
      if (element.code === modalField) {
        return {...element, answer: value};
      }
      return element;
    });
    setFinalData((prevData: {interest: any[]}) => ({
      ...prevData,
      specInterests: tempArr,
    }));
    setModalField('');
    setSliderOptions([]);
    setModalVisible(false);
  };
  const updatePreferenceModalData = (value: string) => {
    setFinalData((prevData: {interest: any[]}) => ({
      ...prevData,
      [modalField]: value == 'Male' ? 'm' : value == 'Female' ? 'f' : value,
    }));
    setModalField('');
    setSliderOptions([]);
    setModalVisible(false);
  };
  const setSelectedLanguage = data => {
    setFinalData(prevdata => ({
      ...prevdata,
      language: data,
    }));
  };

  const handleFieldClick = (field: string, options: any, type: any) => {
    console.log(field, options);
    setModalField(field);
    setSliderOptions(options);
    setModalDataType(type);
    setModalVisible(true);
  };
  const toast = useToast();
  const giveToast = () => {
    toast.show('Use of this button is not finalized yet!', {
      type: 'warning',
      placement: 'bottom',
      duration: 2000,
      offset: 30,
      animationType: 'slide-in',
    });
  };
  const handleRemoveInterest = (itemToRemove: any) => {
    setFinalData((prevData: {interest: any[]}) => ({
      ...prevData,
      interests: prevData.interests.filter(item => item !== itemToRemove),
    }));
  };
  const getFullForm = (item: any) => {
    if (item == 'f' || item == 'Female') {
      return 'Female';
    }
    if (item == 'm' || item == 'Male') {
      return 'Male';
    }
    return item;
  };
  const Preferences = [
    {
      label: 'What is your gender',
      field: 'gender',
      options: ['Male', 'Female'],
      value: gender,
    },
    {
      label: 'Looking For',
      field: 'lookingFor',
      options: ['Male', 'Female'],
      value: lookingFor,
    },
    {
      label: 'Relationship Type',
      field: 'relationshipPreference',
      options: [
        'Life Long partner',
        'Long term relationship',
        'Short term relationship',
        'Friendship & connection',
        'Situationship',
        'Something Casual',
      ],
      value: relationshipPreference,
    },
  ];
  const lifestyle = [
    {
      label: specInterests[0].title,
      field: specInterests[0].code,
      options: [
        '😺 Yes, Cat',
        '🐶 Yes, Dog',
        '🐰 Yes, Other',
        '🦖 Yes, Exotic Pets',
        '🐾 Yes, Both',
        '🚫 No Pets',
      ],
      value: specInterests[0].answer,
    },
    {
      label: specInterests[1].title,
      field: specInterests[1].code,
      options: [
        '✝️ Christianity',
        '🕉️ Hinduism',
        '🕌 Islam',
        '🌟 Prefer Not To Say',
        '🚫 Atheist',
        '🌏 Other',
      ],
      value: specInterests[1].answer,
    },
    {
      label: specInterests[2].title,
      field: specInterests[2].code,
      options: [
        '👶 I Have Kids',
        '👶 I Want Kids Someday',
        '🚫 I Don’t Want Kids',
        '🤷 Prefer Not To Say',
      ],
      value: specInterests[2].answer,
    },
    {
      label: specInterests[3].title,
      field: specInterests[3].code,
      options: [
        '💪 Fitness Enthusiast',
        '🏃‍♂️ Regularly Active',
        '🛋️ Lightly Active',
        '🤷 Prefer Not To Say',
      ],
      value: specInterests[3].answer,
    },
    {
      label: specInterests[4].title,
      field: specInterests[4].code,
      options: [
        '🥩 Non-Vegetarian',
        '🥗 Vegetarian',
        '🌱 Vegan',
        '🐟 Pescatarian',
        '🥚 Eggetarian',
        '🤷 Prefer Not To Say',
      ],
      value: specInterests[4].answer,
    },
    {
      label: specInterests[5].title,
      field: specInterests[5].code,
      options: [
        '🚬 Yes, Regularly',
        '💨 Occasionally',
        '🚫 No',
        '🤷 Prefer Not To Say',
      ],
      value: specInterests[5].answer,
    },
    {
      label: specInterests[6].title,
      field: specInterests[6].code,
      options: [
        '🍺 Yes, Regularly',
        '🍷 Occasionally',
        '🚫 No',
        '🤷 Prefer Not To Say',
      ],
      value: specInterests[6].answer,
    },
    {
      label: specInterests[7].title,
      field: specInterests[7].code,
      options: [
        '✈️ Frequently',
        '🚗 Occasionally',
        '🏡 Rarely',
        '🚫 Never',
        '🤷 Prefer Not To Say',
      ],
      value: specInterests[7].answer,
    },
    {
      label: specInterests[8].title,
      field: specInterests[8].code,
      options: [
        '🗳️ Liberal',
        '🤝 Moderate',
        '🏛️ Conservative',
        '🚫 Apolitical',
        '🤷 Prefer Not To Say',
      ],
      value: specInterests[8].answer,
    },
    {
      label: specInterests[9].title,
      field: specInterests[9].code,
      options: [
        '🎸 Rock',
        '🎤 Pop',
        '🎹 Classical',
        '🎵 Hip-Hop',
        '🎼 Jazz',
        '🎻 Country',
        '🎧 EDM',
        '🤷 Prefer Not To Say',
      ],
      value: specInterests[9].answer,
    },
    {
      label: specInterests[10].title,
      field: specInterests[10].code,
      options: [
        '🎥 Action',
        '🤣 Comedy',
        '💘 Romance',
        '👻 Horror',
        '🧠 Thriller',
        '🎞️ Drama',
        '🛸 Sci-Fi',
        '🤷 Prefer Not To Say',
      ],
      value: specInterests[10].answer,
    },
    {
      label: specInterests[11].title,
      field: specInterests[11].code,
      options: [
        '🍕 Italian',
        '🍣 Japanese',
        '🌮 Mexican',
        '🥘 Indian',
        '🍔 American',
        '🍜 Chinese',
        '🥗 Mediterranean',
        '🌍 African',
        '🍷 French',
        '🍤 Thai',
        '🥩 BBQ/Grill',
        '🧀 European',
        '🤷 Prefer Not To Say',
      ],
      value: specInterests[11].answer,
    },
  ];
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
  return (
    <View>
      <ScrollView className="p-3 h-full">
        <TouchableOpacity
          onPress={giveToast}
          className="bg-white flex-row justify-between items-center p-3 rounded-2xl border border-gray-300">
          <View className="flex flex-row items-center">
            <StarTick height={22} width={22} />
            <Text style={{fontSize: rf(1.8)}} className="ml-5 text-defaultText">
              Verify Your Profile
            </Text>
          </View>
          <Icon
            name="chevron-right"
            color="black"
            size={20}
            style={{marginLeft: 5}}
          />
        </TouchableOpacity>
        <View className="bg-[#FFFFFF] rounded-2xl mt-4 border border-gray-300">
          <EditPersonalInfo
            personalInfo={personalInfo}
            finalData={finalData}
            setFinalData={setFinalData}
            setPersonalInfo={setPersonalInfo}
          />
        </View>
        <View
          style={{padding: 15, borderRadius: 20}}
          className="mt-4 bg-[#FFFFFF] rounded-2xl border border-gray-300">
          <Text
            style={{fontSize: rf(1.8), fontWeight: 'bold', marginBottom: 10}}
            className="text-defaultText font-bold pl-1">
            Upload Your Photos
          </Text>
          <PhotoPicker finalData={finalData} setFinalData={setFinalData} />
        </View>
        <EditPrompts finalData={finalData} setFinalData={setFinalData} />
        <View
          style={{padding: 15, borderRadius: 20}}
          className="mt-4 bg-[#FFFFFF] rounded-2xl border border-gray-300">
          <Text
            style={{fontSize: rf(1.8), fontWeight: 'bold', marginBottom: 10}}
            className="text-defaultText font-bold pl-1">
            Preferences
          </Text>
          {Preferences.map(preference => (
            <TouchableOpacity
              key={preference.field}
              className="flex-row justify-between items-center border border-[#878A93] p-3 bg-white rounded-lg mb-4"
              onPress={() =>
                handleFieldClick(
                  preference.field,
                  preference.options,
                  'preference',
                )
              }>
              <Text style={{fontSize: rf(1.6)}} className="text-defaultText">
                {preference.label}
              </Text>
              <Text style={{fontSize: rf(1.6)}} className="text-gray-500">
                {getFullForm(preference.value)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <View
          style={{padding: 15, borderRadius: 20}}
          className="mt-4 bg-[#FFFFFF] rounded-2xl border border-gray-300">
          <Text
            style={{fontSize: rf(1.8), fontWeight: 'bold', marginBottom: 10}}
            className="text-defaultText font-bold pl-1">
            Lifestyle
          </Text>
          {lifestyle.map(item => (
            <TouchableOpacity
              key={item.field}
              className="flex-row justify-between items-center border border-[#878A93] p-3 bg-white rounded-lg mb-4"
              onPress={() =>
                handleFieldClick(item.field, item.options, 'lifestyle')
              }>
              <Text
                style={{fontSize: rf(1.6)}}
                className="text-defaultText w-[55%] flex-wrap">
                {item.label}
              </Text>
              <Text
                style={{fontSize: rf(1.6)}}
                className="text-gray-500 w-[40%] flex-wrap text-right">
                {item.value}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View
          style={{padding: 15, borderRadius: 20}}
          className="mt-4 bg-[#FFFFFF] rounded-2xl border border-gray-300">
          <Text
            style={{fontSize: rf(1.8), fontWeight: 'bold', marginBottom: 10}}
            className="text-defaultText font-bold pl-1">
            Interests
          </Text>
          <View className="flex-col mb-3">
            {interests?.map((item, index) => (
              <TouchableOpacity
                key={index}
                // onPress={() => handleRemoveInterest(item)}
                onPress={giveToast}
                className="m-1 p-1 bg-white rounded-lg">
                <Text style={{fontSize: rf(1.8)}} className="text-gray-500">
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity onPress={openInterestEditor} className="flex-row">
            <Text
              style={{fontSize: rf(1.6)}}
              className="flex-grow mr-2 p-3 text-gray-500 border border-[#878A93] rounded-xl pl-3">
              Add new interest
            </Text>
          </TouchableOpacity>
        </View>
        {isModalVisible && (
          <BottomModal
            finalData={finalData}
            setFinalData={
              modalDataType == 'lifestyle'
                ? updateLifestyleModalData
                : modalDataType == 'language'
                ? setSelectedLanguage
                : updatePreferenceModalData
            }
            sliderContent={sliderOptions}
            setStatus={() => setModalVisible(false)}
            choice="single"
          />
        )}

        <View className="flex flex-row items-center mt-6">
          <Text style={{fontSize: rf(1.6)}} className="text-gray-500 mx-auto">
            Joined on {'23rd September, 2024'}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default EditPreferences;
