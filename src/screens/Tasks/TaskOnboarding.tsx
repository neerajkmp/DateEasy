import React from 'react';
import {View, Text, Image, TouchableOpacity, Dimensions} from 'react-native';
import {styled} from 'nativewind';
import BackGroundImage from '../../../assets/TaskBackGroundImage.png';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import TaskRequestProfile from '../../../assets/TaskRequestProfile.png';
const {width, height} = Dimensions.get('window');
import {useNavigation} from '@react-navigation/native';

// Import Assets

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

const TaskOnBoarding = () => {
  const navigation = useNavigation();
  return (
    <StyledView className="flex-1  bg-[#50C4D3]">
      <StyledView className="  h-48 bg-white  items-center">
        <Image
          source={BackGroundImage}
          className="top-0 left-0 right-0 bottom-0 w-full h-full"
          resizeMode="repeat" // Repeat background for lining
        />
        <StyledTouchableOpacity className="absolute top-4 left-4 p-2">
          <MaterialIcons name="close" size={30} color="black" />
        </StyledTouchableOpacity>
        <StyledTouchableOpacity className="absolute top-5 right-6">
          <StyledText className="text-blue-500 text-sm font-medium">
            Skip
          </StyledText>
        </StyledTouchableOpacity>

        <StyledView className="absolute -bottom-16 bg-gray-200 rounded-full p-2">
          <Image
            source={TaskRequestProfile}
            className="w-28 h-28"
            resizeMode="contain"
          />
        </StyledView>
      </StyledView>

      <StyledView className="bg-white mx-5 mt-12 rounded-xl shadow-lg p-6">
        <StyledText className="text-center text-gray-500 text-sm mb-2">
          Welcome To
        </StyledText>
        <StyledText className="text-center text-gray-900 text-2xl font-bold mb-2">
          Deep Dive
        </StyledText>
        <StyledText className="text-center text-gray-600 text-sm leading-5">
          Here, You Can Engage In Meaningful Conversations And Truly Connect
          With Your Match. It's A Fun And Exciting Way To Explore New Ideas And
          Perspectives. Dive In And Discover The Depth Of Your Connections!
        </StyledText>
      </StyledView>

      {/* Button */}
      <StyledView className="mt-6 px-5">
        <StyledTouchableOpacity
          onPress={() => navigation.navigate('TasksQuesAns')}
          className="bg-purple-600 rounded-lg py-3">
          <StyledText className="text-white text-center text-lg font-semibold">
            Next
          </StyledText>
        </StyledTouchableOpacity>
      </StyledView>
    </StyledView>
  );
};

export default TaskOnBoarding;
