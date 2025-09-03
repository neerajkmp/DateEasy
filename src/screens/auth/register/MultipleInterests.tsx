import {View, Text, Alert} from 'react-native';
import React, {useEffect, useState} from 'react';
import InterestCapsule from '../../../components/InterestSection/InterestCapsule';
import {ScrollView} from 'react-native-gesture-handler';
import AuthButton from '../../../components/AuthButton';
import callApi from '../../../util/api';
import {getCurUser} from '../../../util/getUser';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {useToast} from 'react-native-toast-notifications';
import {useRoute} from '@react-navigation/native';

export default function MultipleInterests({navigation}: any) {
  const route = useRoute(); // Access the route object
  const toast = useToast();
  const {MainStackScreen, selectedInterestEditProfile} = route.params;
  let navPath = route.params?.navPath || null;
  const nextPath = navPath
    ? navPath.length > 0
      ? navPath[0]
      : 'MainStack'
    : 'PromptAndAnswers';
  const futurePath = navPath ? navPath?.slice(1) : null;
  const interests = [
    '🎨 Painting & Drawing',
    '🎮 Gaming',
    '🛼 Roller Skating',
    '🛠️ DIY Projects',
    '🌮 Art/Crafting',
    '🏀 Basketball',
    '🌱 Eco-Friendly Living',
    '💻 Tech & Web Design',
    '🎭 Plays',
    '🎸 Playing An Instrument',
    '🎮 Mobile Gaming',
    '📸 Photography',
    '🎬 Movie Buff',
    '🌿 Nature Walks',
    '🎤 Concerts',
    '🎧 Indie Music Lover',
    '🛹 Skateboarding',
    '📚 Book Lover',
    '🥾 Hiking',
    '🍳 Cooking',
    '🎉 Events',
    '🎨 Meme Creation',
    '🎶 Lo-Fi Beats',
    '🏅 Sports',
    '🍕 Foodie Adventures',
    '💪 Fitness',
    '🎥 Movies',
    '📅 Meeting',
    '✈️ Traveling',
    '🚴 Cycling',
    '🌴 Travel Enthusiast',
    '🎭 Cosplay',
    '🎨 Painting',
    '🏖️ Beach',
    '🎉 Parties',
    '🎤 Karaoke',
    '🧘‍♀️ Meditation',
    '🎸 Guitar Playing',
    '🎶 Music',
    '📺 TV',
    '📖 Reading',
  ];

  const [selectedInterest, setSelectedInterest] = useState([]);
  const [curUser, setCurUser] = useState<any>();

  useEffect(() => {
    const fetchCurUser = async () => {
      const user = await getCurUser();
      console.log('user:', user);
      setCurUser(user);
    };
    fetchCurUser();
  }, []);

  const handleSubmit = async () => {
    const userID = curUser?._id;
    const profileData = {
      userID,
      interests: selectedInterest,
    };

    try {
      const response = await callApi('/profile/update', profileData, 'POST');
      if (response.statusCode === 200) {
        toast.show('Profile updated successfully!', {
          type: 'success',
          placement: 'bottom',
          duration: 2000,
          offset: 30,
          animationType: 'slide-in',
        });
        if (futurePath) navigation.navigate(nextPath, {navPath: futurePath});
        else navigation.navigate(nextPath);
      } else {
        toast.show('Error updating profile', {
          type: 'danger',
          placement: 'bottom',
          duration: 2000,
          offset: 30,
          animationType: 'slide-in',
        });
      }
    } catch (error) {
      console.error('Error in API call:', error);
    }
  };

  const handleNext = async () => {
    if (selectedInterest.length < 2) {
      toast.show('Please select at least two interests', {
        type: 'danger',
        placement: 'bottom',
        duration: 2000,
        offset: 30,
        animationType: 'slide-in',
      });
      return;
    } else {
      handleSubmit();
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
            Select Your Interests
          </Text>
          <Text
            style={{fontFamily: 'Satoshi', fontSize: rf(1.8)}}
            className="text-center text-gray-500 mx-auto my-0 p-2">
            Please select two or more to proceed.
          </Text>
        </View>
        {!MainStackScreen && (
          <View className="w-[20%]">
            <TouchableOpacity
              onPress={() => {
                if (futurePath)
                  navigation.navigate(nextPath, {navPath: futurePath});
                else navigation.navigate(nextPath);
              }}>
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
        <View className="F-[95%] flex flex-row justify-center flex-wrap mx-auto p-2">
          {interests?.map((interest, index) => (
            <InterestCapsule
              key={index}
              interest={interest}
              selectedInterest={selectedInterest}
              setSelectedInterest={setSelectedInterest}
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
