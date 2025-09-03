import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import ImageCropPicker from 'react-native-image-crop-picker';
import React, {useEffect, useState} from 'react';
import {launchImageLibrary} from 'react-native-image-picker';
import {getCurUser} from '../../util/getUser';
import axios from 'axios';
import callApi from '../../util/api';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AyushProfile from '../../../assets/AyushProfile.png'; // Default profile image
import SlidingTabsExample from './SlidingTabsExample';
import LinearGradient from 'react-native-linear-gradient';
import AddImageComp from '../../AssetsComponents/General/AddImageComp';
import {useToast} from 'react-native-toast-notifications';
import { BACKEND_URI } from '../../util/apiDetails';
export default function PhotoPicker({
  navigation,
  finalData,
  setFinalData,
  childData,
  UploadedImages,
  setUploadedImages,
}) {
  const toast = useToast();
  const {userPhotos} = finalData;
  console.log(userPhotos);
  const [curUser, setCurUser] = useState<any[]>();
  const [userID, setUserID] = useState<any[]>();
  useEffect(() => {
    const getUser = async () => {
      const user = await getCurUser();
      setCurUser(user);
      setUserID(user._id);
    };
    getUser();
  }, []);

  const handleImagePicker = async (index: number) => {
    try {
      const croppedImage = await ImageCropPicker.openPicker({
        mediaType: 'photo',
        cropping: true,
        croppingCircleOverlay: index === 1 ? true : false,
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
    console.log(image.path);
    formData.append('image', {
      uri: image.path,
      type: image.mime,
      name: image.filename,
    });
    formData.append('amorrID', `${curUser?.amorrID}`);

    try {
      console.log('formData', formData);
      const response = await axios.post(
        `${BACKEND_URI}/api/bunny/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      console.log('Upload Result:', response?.data?.fileUp);

      if (response?.data?.fileUp) {
        const updatedImageUrl = response.data.fileUp;
        setFinalData(prev => {
          const updatedPhotos = [...prev.userPhotos];
          updatedPhotos[userPhotos.length] = {
            url: updatedImageUrl,
            label: 'userPhoto',
          };
          return {...prev, userPhotos: updatedPhotos};
        });
      } else {
        console.error('Invalid file URL from response:', response);
        toast.show('Image upload failed. Please try again', {
          type: 'danger',
          placement: 'bottom',
          duration: 2000,
          offset: 30,
          animationType: 'slide-in',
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

  const handleDelete = (index: number) => {
    setFinalData(prev => {
      if (!prev.userPhotos) return prev;

      const updatedPhotos = prev.userPhotos.filter((_, i) => i !== index);

      return {...prev, userPhotos: updatedPhotos};
    });
  };

  const [currentBox, setCurrentBox] = useState(1);
  const screenWidth = Dimensions.get('window').width; // Get screen width for scroll detection

  const handleScroll = event => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const boxIndex = Math.round(offsetX / screenWidth) + 1; // Calculate visible box index
    setCurrentBox(boxIndex);
  };

  return (
    <>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        className="w-[100%] flex flex-row pb-2 ">
        {Array.from({length: 2}).map((_, index) => {
          const indOverhead = index == 0 ? 0 : 4;
          return (
            <View className="w-[90vw]">
              <View className="flex flex-row flex-wrap justify-center">
                {Array.from({length: indOverhead == 0 ? 4 : 2}).map(
                  (_, index) => {
                    index += indOverhead;
                    const image = userPhotos[index];
                    return (
                      <View
                        key={index}
                        className="w-[40vw] h-[40vw] m-1 relative">
                        {image ? (
                          <View
                            className="relative bg-black"
                            style={{borderRadius: 15}}>
                            {/* {imgLabel(index) && (
                          <Text className="absolute px-2 top-2 left-2 rounded text-black bg-[#00000020] z-20">
                            {imgLabel(index)}
                          </Text>
                        )} */}
                            <Image
                              source={{uri: image.url}} // Updated to use `uri`
                              // source={AyushProfile} // Updated to use `uri`
                              style={{
                                width: '100%',
                                height: '100%',
                                borderRadius: 15,
                              }}
                              className="opacity-[0.6]"
                              resizeMode="cover"
                            />
                            <TouchableOpacity
                              className="w-8 h-8 absolute top-1 right-1 bg-white rounded-full flex items-center justify-center"
                              onPress={() => handleDelete(index)}>
                              <Icon name="delete" size={20} color="#000" />
                            </TouchableOpacity>
                          </View>
                        ) : (
                          <TouchableOpacity
                            delayPressIn={100} // Delay before the press is recognized (in milliseconds)
                            delayPressOut={100} // Delay before the touch is released
                            onPressIn={handleImagePicker}>
                            {/* {imgLabel(index) && (
                          <Text className="absolute text-black px-2 top-2 left-2 rounded bg-[#00000020] z-20">
                            {imgLabel(index)}
                          </Text>
                        )} */}
                            <AddImageComp height={'100%'} width={'100%'} />
                          </TouchableOpacity>
                        )}
                      </View>
                    );
                  },
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>

      <View className="flex-row justify-center mb-3">
        {currentBox == 1 ? (
          <GradientCircle size={10} />
        ) : (
          <EmptyCircle size={10} />
        )}
        <View className="w-[5px]"></View>
        {currentBox == 2 ? (
          <GradientCircle size={10} />
        ) : (
          <EmptyCircle size={10} />
        )}
      </View>
    </>
  );
}

const GradientCircle = ({size}) => {
  return (
    <LinearGradient
      colors={['#994ECC', '#5108C4']}
      start={{x: 0, y: 0}} // Start from the left
      end={{x: 1, y: 0}} // End at the right
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        justifyContent: 'center',
        alignItems: 'center',
      }}></LinearGradient>
  );
};
const EmptyCircle = ({size}) => {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2, // Ensures it's a circle
        borderColor: '#994ECC', // Sets the border color
        borderWidth: 2, // Numeric value for border width
        marginHorizontal: '5px',
      }}></View>
  );
};
