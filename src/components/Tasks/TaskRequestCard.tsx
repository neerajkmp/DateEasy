// import React from 'react';
// import {View, Text, Image, TouchableOpacity} from 'react-native';
// import TaskRequestProfile from '../../../assets/TaskRequestProfile.png';

// const TaskRequestCard = () => {
//   return (
//     <View className="flex-1 bg-gray-100 justify-center items-center px-5">
//       {/* Top Section */}
//       <View className="relative items-center mb-6">
//         {/* Circle Background */}
//         <View className="w-28 h-28 bg-blue-100 rounded-full justify-center items-center">
//           <Image
//             source={TaskRequestProfile} // Replace with actual whale image path
//             className="w-20 h-20"
//             resizeMode="contain"
//           />
//         </View>
//         {/* Profile Image */}
//         <View className="absolute bottom-0 right-2 border-2 border-white rounded-full">
//           <Image
//             source={TaskRequestProfile} // Replace with actual profile image
//             className="w-10 h-10 rounded-full"
//           />
//         </View>
//       </View>

//       {/* Text Content */}
//       <Text className="text-gray-500 text-base mb-1">
//         You Have Been Invited For
//       </Text>
//       <Text className="text-purple-600 text-3xl font-bold mb-2">DEEP DIVE</Text>
//       <Text className="text-center text-gray-600 text-sm leading-5 mb-5">
//         Dive Into Meaningful Conversations With Your Match! Answer Exciting
//         Questions, Discover Compatibility, And Connect On A Whole New Level. ✨
//       </Text>

//       {/* Buttons */}
//       <View className="w-full items-center">
//         {/* Primary Button */}
//         <TouchableOpacity className="w-4/5 bg-purple-600 rounded-lg py-3 mb-3">
//           <Text className="text-white text-center text-lg font-semibold">
//             Let’s Dive In
//           </Text>
//         </TouchableOpacity>

//         {/* Secondary Button */}
//         <TouchableOpacity className="w-4/5 bg-yellow-300 rounded-lg py-3">
//           <Text className="text-gray-700 text-center text-base font-medium">
//             Maybe Later
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {/* Timer Info */}
//       <Text className="text-gray-500 text-xs mt-4">
//         ⏺ Timer Starts As Soon As You Accept.
//       </Text>
//     </View>
//   );
// };

// export default TaskRequestCard;
import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import {useNavigation} from '@react-navigation/native';

// Import assets
import BackGroundImage from '../../../assets/TaskBackGroundImage.png'; // Background Image
import TaskRequestProfile from '../../../assets/TaskRequestProfile.png'; // Profile Image

const {width} = Dimensions.get('window');

const TaskRequestCard = () => {
  const [isVisible, setIsVisible] = useState(true); // Modal visibility control
  const navigation = useNavigation();
  return (
    <View className="flex-1 bg-white">
      {/* Bottom Sheet Modal */}
      <Modal
        isVisible={isVisible}
        onBackdropPress={() => setIsVisible(false)}
        style={{margin: 10, justifyContent: 'flex-end'}}>
        <ImageBackground
          source={BackGroundImage}
          resizeMode="cover"
          className="w-full rounded-2xl overflow-hidden">
          <View className="p-5 items-center">
            {/* Top Section: Icon and Profile */}
            <View className="relative  items-center mb-2">
              {/* Circle Background */}
              <View className="w-28 h-28 rounded-full">
                <Image
                  source={TaskRequestProfile}
                  className="w-28 h-28"
                  resizeMode="contain"
                />
              </View>

              {/* Profile Image */}
              <View
                className="absolute -bottom-2 translate-x-40 border-2 border-white rounded-full"
                style={{right: width / 2 - 35}}>
                <Image
                  source={TaskRequestProfile}
                  className="w-12 h-12 rounded-full"
                />
              </View>
            </View>

            {/* Text Content */}
            <Text className="text-gray-500 text-sm mt-2">
              You Have Been Invited For
            </Text>
            <Text className="text-purple-600 text-3xl font-bold mt-1">
              DEEP DIVE
            </Text>
            <Text className="text-center text-gray-600 text-sm leading-5 mt-2 mb-3">
              Dive Into Meaningful Conversations With Your Match! Answer
              Exciting Questions, Discover Compatibility, And Connect On A Whole
              New Level. ✨
            </Text>

            {/* Buttons */}
            <TouchableOpacity
              onPress={() => navigation.navigate('TaskOnboarding')}
              className="w-full bg-purple-600 rounded-lg py-3 mb-2">
              <Text className="text-white text-center text-lg font-semibold">
                Let’s Dive In
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="w-full bg-yellow-300 rounded-lg py-3">
              <Text className="text-gray-700 text-center text-base font-medium">
                Maybe Later
              </Text>
            </TouchableOpacity>

            {/* Timer Info */}
            <Text className="text-gray-500 text-xs mt-3">
              ⏺ Timer Starts As Soon As You Accept.
            </Text>
          </View>
        </ImageBackground>
      </Modal>
    </View>
  );
};

export default TaskRequestCard;
