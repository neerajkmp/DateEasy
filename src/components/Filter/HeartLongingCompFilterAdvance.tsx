import {View, Text} from 'react-native';
import React, {useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import {TouchableOpacity} from 'react-native-gesture-handler';
import TickedCheckBoxComp from '../../AssetsComponents/General/TickedCheckBoxComp';
import UntickedCheckBoxComp from '../../AssetsComponents/General/UntickedCheckBoxComp';

export default function HeartLongingCompFilterAdvance({
  finalFilterdata,
  setFinalFilterData,
}) {
  const [preferenceOptions, setPreferenceOptions] = useState([
    'Life Long partner',
    'Long term relationship',
    'Short term relationship',
    'Friendship & connection',
    'Situationship',
    'Something Casual',
  ]);
  const setSelectedPreference = data => {
    setFinalFilterData(prevState => ({
      ...prevState,
      relationshipPreference: data,
    }));
  };

  return (
    <View
      style={{gap: hp('1.5%')}}
      className="border border-[#CACACA] rounded-2xl p-3">
      {preferenceOptions.map((preferenceOption, index) => (
        <View
          key={index}
          className="border border-[#CACACA] rounded-2xl px-4 py-3 flex-col">
          <View className="flex-row justify-between items-center">
            <Text style={{fontSize: rf(1.7), color: '#000'}}>
              {preferenceOption}
            </Text>
            <TouchableOpacity
              onPress={() => setSelectedPreference(preferenceOption)}
              className="flex-row items-center">
              {finalFilterdata.relationshipPreference == preferenceOption ? (
                <TickedCheckBoxComp height={hp('2%')} width={hp('2%')} />
              ) : (
                <UntickedCheckBoxComp height={hp('2%')} width={hp('2%')} />
              )}
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
}
