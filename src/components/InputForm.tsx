// import React from 'react';
// import { View, Image, Text } from 'react-native';
// import { ProgressBar } from 'react-native-paper';
// import LinearGradient from 'react-native-linear-gradient';
// import LookingFor from '../../assets/LookingForImg.png';
// import AuthButton from './AuthButton';
// import Gender from './Gender';
// import { TouchableOpacity } from 'react-native-gesture-handler';
// export default function InputForm() {
//   return (
//     <View className="flex-1">
//       <View>
//         <LinearGradient
//           colors={['#994ECC', '#5108C4']}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 0 }}
//           style={{ flex: 1 }}>
//           <ProgressBar progress={0.3} className="h-3" />
//         </LinearGradient>
//       </View>
//       <View className="mx-auto mt-8 p-4 items-center">
//         <Image className="" source={LookingFor} />
//       </View>
//       <Text className="text-defaultText text-center text-3xl font-bold">
//         Looking For?
//       </Text>
//       <Text className="text-center m-3 text-lightGrayText">
//         Your Preference will be updated on your profile page and this will
//         affect your feed recommendations.
//       </Text>
//       {/* this section is for gender selection */}
//       <Gender />
//       <View className="mb-5 p-4">
//         <AuthButton />
//       </View>
//     </View>
//   );
// }
