import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Alert, BackHandler } from 'react-native';
import InterestSection from '../../../components/InterestSection/InterestSection';
import AuthButton from '../../../components/AuthButton';
import callApi from '../../../util/api';
import {getCurUser} from '../../../util/getUser';
import { useToast } from "react-native-toast-notifications";
import Icon from 'react-native-vector-icons/MaterialIcons';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useRoute } from '@react-navigation/native';

export default function KnowYouBetter({navigation}: any) {
  const route = useRoute(); // Access the route object
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [curUser, setCurUser] = useState<any>();
  let navPath = route.params?.navPath || null;
  const nextPath =    navPath 
                        ?   navPath.length > 0 ? navPath[0]
                                :   "MainStack"
                        : "YourBestShots";
  const futurePath = navPath ? navPath?.slice(1) : null;
  const toast = useToast();

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurUser();
      console.log('user:', user);
      setCurUser(user);
    };
    fetchUser();

    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [navigation]);

  const interestDemo = [
    {
      code: 'own_pet',
      interestCategory: 'Do you own a pet?',
      interests: [
        '😺 Yes, Cat',
        '🐶 Yes, Dog',
        '🐰 Yes, Other',
        '🦖 Yes, Exotic Pets',
        '🐾 Yes, Both',
        '🚫 No Pets',
      ],
    },
    {
      code: 'religion',
      interestCategory: 'Could you please specify your religion?',
      interests: [
        '✝️ Christianity',
        '🕉️ Hinduism',
        '🕌 Islam',
        '🌟 Prefer Not To Say',
        '🚫 Atheist',
        '🌏 Other',
      ],
    },
    {
      code: 'kids',
      interestCategory: 'Do you have or want kids?',
      interests: [
        '👶 I Have Kids',
        '👶 I Want Kids Someday',
        '🚫 I Don’t Want Kids',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'fitness',
      interestCategory: 'How important is fitness to you?',
      interests: [
        '💪 Fitness Enthusiast',
        '🏃‍♂️ Regularly Active',
        '🛋️ Lightly Active',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'diet',
      interestCategory: 'What describes your diet best?',
      interests: [
        '🥩 Non-Vegetarian',
        '🥗 Vegetarian',
        '🌱 Vegan',
        '🐟 Pescatarian',
        '🥚 Eggetarian',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'smoking',
      interestCategory: 'Do you smoke?',
      interests: [
        '🚬 Yes, Regularly',
        '💨 Occasionally',
        '🚫 No',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'drink',
      interestCategory: 'Do you drink alcohol?',
      interests: [
        '🍺 Yes, Regularly',
        '🍷 Occasionally',
        '🚫 No',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'travel_frequency',
      interestCategory: 'How often do you travel?',
      interests: [
        '✈️ Frequently',
        '🚗 Occasionally',
        '🏡 Rarely',
        '🚫 Never',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'political_views',
      interestCategory: 'How would you describe your political views?',
      interests: [
        '🗳️ Liberal',
        '🤝 Moderate',
        '🏛️ Conservative',
        '🚫 Apolitical',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'music_taste',
      interestCategory: 'What’s your favorite music genre?',
      interests: [
        '🎸 Rock',
        '🎤 Pop',
        '🎹 Classical',
        '🎵 Hip-Hop',
        '🎼 Jazz',
        '🎻 Country',
        '🎧 EDM',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'movie_genre',
      interestCategory: 'What’s your favorite movie genre?',
      interests: [
        '🎥 Action',
        '🤣 Comedy',
        '💘 Romance',
        '👻 Horror',
        '🧠 Thriller',
        '🎞️ Drama',
        '🛸 Sci-Fi',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'cuisine',
      interestCategory: 'What type of cuisine do you enjoy the most?',
      interests: [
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
    },
  ];

  const handleInterestSelection = (code: any, category: any, selected: any) => {
    setSelectedInterests((prev: any) => {
      const updated = prev.filter((item: any) => item.code !== code);
      return [...updated, {code, category, interest: selected}];
    });
  };

  const handleSubmit = async () => {
    if (selectedInterests.length < interestDemo.length) {
      toast.show('Please select one option from each category.', {
        type: "danger",
        placement: "bottom",
        duration: 2000,
        offset: 30,
        animationType: "slide-in",
      });
      return;
    }

    const payload = {
      userID: curUser?._id,
      specInterests: selectedInterests.map((item: any) => ({
        code: item.code,
        title: item.category,
        answer: item.interest,
      })),
    };

    try {
      const response = await callApi('/profile/update', payload, 'POST');
      if (response.statusCode === 200) {
        toast.show('Profile updated successfully.', {
          type: "success",
          placement: "bottom",
          duration: 2000,
          offset: 30,
          animationType: "slide-in",
        });
        if(futurePath)
          navigation.navigate(nextPath, {navPath: futurePath});
        else
          navigation.navigate(nextPath);
      } else {
        toast.show('Failed to update profile', {
          type: "danger",
          placement: "bottom",
          duration: 2000,
          offset: 30,
          animationType: "slide-in",
        });
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.show('An unexpected error occurred', {
        type: "danger",
        placement: "bottom",
        duration: 2000,
        offset: 30,
        animationType: "slide-in",
      });
    }
  };

  return (
    <View 
      style={{paddingTop: hp('3%'), paddingBottom: wp('2.5%')}}
      className="h-full flex-1 bg-white">
      {/* Header */}
      <View className="flex flex-row w-full items-start">
        <View className="w-[20%] pl-[2vw]">
          <Icon onPress={()=> navigation.goBack()} name={'chevron-left'} size={hp('5%')} color="black" />
        </View>
        <View className="w-[60%]">
          <Text
            style={{fontFamily: 'Satoshi', fontSize: rf(3.2)}}
            className="m-0 font-bold text-center text-black">
            Know You Better
          </Text>
          <Text 
            style={{fontFamily: 'Satoshi', fontSize: rf(1.8)}}
            className="text-center text-gray-500 mx-auto my-0 p-2">
            Please select one option in each category to proceed.
          </Text>
        </View>
        <View className="w-[20%]">
          <TouchableOpacity onPress={()=> {
            if(futurePath)
              navigation.navigate(nextPath, {navPath: futurePath})
            else
              navigation.navigate(nextPath)
            }}>
            <Text
              style={{fontFamily: 'Satoshi', fontSize: rf(2)}}
              className="mt-2 font-bold text-center text-gray-500">
              Skip
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Interest Sections */}
      <ScrollView>
        {interestDemo.map((interest, index) => (
          <InterestSection
            key={index}
            interestCategory={interest.interestCategory}
            interests={interest.interests}
            selectedInterest={
              selectedInterests.find((item: any) => item.code === interest.code)
                ?.interest || ''
            }
            onSelect={selected =>
              handleInterestSelection(
                interest.code,
                interest.interestCategory,
                selected,
              )
            }
          />
        ))}
      </ScrollView>

      {/* Submit Button */}
      <View className="w-[95%] mx-auto">
        <AuthButton btnLabel="Next" navTo="" onPress={handleSubmit} />
      </View>
    </View>
  );
}
