import {View, Image, Text, Button} from 'react-native';
import {useState} from 'react';
import React from 'react';
import {ScrollView, TouchableOpacity} from 'react-native-gesture-handler';
import DateTimePicker from '@react-native-community/datetimepicker';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

export default function BirthDatePage({formData, setFormData}: any) {
  const [birthDate, setBirthDate] = useState<any>(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const onDateChange = (event: any, selectedDate: any) => {
    const currentDate = selectedDate || birthDate;
    setShowPicker(false);
    setBirthDate(currentDate);
    setFormData({...formData, dob: currentDate});
  };

  const resetHandler = () => {
    setBirthDate(new Date());
  };

  const showDatePicker = () => {
    setShowPicker(true);
  };

  return (
    <ScrollView className="flex-1">
      <View className="px-[30px]">
        <TouchableOpacity
          onPress={showDatePicker}
          className="border-2 border-blueText rounded-2xl text-center"
          style={{ padding: hp('1.7')  }}>
          <Text className="text-defaultText text-center">
            {birthDate?.toLocaleDateString() || 'Select Birthdate'}
          </Text>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={birthDate}
            mode="date"
            display="default"
            onChange={onDateChange}
            maximumDate={new Date()}
          />
        )}
      </View>

      <View className="w-[100%] items-center">
      <TouchableOpacity
        className="w-[30%]"
        style={{ marginTop: hp('4')  }}
        onPress={resetHandler}>
        <Text
            className="text-blue-400 text-center rounded-3xl px-5 py-2 bg-[#D3D3D3]"
            style={{
                paddingTop: hp('1'),
                paddingBottom: hp('1'),
                paddingRight: hp('2.5'),
                paddingLeft: hp('2.5'),
                fontSize: rf(1.8)
            }}>
          Reset
        </Text>
      </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
