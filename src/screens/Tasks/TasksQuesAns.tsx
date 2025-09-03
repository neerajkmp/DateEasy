// import {View, Text, ImageBackground, Dimensions} from 'react-native';
// import React from 'react';
// import BackGroundImage from '../../../assets/TaskBackGroundImage.png';
// import {ScrollView} from 'react-native-gesture-handler';
// import Rectangularbox from '../../components/Tasks/Rectangularbox';
// const {width} = Dimensions.get('window');
// export default function TasksQuesAns() {
//   return (
//     <View>
//       <ImageBackground
//         source={BackGroundImage}
//         resizeMode="cover"
//         className="h-full rounded-xl overflow-hidden">
//         <View className="bg-[#D9D9D9] justify-center items-center m-14 mt-20 rounded-2xl h-[50%] w-[70%]"></View>
//         <Rectangularbox />
//       </ImageBackground>
//     </View>
//   );
// }
import React, {useState} from 'react';
import {
    Image,
  View,
  ImageBackground,
  ScrollView,
  Dimensions,
  Text,
} from 'react-native';
import BackGroundImage from '../../../assets/TaskBackGroundImage.png';
import Rectangularbox from '../../components/Tasks/Rectangularbox';
import TaskButton from '../../components/Tasks/TaskButton';
import TaskRequestProfile from '../../../assets/TaskRequestProfile.png';
import Icon from 'react-native-vector-icons/MaterialIcons';

const {width} = Dimensions.get('window');

export default function TasksQuesAns() {
  const [currentStep, setCurrentStep] = useState(1);
  const tutorial = {
    1: {
      Header: {
        Normal: 'Welcome To',
        Highlight: 'Deep Dive',
      },
      Description:
        "Here, you can engage in meaningful conversations and truly connect with your match. It's a fun and exciting way to explore new ideas and perspectives. Dive in and discover the depth of your connections!",
      Image: TaskRequestProfile,
    },
    2: {
      Header: {
        Normal: 'Choose from verity of ',
        Highlight: 'Questions',
      },
      Description:
        "Here, you can engage in meaningful conversations and truly connect with your match. It's a fun and exciting way to explore new ideas and perspectives. Dive in and discover the depth of your connections!",
    },
    3: {
      Header: {
        Normal: 'Let your match',
        Highlight: 'Answer them!',
      },
      Description:
        "Here, you can engage in meaningful conversations and truly connect with your match. It's a fun and exciting way to explore new ideas and perspectives. Dive in and discover the depth of your connections!",
    },
  };

  const handleNext = () => {
    if (tutorial[currentStep + 1]) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };
  console.log('currentstep', currentStep);
  return (
    <View className="flex-1">
      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={{flexGrow: 1}}>
        <ImageBackground
          source={BackGroundImage}
          resizeMode="cover"
          className=" rounded-xl overflow-hidden">
          <View className="justify-between flex flex-row p-6 ">
            <Icon name="close" size={30} color="black" />
            <Text className="text-[#752CC8] text-xl">Skip</Text>
          </View>
          {/* Content Section */}
          {currentStep > 1 && (
            <View className="bg-[#D9D9D9] justify-center items-center m-5 mb-14  rounded-2xl h-96 " />
          )}

          {tutorial[currentStep].Image&&<View>
            <Image className='w-32 h-32' source={tutorial[currentStep].Image}></Image></View>}
          <View
            className="bg-[#50C4D3] mt-6 h-[100%]"
            style={{borderTopEndRadius: 80, borderTopStartRadius: 80}}>
            <Rectangularbox
              Header={tutorial[currentStep].Header}
              Description={tutorial[currentStep].Description}
              currentStep={currentStep}
            />
            <View className="mb-10 m-5 -translate-y-24 ">
              <TaskButton
                label={
                  currentStep < Object.keys(tutorial).length
                    ? 'Next'
                    : `Let's Deep Dive`
                }
                onPress={handleNext}  
              />
            </View>
          </View>

          {/* Buttons */}
        </ImageBackground>
      </ScrollView>
    </View>
  );
}
