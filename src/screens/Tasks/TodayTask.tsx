import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, Image } from 'react-native';
import image2 from '../../../assets/Female.png';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import TaskHeader from '../../components/Tasks/TaskHeader.tsx';
import TaskTabs from '../../components/Tasks/TaskTabs.tsx';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

const TodayTask = () => {
  const navigation = useNavigation();
  const [activeTabFlag, setActiveTabFlag] = useState("Pending");
  const handleValueFromChild = (currentTab) => {
    setActiveTabFlag(currentTab);
  };
  const pendingTasks = [
    { id: 1, name: "Ananya Pandey", description: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.", image: image2 },
    { id: 2, name: "Ananya Pandey", description: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.", image: image2 },
    { id: 3, name: "Ananya Pandey", description: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.", image: image2 },
    { id: 4, name: "Ananya Pandey", description: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.", image: image2 },
  ];
  const doneTasks = [
      { id: 1, name: "Kriti Sanon", description: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.", image: image2 },
      { id: 2, name: "Kriti Sanon", description: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.", image: image2 },
      { id: 3, name: "Kriti Sanon", description: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.", image: image2 },
      { id: 4, name: "Kriti Sanon", description: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.", image: image2 },
    ];

  const renderTask = ({ item }) => (
    <View className="flex-row items-center p-4 bg-[#F3F3F3] rounded-2xl shadow-sm mb-4 mx-4 border border-gray-400">
      <Image
        source={image2}
        className="h-10 w-10 rounded-full mr-4"
        style={{ height: hp('5%'), width: hp('5%') }}
      />
      <View className="w-[90%]">
        <Text 
          style={{ fontSize: rf(1.8) }}
          className="text-black font-semibold">{item.name}</Text>
        <Text 
          style={{ fontSize: rf(1.6) }}
          className="text-gray-600">{item.description}</Text>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="pt-6 pb-2 mb-2 justify-between flex-row items-center bg-white">
          <Icon
            name="chevron-left"
            color="black"
            size={hp('4%')}
            style={{marginHorizontal: wp('2%')}}
            onPress={() => navigation.goBack()}
          />
          <Text
            className="text-defaultText font-semibold m-0"
            style={{ fontSize: rf(2.2) }}>
            Today's Task
          </Text>
        <Icon
            name="error"
            color="black"
            size={hp('3%')}
            style={{marginRight: 18}}
          />
      </View>

      {/* Tab Navigation */}
      <TaskTabs tab1={"Pending"} tab2={"Done"} sendValueToParent={handleValueFromChild} />

      {/* Task List */}
      <FlatList
        data={activeTabFlag==="Pending" ? pendingTasks : doneTasks}
        renderItem={renderTask}
        keyExtractor={(item) => item.id.toString()}
        className="mt-4"
      />
    </View>
  );
};

export default TodayTask;
