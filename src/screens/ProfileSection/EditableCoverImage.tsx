import React, {useState, useEffect} from 'react';
import {Image, View, TouchableOpacity, Alert} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import Svg, {Path, Defs, LinearGradient, Stop} from 'react-native-svg';
import AyushProfile from '../../../assets/AyushProfile.png'; // Default profile image
import {useNavigation} from '@react-navigation/native';
import axios from 'axios';
import ImageCropPicker from 'react-native-image-crop-picker';
import {useToast} from 'react-native-toast-notifications';
import {getCurUser} from '../../util/getUser';

export default function ({coverImage, finalData, setFinalData}: any) {
  const toast = useToast();
  const navigation = useNavigation();
  const [profilePic, setProfilePic] = useState(finalData?.profilePic);
  const [curUser, setCurUser] = useState<any>();
  const [userID, setUserID] = useState<any>();
  useEffect(() => {
    if (finalData?.profilePic) {
      setProfilePic(finalData?.profilePic);
    }
  }, [finalData]);

  useEffect(() => {
    const getUser = async () => {
      const user = await getCurUser();
      setCurUser(user);
      setUserID(user._id);
    };
    getUser();
  }, []);

  const [flag, setFlag] = useState(true);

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

      // Upload the image to the server after it's selected
      uploadImage(croppedImage);
    } catch (error) {
      console.log(error);
      toast.show('Failed to select or upload the image', {
        type: 'danger',
        placement: 'bottom',
        duration: 2000,
        offset: 30,
        animationType: 'slide-in',
      });
    }
  };
  const uploadImage = async (image: any) => {
    const formData = new FormData();
    formData.append('image', {
      uri: image.path,
      type: image.mime,
      name: image.filename,
    });
    formData.append('amorrID', `${curUser?.amorrID}`);

    try {
      const response = await axios.post(
        'https://backend.amorr.in/api/bunny/upload',
        // `${process.env.SERVER_URL}/api/bunny/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      if (response?.data?.fileUp) {
        const updatedImageUrl = response.data.fileUp;
        setFinalData(prev => {
          const updatedPhotos = [...prev.userPhotos];
          updatedPhotos[0] = {url: updatedImageUrl, label: 'userPhoto'};
          return {...prev, userPhotos: updatedPhotos};
        });
      }
    } catch (error) {
      console.error('Upload failed:', error);
      toast.show('Failed to upload image', {
        type: 'danger',
        placement: 'bottom',
        duration: 2000,
        offset: 30,
        animationType: 'slide-in',
      });
    }
  };

  return (
    <View className="h-80 w-[100vw]">
    
      <TouchableOpacity className="" onPressIn={handleImagePicker}>
        <Image
          className={`w-full object-center ${
            navigation.getState()?.routes[
              navigation.getState()?.routes.length - 1
            ]?.name === 'OtherProfile'
              ? 'rounded-none'
              : 'rounded-none'
          } h-full`}
          source={{uri: coverImage}}
        />
      </TouchableOpacity>
   
      <Svg
        height="100"
        width="100%"
        viewBox="0 0 1440 200"
        className="absolute bottom-0">
        <Defs>
          <LinearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="100%" stopColor="#f2f2f2" stopOpacity="1" />
            <Stop offset="100%" stopColor="#f2f2f2" stopOpacity="1" />
            <Stop offset="100%" stopColor="#f2f2f2" stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Path
          fill="url(#gradient)"
          d="M0,224 C480,10 720,600 960,224 C1200,300 1440,32 1440,10 L1440,320 L0,320 Z"
        />
      </Svg>
    </View>
  );
}
