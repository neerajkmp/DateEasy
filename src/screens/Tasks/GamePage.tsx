
import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, FlatList, Image} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import Icon2 from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import gameImage from '../../../assets/userIcon.jpeg';
import TaskHeader from '../../components/Tasks/TaskHeader.tsx';
import TaskTabs from '../../components/Tasks/TaskTabs.tsx';
import getProfile from '../../util/getProfile.js';
import {getCurUser} from '../../util/getUser.js';
import callApi from '../../util/api.js';
import socket from '../../util/socket.io.js';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';

const gamesData = [
  {
    id: '1',
    title: 'Desert Island',
    description: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.',
  },
  {
    id: '2',
    title: 'Game 2',
    description: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.',
  },
  {
    id: '3',
    title: 'Game 3',
    description: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.',
  },
  {
    id: '4',
    title: 'Game 4',
    description: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.',
  },
  {
    id: '5',
    title: 'Game 5',
    description: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.',
  },
];

const tasksData = [
  {
    id: '1',
    title: 'Deep Dive',
    description: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.',
  },
  {
    id: '2',
    title: 'Task 2',
    description: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.',
  },
  {
    id: '3',
    title: 'Task 3',
    description: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.',
  },
  {
    id: '4',
    title: 'Task 4',
    description: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.',
  },
  {
    id: '5',
    title: 'Task 5',
    description: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit.',
  },
];

const GamePage = ({route}) => {
  const {PermanentChatId, curProfile, userID} = route.params;
  const navigation = useNavigation();
  const [activeTabFlag, setActiveTabFlag] = useState('Games');
  const [user, setUser] = useState(null);
  const [singleMessage, setSingleMessage] = useState(
    'This is a task given by the sender',
  );
  const [taskMessage, setTaskMessage] = useState([]);
  const [curUser, setCurUser] = useState();
  useEffect(() => {
    const getUser = async () => {
      const userr = await getCurUser();
      setCurUser(userr);
    };
    getUser();
  }, []);

  const handleValueFromChild = currentTab => {
    setActiveTabFlag(currentTab);
  };

  useEffect(() => {
    // Fetch the current user asynchronously
    const fetchUser = async () => {
      try {
        const userData = await getCurUser();
        setUser(userData);
      } catch (error) {
        console.error('Error fetching user:', error);
      }
    };
    fetchUser();
  }, []);

  const createSession = async () => {
    try {
      console.log('creating game session');
      const response = await callApi(
        '/game/session',
        {
          senderId: curUser?._id,
          receiverId: userID,
          chatId: PermanentChatId,
        },
        'POST',
      );

      if (response.statusCode === 201) {
        console.log(response.message);
        const GameSessionMessage = {
          data: response.data,
          message: response.message,
        };
        console.log('gameMessage', GameSessionMessage);
        navigation.navigate('DirectMessagePage', {
          GameSessionMessage,
          curProfile,
        });
      }
    } catch (error) {
      console.error('API error:', error);
    }
  };

  const renderGameItem = ({item}) => (
    <TouchableOpacity
      onPress={() => {
        console.log('Button pressed');
        createSession();
      }}
      className="bg-white rounded-2xl p-4 shadow-md w-[45%] mx-2 mb-4 border border-gray-300">
      <Image
        source={gameImage}
        className="h-20 w-full rounded-lg mb-4 bg-gray-300"
      />
      <Text className="text-lg font-semibold text-black text-center">
        {item.title}
      </Text>
      <Text className="text-xs text-gray-600 text-center">
        {item.description}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-white">
      <View className="pt-6  justify-between flex-row items-center bg-white">
        <Icon2
          name="chevron-left"
          color="black"
          size={hp('5%')}
          style={{marginHorizontal: wp('2%')}}
          onPress={() => navigation.goBack()}
        />
        <Text
          className="text-defaultText font-semibold"
          style={{fontSize: rf(2.8)}}>
          Strength Your Bond
        </Text>
        <Icon2
          name="error"
          color="black"
          size={hp('3.5%')}
          style={{marginRight: 18}}
        />
      </View>

      {/* Tabs */}
      <TaskTabs
        tab1="Games"
        tab2="Tasks"
        sendValueToParent={handleValueFromChild}
      />

      {/* Game/Task Cards */}
      <FlatList
        data={activeTabFlag === 'Games' ? gamesData : tasksData}
        keyExtractor={item => item.id}
        renderItem={renderGameItem}
        numColumns={2}
        contentContainerStyle={{justifyContent: 'center'}}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default GamePage;
