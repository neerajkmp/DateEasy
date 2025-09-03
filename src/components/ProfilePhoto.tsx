import React, {useEffect, useState} from 'react';
import {View, Image, TouchableOpacity, Alert} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import ImageCropPicker from 'react-native-image-crop-picker';

import axios from 'axios';
import {getCurUser} from '../util/getUser';
import {useToast} from 'react-native-toast-notifications';
import GradientBackground from './GradientBackground';

export default function ProfilePhoto({
  width,
  finalData,
  setFinalData,
  editable,
  ProfileImage,
}: any) {
  const toast = useToast();
  const [profilePic, setProfilePic] = useState(finalData?.profilePic);
  const [curUser, setCurUser] = useState<any>();
  const [userID, setUserID] = useState<any>();
  useEffect(() => {
    if (finalData?.profilePic) {
      setProfilePic(finalData?.profilePic);
    }
  }, [finalData]);
  //console.log("profile",finalData?.userPhotos[1]?.url);

  useEffect(() => {
    const getUser = async () => {
      const user = await getCurUser();
      setCurUser(user);
      setUserID(user._id);
    };
    getUser();
    console.log(ProfileImage, 'USERPHOTOS');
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
      console.log('formData', formData);
      const response = await axios.post(
        'https://backend.amorr.in/api/bunny/upload',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      console.log('upload Result', response?.data?.fileUp);
      if (response?.data?.fileUp) {
        const updatedImageUrl = response.data.fileUp;
        setFinalData(prev => {
          const updatedPhotos = [...prev.userPhotos];
          updatedPhotos[1] = {url: updatedImageUrl, label: 'userPhoto'};
          return {...prev, userPhotos: updatedPhotos};
        });
      }
      // setFinalData(prev => [...prev, {profilePic: profilePic}]);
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
    <View
      style={{
        position: 'absolute',
        width: width,
        height: width,
        zIndex: 5,
      }}
      className="bottom-[-70] left-[25%] transform -translate-x-[50%]">
      {/* {editable && (
        <TouchableOpacity
          onPressIn={handleImagePicker}
          style={{
            position: 'absolute',
            top: 10,
            left: '40%',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Image
            source={{uri: ProfileImage}}
            style={{
              width: width - 20,
              height: width - 20,
              borderRadius: (width - 20) / 2,
              borderWidth: 4,
              borderColor: 'white',
              position: 'relative',
              top: 10,
              left: 10,
            }}
          />
        </TouchableOpacity>
      )} */}

      {/* Conditional opacity based on flag */}
      <TouchableOpacity
        onPressIn={flag ? handleImagePicker : null}
        activeOpacity={flag ? 0.7 : 1} // Active opacity if clickable
        // style={{ opacity: flag ? 0.5 : 1 }} // Reduced opacity when flag is true
      >
        <GradientBackground
          style={{width: width - 10, height: width - 10}}
          className="bg-gradient-purple rounded-full justify-center items-center">
          <Image
            source={{uri: finalData?.userPhotos[1]?.url}}
            // source={AyushProfile}
            style={{
              width: width - 20,
              height: width - 20,
              borderRadius: (width - 20) / 2,
              // borderWidth: 4,
              // borderColor: 'white',
              position: 'relative',
              top: 0,
              left: 0,
            }}
          />
        </GradientBackground>
      </TouchableOpacity>
    </View>
  );
}
