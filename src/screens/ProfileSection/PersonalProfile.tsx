import React, {useEffect, useState} from 'react';
import {View, Text, ScrollView, Image, TouchableOpacity} from 'react-native';
import AyushImage from '../../../assets/Ayushprofile?.png';
import PhotoGallery from '../../components/ProfileSection/PhotoGallery';
import CoverImage from '../../components/ProfileSection/CoverImage';
import ProfileDescription from '../../components/ProfileSection/ProfileDescription';
import CircularProgressBar from '../../components/CirularProgressBar';
import ProfileIcon from '../../../assets/ProfileIcon.png';
import amorrCoin from '../../../assets/amorrCoin.png';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import callApi from '../../util/api';
import {getCurUser} from '../../util/getUser';
import CoinComp from '../../AssetsComponents/General/CoinComp.tsx';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import AddImageComp from '../../AssetsComponents/General/AddImageComp.tsx';
import AddImageBigComp from '../../AssetsComponents/General/AddImageBigComp.tsx';
import ImageCropPicker from 'react-native-image-crop-picker';
import {useToast} from 'react-native-toast-notifications';
import Carausal from '../Carausal.tsx';

export default function PersonalProfile() {
  const toast = useToast();
  const [curUser, setCurUser] = useState<any>(null);
  const [profileProgress, setProfileProgress] = useState(0);
  const [profile, setProfile] = useState<any>(null);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchProfileData = async () => {
      console.log('Fetching profile data...');
      try {
        const user = await getCurUser();
        console.log('user', user);
        setCurUser(user);
        console.log(user?.profileID);
        if (user?.profileID) {
          const response = await callApi(
            '/profile/fetch/id',
            {profileID: user.profileID},
            'POST',
          );
          if (response?.statusCode === 200) {
            setProfile(response?.data);
            calculateProgress();
            console.log(response?.data?.userPhotos);
            console.log(profile?.promptsAnswers, 'profile');
          } else {
            console.error('Failed to fetch profile:', response?.message);
          }
        }
      } catch (error) {
        console.error('Error fetching profile data:', error);
      }
    };
    if (profile == null) fetchProfileData();
  }, []);
  useEffect(() => {
    if (profile && profile?.username) calculateProgress();
  }, [profile]);
  const calculateProgress = () => {
    const unitProgress = 100 / 20; // because there are 23 different aspect to be checked
    var prog = 0;
    var remains = [];
    if (profile?.username && profile?.username != '')
      prog = prog + unitProgress;
    else remains.push('username');

    if (profile?.bio && profile?.bio != '') prog = prog + unitProgress;
    else remains.push('bio');

    if (profile?.gender && profile?.gender != '') prog = prog + unitProgress;
    else remains.push('gender');

    if (profile?.lookingFor && profile?.lookingFor != '')
      prog = prog + unitProgress;
    else remains.push('lookingFor');

    if (profile?.interests && profile?.interests.length > 0)
      prog = prog + unitProgress;
    else remains.push('interests');

    if (profile?.city && profile?.city != '') prog = prog + unitProgress;
    else remains.push('city');

    if (profile?.dob) prog = prog + unitProgress;
    else remains.push('dob');

    if (profile?.org && profile?.org != '') prog = prog + unitProgress;
    else remains.push('org');

    if (profile?.profession && profile?.profession != '')
      prog = prog + unitProgress;
    else remains.push('profession');

    if (profile?.height && profile?.height != '') prog = prog + unitProgress;
    else remains.push('height');

    if (
      profile?.relationshipPreference &&
      profile?.relationshipPreference != ''
    )
      prog = prog + unitProgress;
    else remains.push('relationshipPreference');

    if (profile?.specInterests && profile?.specInterests.length > 0)
      prog = prog + unitProgress;
    else remains.push('specInterests');

    if (profile?.preferredProfiles && profile?.preferredProfiles.length > 0)
      prog = prog + unitProgress;
    else remains.push('preferredProfiles');

    if (profile?.userPhotos && profile?.userPhotos.length > 0)
      if (profile?.userPhotos.length == 1) prog = prog + unitProgress;
      else if (profile?.userPhotos.length == 2) prog = prog + 2 * unitProgress;
      else if (profile?.userPhotos.length == 3) prog = prog + 3 * unitProgress;
      else if (profile?.userPhotos.length == 4) prog = prog + 4 * unitProgress;
      else if (profile?.userPhotos.length == 5) prog = prog + 5 * unitProgress;
      else if (profile?.userPhotos.length == 6) prog = prog + 6 * unitProgress;
      else {
      }
    else remains.push('userPhotos');

    if (profile?.promptsAnswers && profile?.promptsAnswers.length > 0)
      prog = prog + unitProgress;
    else remains.push('promptsAnswers');

    setProfileProgress(Math.round(prog));

    console.log(
      'Data un-filled in your profile : ',
      6 - profile?.userPhotos.length,
      ' ',
      remains.join(),
    );
  };
  const handleImagePicker = async (index: number) => {
    try {
      const croppedImage = await ImageCropPicker.openPicker({
        mediaType: 'photo',
        cropping: true,
        cropperCircleOverlay: index === 1 ? true : false,
        freeStyleCropEnabled: true,
        width: 400,
        height: 400,
      });
    } catch (error) {
      console.log(error);
      toast.show('Failed to select or upload the image.', {
        type: 'danger',
        placement: 'bottom',
        duration: 2000,
        offset: 30,
        animationType: 'slide-in',
      });
    }
  };
  const giveToast = () => {
    toast.show('This button is not finalized yet!', {
      type: 'warning',
      placement: 'bottom',
      duration: 2000,
      offset: 30,
      animationType: 'slide-in',
    });
  };

  if (!curUser || !profile) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text className="text-gray-500">Loading...</Text>
      </View>
    );
  }
  return (
    <ScrollView className="bg-[#FFFFFF]" bounces={false} overScrollMode="never">
      {/* Cover Section */}
      <View className="relative items-center">
        <LinearGradient
          style={{zIndex: 2, height: hp('12%'), marginBottom: -hp('12%')}}
          className="w-full"
          colors={['#00000099', '#00000000']}
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}></LinearGradient>
        <CoverImage coverImage={profile?.userPhotos[0]?.url} />
        <View
          style={{zIndex: 2}}
          className="absolute w-[100%] flex flex-row justify-between items-center p-3">
          <View className="flex flex-row items-center">
            <CoinComp height={hp('3.5%')} width={hp('3.5%')} />
            <Text style={{fontSize: rf(2)}} className="ml-2 text-white">
              {curUser?.points || 0}
            </Text>
          </View>
          <View
            style={{gap: wp('6%')}}
            className="flex m-2 w-[25%] justify-center flex-row">
            <TouchableOpacity
              onPress={() => navigation.navigate('EditProfile')}>
              <Icon name="edit" size={hp('3.5%')} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
              <Icon name="settings" size={hp('3.5%')} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>
        <CircularProgressBar
          width={wp('50%')}
          progress={profileProgress}
          ProfileImage={profile?.userPhotos[1]?.url}
        />
      </View>

      {/* Profile Description */}
      <View style={{marginTop: -hp('4%')}} className="translate-y-12 p-3">
        <ProfileDescription PartnerProfile={false} user={profile} />
      </View>

      {/* Photo Gallery */}
      {profile?.userPhotos?.length > profile?.promptsAnswers?.length
        ? profile?.userPhotos?.map((photo: any, index: any) => (
            <PhotoGallery
              PersonalUserPhotos={profile?.userPhotos.length}
              PartnerProfile={false}
              key={index}
              ph={photo.url}
              pr={profile?.promptsAnswers[index]}
              profileId={profile?.profileID}
            />
          ))
        : profile?.promptsAnswers?.map((prompt: any, index: any) => (
            <PhotoGallery
              PersonalUserPhotos={profile?.userPhotos.length}
              PartnerProfile={false}
              key={index}
              ph={profile?.userPhotos[index]?.url}
              pr={prompt}
              profileId={profile?.profileID}
            />
          ))}
      {profile?.userPhotos?.length < 4 && (
        <TouchableOpacity
          onPress={() => navigation.navigate('EditProfile')}
          style={{
            marginTop: hp('5%'),
            marginHorizontal: 'auto',
          }}>
          <AddImageBigComp height={wp('90%')} width={wp('90%')} />
        </TouchableOpacity>
      )}

      {/* Share Profile Button */}
      <TouchableOpacity
        onPress={giveToast}
        style={{
          marginTop: hp('7%'),
          marginHorizontal: wp('5%'),
          marginBottom: wp('5%'),
        }}
        className="p-3 border justify-center rounded-xl border-violet-600">
        <Text
          style={{fontSize: rf(1.8)}}
          className="text-violet-600 text-center">
          Share your Profile
        </Text>
      </TouchableOpacity>

      <View className="flex flex-row items-center">
        <Text
          style={{fontSize: rf(1.5)}}
          className="text-gray-500 mx-auto mb-4">
          Joined on {profile?.joiningDate || '23rd September, 2024'}
        </Text>
      </View>
      <Carausal />
    </ScrollView>
  );
}
