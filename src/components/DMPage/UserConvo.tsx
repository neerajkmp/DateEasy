import {View, Text, TouchableOpacity, Alert} from 'react-native';
import React, {useState, useEffect} from 'react';
import moment from 'moment';
import {useNavigation} from '@react-navigation/native';
import callApi from '../../util/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getCurUser} from '../../util/getUser';

export default function UserConvo({
  convo,
  isSelected=false,
  onSelect,
  GameSessionMessage,
  curProfile,
}: any) {
  const [curUser, setCurUser] = useState();
  const [sessionCancelled, setSessionCancelled] = useState(false);
  const navigation = useNavigation();
  
  useEffect(() => {
    const getUser = async () => {
      const userr = await getCurUser();
      setCurUser(userr);
    };
    getUser();

    const checkTimeout = setTimeout(() => {
      if (!sessionCancelled && convo.msg_task_status) {
        setSessionCancelled(true);
        Alert.alert(
          'Session Expired',
          'The game session was cancelled due to inactivity.',
        );
        updateSessionStatus('cancelled');
      }
    }, 10 * 60 * 1000); // 10 minutes

    return () => clearTimeout(checkTimeout);
  }, [sessionCancelled, convo.msg_task_status]);

  const isCurrentUser = convo.senderId === curUser?._id ;

  const containerStyles = `mb-3 max-w-[80%] p-2 rounded-xl ${
    isCurrentUser || curProfile._id !== curUser?.profileID
      ? 'ml-auto bg-chatUser rounded-tr-none'
      : 'mr-auto bg-chatPartner rounded-tl-none'
  } ${isSelected ? 'border-2 border-blue-500' : ''}`;

  const messageTextStyles = `text-[16px] text-black`;

  const timeStyles = `text-[12px] mt-1 ${
    isCurrentUser ? 'text-gray-500 text-right' : 'text-gray-500 text-left'
  }`;

  const handleAccept = async (sessionId: string) => {
    console.log(sessionId)
    try {
      const response = await callApi(`game/session/${sessionId}`, 'GET', {});
      if (response.status == 200) {
        navigation.navigate('BasketBallGame', {
          sessionId: sessionId,
          userId: curUser?._id,
        });
      } else {
        console.log(
          'game not found please ask the sender to send request again',
        );
        Alert.alert(
          'game not found please ask the sender to send request again',
        );
      }
    } catch (error) {
      console.error('Error accepting session:', error);
    }
  };

  const handleReject = async (sessionId: string) => {
    try {
      setSessionCancelled(true);
    } catch (error) {
      console.error('Error rejecting session:', error);
    }
  };

  const updateSessionStatus = async (status: string) => {
    try {
      await callApi(
        `/game-session/${GameSessionMessage?.data?.sessionId}/update-status`,
        'POST',
        {status},
      );
    } catch (error) {
      console.error('Error updating session status:', error);
    }
  };

  const renderSessionMessage = () => {
    if (sessionCancelled) {
      return (
        <View className="ml-auto mt-2">
          <Text className="text-red-500 text-right">Cancelled</Text>
        </View>
      );
    }
    if (isCurrentUser) {
      return (
        <View className="ml-auto mt-2">
          <Text className="text-gray-200 text-right">
            Game request has been sent
          </Text>
        </View>
      );
    } else {
      return (
        <View className="flex-row m-auto justify-around mt-2">
          <TouchableOpacity
            onPress={() => handleAccept(GameSessionMessage?.data?.sessionId)}
            className="bg-green-500 px-4 py-2 rounded-lg">
            <Text className="text-white font-semibold">Accept</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleReject(GameSessionMessage?.data?.sessionId)}
            className="bg-red-500 px-4 py-2 rounded-lg">
            <Text className="text-white font-semibold">Cancel the request</Text>
          </TouchableOpacity>
        </View>
      );
    }
  };

  return (
    <TouchableOpacity onLongPress={() => onSelect(convo)} activeOpacity={0.7}>
      <View className={containerStyles}>
        <View>
          {convo.msg_reply_status && (
            <View
              className={`p-2 rounded-lg ${
                isCurrentUser ? 'bg-[#E1B3E5]' : 'bg-gray-200'
              }`}>
              <Text
                className={`text-[14px] ${
                  isCurrentUser ? 'text-white' : 'text-gray-600'
                }`}>
                {/* <Text className="font-semibold">{convo.msg_text}: </Text> */}
                {convo.msg_reply_text}
              </Text>
            </View>
          )}
        </View>

        <View className="p-2">
          <Text className={messageTextStyles}>{convo.msg_text}</Text>
          {renderSessionMessage()}
        </View>

        <Text className={timeStyles}>
          {moment(convo.timestamp).format('h:mm A')}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
