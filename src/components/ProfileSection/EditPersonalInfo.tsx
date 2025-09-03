import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, Platform} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePicker from '@react-native-community/datetimepicker';
import Ionicons from 'react-native-vector-icons/Ionicons'; // Ionicons library

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import {isDate} from 'moment';

const EditPersonalInfo = ({finalData, setFinalData}: any) => {
  const {username, bio, city, height, dob, org} = finalData;
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const [charCount, setcharCount] = useState(0);

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (event.type === 'dismissed') {
      setEditingField(null);
      return;
    }
    if (selectedDate) {
      handleChange('birthday', selectedDate.toISOString().split('T')[0]);
      setEditingField(null);
    }
  };
  const handleChange = (field: string, value: string | any[]) => {
    if (field === 'bio' && value.length > 500) {
      return;
    }
    if (field === 'bio' && value.length < 500) {
      setcharCount(value.length);
    }

    const fieldMapping: {[key: string]: string} = {
      name: 'username',
      location: 'city',
      bio: 'bio',
      height: 'height',
      birthday: 'dob',
      education: 'org',
    };
    setFinalData((prevInfo: any) => ({
      ...prevInfo,
      [fieldMapping[field]]: value,
    }));
  };

  const handleFieldEdit = (field: any) => {
    setEditingField(field);
  };

  const handleSave = () => {
    setEditingField(null);
  };
  console.log(finalData);
  const infoArray = [
    {label: 'Name',     field: 'name', value: username},
    {label: 'Location', field: 'location', value: city},
    {label: 'Bio', field: 'bio', value: bio, isTextArea: true},
    {label: 'Height', field: 'height', value: height},
    {label: 'Birthday', field: 'birthday', value: dob, isDate: true},
    {label: 'Education', field: 'education', value: org},
  ];

  function formatDate(dateString) {
    try {
      // Parse the date string
      const date = new Date(dateString);
      
      // Check for invalid dates
      if (isNaN(date)) {
        throw new Error('Invalid date format');
      }
  
      // Format the date
      const day = date.getDate();
      const month = date.toLocaleString('default', { month: 'long' });
      const year = date.getFullYear();
  
      // Return the formatted string
      return `${day} ${month}, ${year}`;
    } catch (error) {
      console.error('Error formatting date:', error.message);
      return 'Invalid date';
    }
  }

  return (
    <View style={{padding: 15, borderRadius: 20}}>
      <Text
        style={{fontSize: rf(1.8), fontWeight: 'bold', marginBottom: 10}}
        className="text-defaultText font-bold pl-1">
        Personal Information
      </Text>

      {infoArray.map((info, index) => (
        <View key={index} style={{marginBottom: 15}}>
          {editingField === info.field ? (
            <View>
              <TextInput
                multiline={info.isTextArea}
                numberOfLines={info.isTextArea ? 4 : 1}
                maxLength={info.isTextArea ? 500 : undefined}
                value={info.value}
                onChangeText={text => handleChange(info.field, text)}
                style={{
                  padding: 10,
                  backgroundColor: 'white',
                  borderRadius: 10,
                  height: info.isTextArea ? 100 : 40,
                  textAlignVertical: 'top',
                }}
                className="text-defaultText border border-[#878A93] text-md"
              />
              {info.isTextArea && (
                <Text
                  style={{
                    fontSize: rf(1.8),
                    color: 'gray',
                    textAlign: 'right',
                  }}>
                  {charCount}/500 characters
                </Text>
              )}
              <View className="flex-row justify-between">
                <TouchableOpacity
                  onPress={handleSave}
                  style={{
                    backgroundColor: '#994ECC',
                    padding: 7,
                    borderRadius: 10,
                    alignItems: 'center',
                    marginTop: 10,
                    width: '69%'
                  }}>
                  <Text
                    style={{color: 'white', fontWeight: 'semibold', fontSize: rf(1.8)}}>
                    Save
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleSave}
                  style={{
                    backgroundColor: '#878A93',
                    padding: 7,
                    borderRadius: 10,
                    alignItems: 'center',
                    marginTop: 10,
                    width: '29%'
                  }}>
                  <Text
                    style={{color: 'white', fontWeight: 'semibold', fontSize: rf(1.8)}}>
                    Cancel
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => {
                handleFieldEdit(info.field);
                if (info.isDate) setShowDatePicker(true);
              }} 
              className="flex-row justify-between items-center border border-[#878A93] p-3 bg-white rounded-lg">
              <Text style={{fontSize: rf(1.6)}} className="text-black">
                {info.label}
              </Text>
              <View className="flex-row items-center">
                { info.label!="Birthday" && <Text
                  style={{fontSize: rf(1.6)}}
                  className="text-gray-500">
                    {info.value && info.value.length > 25
                      ? `${info.value.slice(0, 25)}...`
                      : info.value}
                </Text>}
                { info.label=="Birthday" && <Text
                  style={{fontSize: rf(1.6)}}
                  className="text-gray-500">
                    {formatDate(info.value)}
                </Text>}
                <Icon
                  name="chevron-right"
                  color="black"
                  size={20}
                  style={{marginLeft: 5}}
                />
              </View>
            </TouchableOpacity>
          )}
        </View>
      ))}
      {showDatePicker && (
        <DateTimePicker
          value={new Date(dob || new Date())}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
          maximumDate={new Date()}
        />
      )}
    </View>
  );
};

export default EditPersonalInfo;
