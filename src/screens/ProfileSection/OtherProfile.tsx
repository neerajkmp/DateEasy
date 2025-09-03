import React, {useEffect, useState} from 'react';
import {
  View,
  ScrollView,
  Image,
  ImageBackground,
  Text,
  Alert,
} from 'react-native';
import AyushImage from '../../../assets/AyushProfile.png';
import PhotoGallery from '../../components/ProfileSection/PhotoGallery';
import CoverImage from '../../components/ProfileSection/CoverImage';
import ProfileDescription from '../../components/ProfileSection/ProfileDescription';
import CircularProgressBar from '../../components/CirularProgressBar';
import ProfileIcon from '../../../assets/ProfileIcon.png';
import {TouchableOpacity} from 'react-native-gesture-handler';
import callApi from '../../util/api';
import {getCurUser} from '../../util/getUser';
import {useNavigation} from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CircularLoader from '../../components/CircularLoader';
import { BACKEND_URI } from '../../util/apiDetails';

export default function OtherProfile({route}: any) {
  const {profileId, isRequest} = route.params;
  const totalPhotos = 4;
  const [user, setUser] = useState<any>();
  const [photos, setPhotos] = useState([AyushImage, AyushImage]);
  const [selectedInterest, setSelectedInterest] = useState([]);
  const [curProfile, setCurProfile] = useState<any>(null);
  const [curUserProfile, setCurUserProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // console.log(curProfile==null ? "curProfile NULL " : "curProfile FILLED");
  // console.log(curUserProfile==null ? "curUserProfile NULL " : "curUserProfile FILLED");
  

  const navigation = useNavigation();

  useEffect(()=>{
    if(curUserProfile && curProfile)
      setIsLoading(false);
    if(!curUserProfile && curProfile)
      fetchUserProfileData();
  },[curUserProfile,curProfile]);

  const handleUpdateMatchStatus = async (status: 'accepted' | 'rejected') => {
    try {
      const payload = {
        profileId: curProfile._id,
        targetUserId: user?.profileID,
        newStatus: status,
      };

      const result = await callApi(
        '/swipe/update_match_status',
        payload,
        'PATCH',
      );

      if (result.statusCode === 200) {
        Alert.alert(
          'Success',
          `Request ${
            status === 'accepted' ? 'accepted' : 'rejected'
          } successfully!`,
        );
        navigation.goBack();
      } else {
        Alert.alert('Error', result.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('Error updating request status:', error);
      Alert.alert('Error', 'Failed to update request. Please try again.');
    }
  };

  useEffect(() => {
    const fetchCurUser = async () => {
      try {
        const user = await getCurUser();
        setUser(user);
      } catch (error) {
        console.error('Error fetching current user:', error);
      }
    };

    const fetchProfileData = async () => {
      try {
        console.log('fetch profile data try block start');
        const response = await callApi(
          `/profile/fetch/id`,
          {profileID: profileId},
          'POST',
        );

        if (response?.statusCode === 200) {
          setCurProfile(response?.data);
        } else {
          console.log('Error fetching profile:', response);
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };

    

    
    fetchCurUser();
    fetchProfileData();
    fetchUserProfileData();
  }, []);

  const fetchUserProfileData = async () => {
    try {
      console.log("fetcihng current profile");
      const response = await callApi(
        `/profile/fetch/id`,
        {profileID: user?.profileID},
        'POST',
      );
      if (response?.statusCode === 200) {
        setCurUserProfile(response?.data);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const createOrGetChat = async () => {
    try {
      const response = await fetch(
        `${BACKEND_URI}/api/chat/${curProfile?.userID}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'user-id': user._id, // Include logged-in user ID in headers
          },
        },
      );
      const result = await response.json();
      if (result.statusCode === 201 || result.statusCode === 200) {
        console.log('Chat created or retrieved successfully:', result.data);
        // Handle successful chat creation here (e.g., navigate to chat screen)
      } else {
        console.error('Failed to create or retrieve chat:', result.message);
      }
    } catch (error) {
      console.error('Error creating or retrieving chat:', error);
    }
  };

  const handleLike = async () => {
    const payload = {
      profileID: user?.profileID,
      targetUserId: profileId,
      action: 'like',
    };
    console.log(payload, 'like payload');
    console.log(user);

    try {
      const result = await callApi('/swipe/like_dislike', payload, 'POST');
      if (result.statusCode === 200) {
        console.log('Profile liked successfully:', result);
        navigation.navigate('HomeMatchPage');
      }
    } catch (error) {
      console.error('Error liking profile:', error);
    }
  };
  if(isLoading)
    return (
      <View className="flex-1">
        <CircularLoader />
      </View>
    );
  else
  return (
    <ScrollView className="bg-white" bounces={false} overScrollMode="never">
      {/* <View className="relative">
        <CoverImage coverImage={curProfile && curProfile?.userPhotos?.length > 0 ? curProfile?.userPhotos[0]?.url : "https://amorr.b-cdn.net/amorr/assets/BlurredPhoto.png"} />
        <ProfilePhoto  width={200} editable={false} ProfileImage={curProfile?.userPhotos?.length > 0 ? curProfile?.userPhotos[1]?.url : "https://amorr.b-cdn.net/amorr/assets/BlurredPhoto.png"} />
      </View> */}

      {isRequest && (
        <View>
          {/* Accept Button */}
          <TouchableOpacity
            onPress={() => handleUpdateMatchStatus('accepted')}
            style={{
              marginTop: hp('2%'),
              marginHorizontal: wp('5%'),
              marginBottom: wp('2%'),
            }}
            className="p-3 bg-violet-600 justify-center rounded-xl">
            <Text
              style={{fontSize: rf(2.2)}}
              className="text-white text-center">
              Accept Request
            </Text>
          </TouchableOpacity>

          {/* Reject Button */}
          <TouchableOpacity
            onPress={() => handleUpdateMatchStatus('rejected')}
            style={{
              marginHorizontal: wp('5%'),
              marginBottom: wp('5%'),
            }}
            className="p-3 border border-red-500 justify-center rounded-xl">
            <Text
              style={{fontSize: rf(2.2)}}
              className="text-red-500 text-center">
              Reject Request
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <View className="relative items-center">
        <LinearGradient
          style={{zIndex: 2, height: hp('12%'), marginBottom: -hp('12%')}}
          className="w-full"
          colors={['#00000099', '#00000000']}
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}></LinearGradient>
        <CoverImage coverImage={curProfile?.userPhotos[0]?.url} />

        <View
          style={{zIndex: 2}}
          className="absolute w-[100%] flex flex-row justify-between items-center p-3">
          <View className="flex flex-row items-center">
            <TouchableOpacity
              onPress={() => {
                navigation.goBack();
              }}>
              <Icon name="chevron-left" size={hp('4%')} color="#FFF" />
            </TouchableOpacity>
          </View>
          <View
            style={{gap: wp('6%')}}
            className="flex m-2 w-[25%] justify-end flex-row"></View>
        </View>

        <CircularProgressBar
          width={wp('50%')}
          progress={40}
          otherProfile={true}
          ProfileImage={curProfile?.userPhotos[1]?.url}
        />
      </View>

      <View className="m-2">
        <ProfileDescription
          user={curProfile}
          curUserProfile={curUserProfile}
          PartnerProfile={true}
        />
      </View>

      {curProfile?.userPhotos?.length > curProfile?.promptsAnswers?.length
        ? curProfile?.userPhotos?.map((photo: any, index: any) => (
            <PhotoGallery
              PersonalUserPhotos={curUserProfile?.userPhotos?.length || 0}
              PartnerProfile={true}
              key={index}
              index={index}
              ph={photo.url}
              pr={curProfile.promptsAnswers[index]}
              profileId={curProfile.profileID}
            />
          ))
        : curProfile?.promptsAnswers?.map((prompt: any, index: any) => (
            <PhotoGallery
              PersonalUserPhotos={curUserProfile?.userPhotos?.length}
              PartnerProfile={true}
              key={index}
              index={index}
              ph={curProfile?.userPhotos[index]?.url}
              pr={prompt}
              profileId={curProfile.profileID}
            />
          ))}

      {/* Share Profile Button */}
      <TouchableOpacity
        style={{
          marginTop: hp('2%'),
          marginHorizontal: wp('5%'),
          marginBottom: wp('5%'),
        }}
        className="p-3 border justify-center rounded-xl border-violet-600">
        <Text
          style={{fontSize: rf(1.8)}}
          className="text-violet-600 text-center">
          Recommend them to a friend!
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
