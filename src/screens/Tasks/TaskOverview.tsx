// TaskOverview.tsx
import React from "react";
import { View, Text, TextInput, ScrollView, Image, TouchableOpacity } from "react-native";
import { styled } from "nativewind";
import HumsafarCard from "../../components/Tasks/HumsafarCard.tsx";
import InProgressCard from "../../components/Tasks/InProgressCard.tsx";
import GreetingCard from "../../components/Tasks/GreetingCard.tsx";
import testImage from '../../../assets/Female.png';
import Navbar from '../../components/Navbar';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/MaterialIcons';

const TaskOverview = () => {
  const navigation = useNavigation();
  const InProgressUserData = [
      {
          item:1,
          name:"Ananya",
          image:"../../../assets/Female.png",
          description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      },
      {
          item:2,
          name:"Ananya",
          image:"../../../assets/Female.png",
          description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      },
     {
         item:3,
         name:"Ananya",
         image:"../../../assets/Female.png",
         description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit."
     },
  ];
  const HumsafarCardUserData = [
    {
      name: "Ananya Pandey",
      age: 20,
      location: "Kanpur, Uttar Pradesh",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: testImage,
      taskProgress: 20,
      em1: "❤️",
      em2: "🤬",
      em3: "🕒"
    },
    {
      name: "Ananya Pandey",
      age: 20,
      location: "Kanpur, Uttar Pradesh",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: testImage,
      taskProgress: 50,
      em1: "❤️",
      em2: "🤬",
      em3: "🕒"
    },
    {
      name: "Ananya Pandey",
      age: 20,
      location: "Kanpur, Uttar Pradesh",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: testImage,
      taskProgress: 60,
      em1: "❤️",
      em2: "🤬",
      em3: "🕒"
    },
  ];
  return (
    <View className="flex-1">
    <Navbar navigation={navigation}/>
    <ScrollView className="flex-1 bg-white">
      {/* Search Bar and Filter Icon */}
      <View className="flex-row items-center justify-between px-3 mx-4 mt-8 mb-5 rounded-full border-2 border-[#878A93]">
        <Icon name="search" color="black" size={hp('3%')} />
        <TextInput
          placeholder="Search Something..."
          placeholderTextColor="#878A93"
          className="flex-1 bg-white px-3 py-2 border-none"
        />
      </View>

      {/* Greeting Section */}
      <GreetingCard
        userName={"Ayush"} tasksDone={1} totalTasks={10} navigateTo={"TodayTask"}
      />

      {/* In Progress Section */}
      <Text 
        style={{ fontSize: rf(1.8) }}
        className="text-black font-bold mt-6 px-4">In progress</Text>
      <ScrollView horizontal className="flex-row mt-4 px-4">
        {InProgressUserData.map((inProgressUser) => (
          <InProgressCard
            item={inProgressUser.item}
            name={inProgressUser.name}
            currImage={require("../../../assets/Female.png")}
            description={inProgressUser.description} />
        ))}
      </ScrollView>

      {/* Your Top Humsafars Section */}
      <Text 
        style={{ fontSize: rf(1.8) }}
        className="text-black font-bold mt-6 px-4">Your Top Humsafars</Text>
        { HumsafarCardUserData.map((cardData)=>(
          <HumsafarCard
            name={cardData.name}
            age={cardData.age}
            location={cardData.location}
            description={cardData.description}
            image={cardData.image}
            taskProgress={cardData.taskProgress}
            em1={cardData.em1} em2={cardData.em2} em3={cardData.em3}
          />
        ))}
      <Text 
        style={{ fontSize: rf(1.8) }}
        className="w-[70%] mx-auto mt-2 mb-4 text-center"> Show all
      </Text>

      <View className="mx-4 bg-[#752CC8] px-4 py-3 rounded-2xl flex-row justify-between">
        <View className="flex-row items-center gap-x-5">
          <Icon name="emoji-events" color="white" size={hp('3%')} />
          <Text
            style={{ fontSize: rf(1.8), color: '#FFF' }}
            >Redeem Rewards</Text>
        </View>
        <Icon name="chevron-right" color="white" size={hp('3%')} />
      </View>
      <View className="mb-28"></View>
    </ScrollView>
    </View>
  );
};

export default TaskOverview;
