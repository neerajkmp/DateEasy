import React, {useEffect, useState} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import Like from '../../../assets/Like.png';
import callApi from '../../util/api';
import BlurredImagePlaceholder from './BlurredImagePlaceholder';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import AyushProfile from '../../../assets/AyushProfile.png'; // Default profile image

export default function PhotoGallery({
  PersonalUserPhotos,
  ph,
  pr,
  profileId,
  curUser,
  index,
  PartnerProfile,
}: any) {
  const likeProfile = async () => {
    const payload = {
      profileId: curUser?._j?.profileID,
      targetUserId: profileId,
      action: 'like',
    };
    console.log("payload",payload);

    try {
      const result = await callApi('/swipe/like_dislike', payload, 'POST');
      if (result.statusCode === 200) {
        console.log('Profile liked successfully:', result);
      }
    } catch (error) {
      console.error('Error liking profile:', error);
    }
  };

  return (
    <View className="my-1 mx-3 p-2">
      <View className="relative">
        {ph ? (
          <View className="w-[100%] h-[100vw] mb-5 rounded-lg overflow-hidden">
            {index < PersonalUserPhotos || PartnerProfile == false ? (
              <Image
                className="w-full h-full"
                source={{uri: ph}}
                resizeMode="cover"
              />
            ) : (
              <BlurredImagePlaceholder uri={ph}   />
            )}
          </View>
        ) : null}
        {PartnerProfile && (
          <TouchableOpacity onPress={likeProfile}>
            <Image
              className=" w-90 h-90 mb-4  rounded-full absolute bottom-2 left-2"
              source={Like}
            />
          </TouchableOpacity>
        )}
      </View>
      <View className="">
        {pr && (
          <View
            className={`bg-[#f3f3f3] border border-[#cacaca] p-4  rounded-lg`}>
            <Text style={{fontSize: rf(1.6)}} className="text-gray-500">
              {pr.prompt}
            </Text>
            <Text style={{fontSize: rf(1.8)}} className={`text-gray-900`}>
              {pr.ans}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

// import React from 'react';
// import { View, Text, Image } from 'react-native';
// import { ScrollView } from 'react-native-gesture-handler';
// import Like from '../../../assets/Like.png';
// import callApi from '../../util/api';
// import BlurredImagePlaceholder from './BlurredImagePlaceholder';

// export default function PhotoGallery({
//   keyy,
//   PersonalUserPhotos,
//   ph,
//   pr,
//   profileId,
//   curUser,
//   PartnerProfile,
// }: any) {
//   const likeProfile = async () => {
//     const payload = {
//       profileId: curUser?._j?.profileID,
//       targetUserId: profileId,
//       action: "like"
//     };

//     try {
//       const result = await callApi('/swipe/like_dislike', payload, 'POST');
//       if (result.statusCode === 200) {
//         console.log('Profile liked successfully:', result);
//       }
//     } catch (error) {
//       console.error('Error liking profile:', error);
//     }
//   };
//   console.log(ph)

//   return (
//     <View className="my-1 mx-3 p-2" key={keyy}>
//       <View className="relative">
//         {ph && (
//           <Image
//             className="w-[100%] h-[100vw] mb-5 rounded-lg"
//             source={{uri: ph}}
//             style={{}}
//             resizeMode="cover" // Cover the area
//           />
//         )}
//         {ph && PersonalUserPhotos < 3 && keyy > 1 && (
//           <BlurredImagePlaceholder uri={ph} />
//         )}

//         {ph !== null && PersonalUserPhotos >= 3 && PartnerProfile && (
//           <Image
//             className="w-90 h-90 mb-4  rounded-full absolute bottom-2 left-2"
//             source={Like}
//           />
//         )}
//       </View>
//       <View className="">
//         {pr && (
//           <View className={`bg-[#f3f3f3] border border-[#cacaca] p-4  rounded-lg`}>
//             <Text className="text-lg font-semibold text-gray-800">
//               {pr.prompt}
//             </Text>
//             <Text className={`text-base text-gray-600`}>{pr.ans}</Text>
//           </View>
//         )}
//       </View>
//     </View>
//   );
// }
