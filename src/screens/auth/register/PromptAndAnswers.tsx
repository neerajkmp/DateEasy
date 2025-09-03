import React, {useEffect, useState} from 'react';
import {ScrollView, View, Text, Alert} from 'react-native';
import AuthButton from '../../../components/AuthButton';
import PromptTextarea from '../../../components/PromptTextarea';
import callApi from '../../../util/api';
import {getCurUser} from '../../../util/getUser';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {TouchableOpacity} from 'react-native-gesture-handler';

export default function PromptAndAnswers({navigation, route}: any) {
  const {MainStackScreen} = route.params;
  const [open, setOpen] = useState(-1);
  const prompts = [
    'Favorite Way To Spend A Weekend?',
    "What's A Small Thing That Makes Your Day Better?",
    'The Best Part Of A First Date?',
    "What's Your Go-To Comfort Food?",
    'One Hobby I Could Never Give Up Is...',
    "If I Could Live Anywhere In The World, I'd Choose...",
    'My Friends Would Describe Me As...',
    "I'm Most Passionate About...",
  ];

  const [answers, setAnswers] = useState(
    prompts.map(prompt => ({prompt, ans: ''})),
  );
  const [curUser, setCurUser] = useState<any>();

  useEffect(() => {
    const getUser = async () => {
      const user = await getCurUser();
      setCurUser(user);
    };
    getUser();
  }, []);

  const handleAnswerChange = (index: any, newAnswer: any) => {
    const updatedAnswers = [...answers];
    updatedAnswers[index].ans = newAnswer;
    setAnswers(updatedAnswers);
  };

  const handleNext = async () => {
    const filledAnswers = answers.filter(({ans}) => ans.trim() !== '');
    if (filledAnswers.length < 1) {
      Alert.alert('Validation Error', 'Please answer atleast one prompts.');
      return;
    }
    {
      MainStackScreen &&
        navigation.navigate('EditPrompts', {
          finalData: {promptsAnswers: answers},
        });
    }

    try {
      const payload = {userID: curUser?._id, promptsAnswers: filledAnswers};
      const response = await callApi('/profile/update', payload, 'POST');
      if (response.statusCode === 200) {
        Alert.alert('Success', 'Profile updated successfully.');
        navigation.navigate('MainStack');
      } else {
        Alert.alert('Error', response.message || 'Failed to update profile.');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'Failed to update profile.');
    }
  };

  return (
    <View
      style={{paddingTop: hp('3%'), paddingBottom: wp('2.5%')}}
      className="h-full flex-1 bg-white">
      {/* Header */}
      <View className="flex flex-row w-full items-start">
        <View className="w-[20%] pl-[2vw]">
          <Icon
            onPress={() => navigation.goBack()}
            name={'chevron-left'}
            size={hp('5%')}
            color="black"
          />
        </View>
        <View className="w-[60%]">
          <Text
            style={{fontFamily: 'Satoshi', fontSize: rf(3.2)}}
            className="m-0 font-bold text-center text-black">
            Select A Prompt
          </Text>
          <Text
            style={{fontFamily: 'Satoshi', fontSize: rf(1.8)}}
            className="text-center text-gray-500 mx-auto my-0 p-2">
            Please select two or more to proceed.
          </Text>
        </View>
        {!MainStackScreen && (
          <View className="w-[20%]">
            <TouchableOpacity onPress={() => navigation.navigate('MainStack')}>
              <Text
                style={{fontFamily: 'Satoshi', fontSize: rf(2)}}
                className="mt-2 font-bold text-center text-gray-500">
                Skip
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      <ScrollView>
        <View className="w-[95%] flex flex-row justify-center flex-wrap mx-auto p-2">
          {prompts.map((prompt, index) => (
            <PromptTextarea
              key={index}
              prompt={prompt}
              open={open}
              index={index}
              setOpen={setOpen}
              answered={answers[index].ans != ''}
              onChange={(newAnswer: any) =>
                handleAnswerChange(index, newAnswer)
              }
            />
          ))}
        </View>
      </ScrollView>
      <View className="w-[95%] mx-auto">
        <AuthButton btnLabel="Next" navTo="" onPress={handleNext} />
      </View>
    </View>
  );
}
