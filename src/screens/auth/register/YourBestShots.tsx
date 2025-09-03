// DON'T REMOVE THIS COMMENTED CODE. IT IS THE CODE WHEN BUNNY WAS WORKING

// import React, {useEffect, useState} from 'react';
// import {View, Text, Image, TouchableOpacity, Alert} from 'react-native';
// import ImageCropPicker from 'react-native-image-crop-picker';
// import AuthButton from '../../../components/AuthButton';
// import {ScrollView} from 'react-native-gesture-handler';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import {getCurUser} from '../../../util/getUser';
// import axios from 'axios';
// import callApi from '../../../util/api';

// export default function YourBestShots({navigation}: any) {
//   const [selectedImages, setSelectedImages] = useState<any[]>([]);
//   const [curUser, setCurUser] = useState<any>();
//   const [userID, setUserID] = useState<any>();

//   useEffect(() => {
//     const getUser = async () => {
//       const user = await getCurUser();
//       setCurUser(user);
//       setUserID(user._id);
//     };
//     const getProfile = async () => {
//       const user = await getCurUser();
//       try {
//         const response = await callApi('/profile/fetch/id', {profileID: user?.profileID}, 'POST');
//         if (response?.statusCode === 200) {
//           setSelectedImages(response?.data?.userPhotos);
//         }
//       } catch (error) {
//         console.log(error);
//       }
//     }
//     getUser();
//     getProfile();
//   }, []);

//   // Function to handle image picking and cropping
//   const handleImagePicker = async (index: number) => {
//     try {
//       const croppedImage = await ImageCropPicker.openPicker({
//         mediaType: 'photo',
//         cropping: true,
//         cropperCircleOverlay: index === 1 ? true : false,
//         freeStyleCropEnabled: true,
//         width: 400,
//         height: 400,
//       });

//       // Upload the image to the server after it's selected
//       uploadImage(croppedImage);
//     } catch (error) {
//       console.log(error);
//       Alert.alert('Error', 'Failed to select or upload the image.');
//     }
//   };

//   // Function to upload selected image to backend
//   const uploadImage = async (image: any) => {
//     const formData = new FormData();
//     formData.append('image', {
//       uri: image.path,
//       type: image.mime,
//       name: image.filename,
//     });
//     formData.append('amorrID', `${curUser?.amorrID}`);

//     try {
//       const response = await axios.post(
//         'http://192.168.142.48:8005/api/bunny/upload',
//         formData,
//         {
//           headers: {
//             'Content-Type': 'multipart/form-data',
//           },
//         },
//       );
//       console.log('Upload Result:', response?.data?.fileUp);

//       // Update selectedImages with the URL from backend response
//       setSelectedImages([
//         ...selectedImages,
//         {url: response.data?.fileUp, label: 'userPhoto'},
//       ]);
//       console.log(selectedImages);
//     } catch (error) {
//       console.error('Upload failed:', error);
//       Alert.alert('Error', 'Failed to upload image.');
//     }
//   };

//   // Function to handle image deletion
//   const handleDelete = (index: number) => {
//     const updatedImages = selectedImages.filter((_, i) => i !== index);
//     setSelectedImages(updatedImages);
//   };

//   const handleSubmit = async () => {
//     if (selectedImages.length < 4) {
//       Alert.alert(
//         'Error',
//         'Please upload at least four images before submitting.',
//       );
//       return;
//     }

//     const profileData = {
//       userID: userID,
//       userPhotos: selectedImages,
//     };

//     try {
//       const response = await axios.post(
//         'http://192.168.142.48:8005/api/profile/update',
//         profileData,
//       );

//       if (response.data?.statusCode === 200) {
//         navigation.navigate('MultipleInterests');
//         Alert.alert('Success', 'Profile updated successfully!');
//       } else {
//         Alert.alert(
//           'Error',
//           response.data?.message || 'Failed to update profile.',
//         );
//       }
//     } catch (error) {
//       console.error('Error submitting profile:', error);
//       Alert.alert('Error', 'An unexpected error occurred. Please try again.');
//     }
//   };

//   const imgLabel = (index: number) => {
//     if (index === 0) {
//       return 'Cover Image';
//     } else if (index === 1) {
//       return 'Profile Photo';
//     } else {
//       return '';
//     }
//   };

//   return (
//     <ScrollView className="h-full flex-1 py-[50px]">
//       <View className="mt-[50px]">
//         <Text
//           style={{fontFamily: 'Satoshi'}}
//           className="text-[40px] font-bold text-center text-gray-800">
//           Show Us Your Best Shots!
//         </Text>
//         <Text className="text-center text-defaultText mx-auto p-2 w-[90%]">
//           Upload at least 1 picture to get started. You can upload a total of 6
//           pictures.
//         </Text>
//       </View>

//       <View className="w-[90%] mx-auto p-4">
//         <View className="flex flex-row flex-wrap justify-center">
//           {Array.from({length: 6}).map((_, index) => {
//             const image = selectedImages[index];
//             return (
//               <View key={index} className="w-[45%] h-[150px] m-1 relative">
//                 {image ? (
//                   <View className="relative">
//                     {imgLabel(index) && (
//                       <Text className="absolute px-2 top-2 left-2 rounded text-black bg-[#ffffff70] z-20">
//                         {imgLabel(index)}
//                       </Text>
//                     )}
//                     <Image
//                       source={{uri: image.url}} // Updated to use `uri`
//                       style={{width: '100%', height: '100%', borderRadius: 15}}
//                       resizeMode="cover"
//                     />
//                     <TouchableOpacity
//                       className="w-8 h-8 absolute top-1 right-1 bg-red-500 rounded-full flex items-center justify-center"
//                       onPress={() => handleDelete(index)}>
//                       {/* <Text className="text-white text-[25px]">×</Text> */}
//                       <Icon name="close" color={'#fff'} size={20} />

//                     </TouchableOpacity>
//                   </View>
//                 ) : (
//                   <View className="border-dashed relative border-[2px] border-gray-500">
//                     {imgLabel(index) && (
//                       <Text className="absolute text-black px-2 top-2 left-2 rounded bg-[#00000020] z-20">
//                         {imgLabel(index)}
//                       </Text>
//                     )}
//                     <TouchableOpacity
//                       className="w-full h-full bg-inputBg2 flex items-center justify-center relative"
//                       style={{borderRadius: 15, borderStyle: 'dashed'}}
//                       onPress={() => handleImagePicker(index)}>
//                       <Text className="text-center text-[30px] bg-white leading-tight w-11 rounded-full h-11 flex items-center justify-center text-gray-600">
//                         +
//                       </Text>
//                     </TouchableOpacity>
//                   </View>
//                 )}
//               </View>
//             );
//           })}
//         </View>
//       </View>

//       <View className="w-[90%] mx-auto p-4">
//         <AuthButton btnLabel="Next" navTo="" onPress={handleSubmit} />
//       </View>
//     </ScrollView>
//   );
// }

// DON'T REMOVE THIS COMMENTED CODE. IT IS THE CODE WHEN BUNNY WAS WORKING

import React, {useEffect, useState} from 'react';
import {View, Text, Image, TouchableOpacity, Alert} from 'react-native';
import ImageCropPicker from 'react-native-image-crop-picker';
import AuthButton from '../../../components/AuthButton';
import {ScrollView} from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {getCurUser} from '../../../util/getUser';
import axios from 'axios';
import callApi from '../../../util/api';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import Icon1 from 'react-native-vector-icons/MaterialIcons';
import AddImageComp from '../../../AssetsComponents/General/AddImageComp';
import {useToast} from 'react-native-toast-notifications';
import {useRoute} from '@react-navigation/native';
import { BACKEND_URI } from '../../../util/apiDetails';

export default function YourBestShots({navigation}: any) {
  const route = useRoute(); // Access the route object
  const [selectedImages, setSelectedImages] = useState<any[]>([]);
  const [originalImages, setOriginalImages] = useState<any[]>([]); // To store the original images
  const [curUser, setCurUser] = useState<any>();
  const [userID, setUserID] = useState<any>();
  const toast = useToast();
  let navPath = route.params?.navPath || null;
  const nextPath = navPath
    ? navPath.length > 0
      ? navPath[0]
      : 'MainStack'
    : 'MultipleInterests';
  const futurePath = navPath ? navPath?.slice(1) : null;

  useEffect(() => {
    const getUser = async () => {
      const user = await getCurUser();
      setCurUser(user);
      setUserID(user._id);
    };
    const getProfile = async () => {
      const user = await getCurUser();
      try {
        const response = await callApi(
          '/profile/fetch/id',
          {profileID: user?.profileID},
          'POST',
        );
        if (response?.statusCode === 200) {
          setSelectedImages(response?.data?.userPhotos);
          setOriginalImages(response?.data?.userPhotos); // Save the original images
        }
      } catch (error) {
        console.log(error);
      }
    };
    getUser();
    getProfile();
  }, []);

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
    console.log('form Data', formData);

    try {
      const response = await axios.post(
        `${BACKEND_URI}/api/bunny/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      console.log(
        'Upload Result:',
        response?.data?.fileUp,
        response?.data?.message,
      );

      setSelectedImages([
        ...selectedImages,
        {url: response.data?.fileUp, label: 'userPhoto'},
      ]);
      console.log(selectedImages);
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
    const updatedImages = selectedImages.filter((_, i) => i !== index);
    setSelectedImages(updatedImages);
  };

  const handleSubmit = async () => {
    console.log(selectedImages);
    if (selectedImages.length < 4) {
      toast.show('Please upload at least four images before submitting', {
        type: 'danger',
        placement: 'bottom',
        duration: 2000,
        offset: 30,
        animationType: 'slide-in',
      });
      return;
    }
    console.log(selectedImages);
    const imagesChanged =
      JSON.stringify(selectedImages) !== JSON.stringify(originalImages);
    console.log(selectedImages);
    if (!imagesChanged) {
      if (futurePath) navigation.navigate(nextPath, {navPath: futurePath});
      else navigation.navigate(nextPath);
      return;
    }
    console.log(selectedImages);

    // Proceed with the API call if images are changed
    const profileData = {
      userID: userID,
      userPhotos: selectedImages,
    };

    try {
      const response = await axios.post(
        `${BACKEND_URI}/api/profile/update`,
        profileData,
      );

      if (response.data?.statusCode === 200) {
        if (futurePath) navigation.navigate(nextPath, {navPath: futurePath});
        else navigation.navigate(nextPath);
        toast.show('Profile updated successfully', {
          type: 'success',
          placement: 'bottom',
          duration: 2000,
          offset: 30,
          animationType: 'slide-in',
        });
      } else {
        toast.show('Failed to update profile', {
          type: 'danger',
          placement: 'bottom',
          duration: 2000,
          offset: 30,
          animationType: 'slide-in',
        });
      }
    } catch (error) {
      console.error('Error submitting profile:', error);
      toast.show('An unexpected error occurred. Please try again.', {
        type: 'danger',
        placement: 'bottom',
        duration: 2000,
        offset: 30,
        animationType: 'slide-in',
      });
    }
  };

  const imgLabel = (index: number) => {
    if (index === 0) {
      return 'Cover Image';
    } else if (index === 1) {
      return 'Profile Photo';
    } else {
      return '';
    }
  };

  return (
    <View
      style={{paddingTop: hp('3%'), paddingBottom: wp('2.5%')}}
      className="h-full flex-1 bg-white">
      <View style={{height: hp('12%')}} className="flex-row">
        <View className="w-[10%] pl-[2vw]">
          <Icon
            onPress={() => navigation.navigate('ChatsPage')}
            name={'chevron-left'}
            size={hp('5%')}
            color="black"
          />
        </View>
        <View className="w-[80%]">
          <Text
            style={{fontFamily: 'Satoshi', fontSize: rf(3.2)}}
            className="text-[40px] font-bold text-center text-gray-800">
            Show Us Your Best Shots!
          </Text>
          <Text
            style={{fontFamily: 'Satoshi', fontSize: rf(1.8)}}
            className="text-center text-defaultText mx-auto p-2 w-[90%]">
            Upload at least 1 picture to get started. You can upload a total of
            6 pictures.
          </Text>
        </View>
        <View className="w-[10%] pr-[2vw]">
          <Icon
            onPress={() => {
              if (futurePath)
                navigation.navigate(nextPath, {navPath: futurePath});
              else navigation.navigate(nextPath);
            }}
            name={'chevron-right'}
            size={hp('5%')}
            color="black"
          />
        </View>
      </View>

      <ScrollView
        style={{height: hp('80%'), gap: 2}}
        className="w-[100%] mx-auto p-2">
        <View className="flex flex-row flex-wrap justify-center">
          {Array.from({length: 6}).map((_, index) => {
            const image = selectedImages[index];
            return (
              <View key={index} className="w-[46%] m-1 relative">
                {image ? (
                  <View className="relative">
                    {imgLabel(index) && (
                      <Text className="absolute px-2 top-2 left-2 rounded text-black bg-[#ffffff70] z-20">
                        {imgLabel(index)}
                      </Text>
                    )}
                    <Image
                      source={{uri: image.url}}
                      style={{width: '100%', height: '100%', borderRadius: 15}}
                      resizeMode="cover"
                    />
                    <TouchableOpacity
                      className="w-8 h-8 absolute top-1 right-1 bg-red-500 rounded-full flex items-center justify-center"
                      onPress={() => handleDelete(index)}>
                      <Icon1 name="close" color={'#fff'} size={20} />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <TouchableOpacity onPress={() => handleImagePicker(index)}>
                    {imgLabel(index) && (
                      <Text className="absolute text-black px-2 top-4 left-3 rounded bg-[#00000020] z-20">
                        {imgLabel(index)}
                      </Text>
                    )}
                    <AddImageComp height={wp('43%')} width={wp('43%')} />
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
      <Text className="text-black">om {selectedImages.length}</Text>

      <View className="w-[90%] mx-auto">
        <AuthButton btnLabel="Next" navTo="" onPress={handleSubmit} />
      </View>
    </View>
  );
}
