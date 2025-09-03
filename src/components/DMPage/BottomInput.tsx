import {View, Text, TextInput, TouchableOpacity} from 'react-native';
import React, {useEffect, useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import SendIconComp from '../../AssetsComponents/General/SendIconComp';
import callApi from '../../util/api';
import {useSocket} from '../../context/socketContext';
import {set} from 'date-fns';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getCurUser } from '../../util/getUser';

export default function BottomInput({
  curProfile,
  isReply,
  setIsReply,
  chatId,
  userName,
  userID,
  messages,
  setMessages,
  selectedMessage,
  setSelectedMessage,
  clearSelectedMessage
}: any) {
  const [replyText, setReplyText] = useState('');
  const [messageText, setMessageText] = useState('');
  const navigation = useNavigation();
  const [PermanentChatId, setPermanentChatId] = useState(chatId);
  const {sendMessage: socketSendMessage} = useSocket();
  const [curUser, setCurUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const userr = await getCurUser();
      setCurUser(userr);
    };
    getUser();
  }, []);
  console.log('curuser', curUser?._id);

  const goToGamePage = () => {
    navigation.navigate('GamePage', {
      PermanentChatId,
      curProfile,
      messages,
      userID,
    });
  };
  console.log("curProofileif",curProfile);

  const sendMessage = async () => {
 
    if (!messageText.trim()) return;
    try {
      const response = await callApi(
        `/message/${chatId}`,
        {userId: curUser?._id, content: messageText},
        'POST',
      );
      setSelectedMessage(null); // Clear selected message after reply
      clearSelectedMessage();
      const newMessage = {
        ...response.data,
        senderId: curUser?._id, 
        msg_text: messageText,
        timestamp: new Date().toISOString(),
      };
      // console.log("===================newMessage===================");
      // console.log("newMessage = ", newMessage);
      // console.log("===================newMessage===================");
      // console.log(response.data);
      setMessages((prevMessages: any) => [...prevMessages, newMessage]);
      socketSendMessage(response.data);

      if (response?.statusCode !== 201) {
        console.error('Error sending message:', response?.message);
      }

      setMessageText('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const sendReply = async () => {
    setIsReply(!isReply);

    if (selectedMessage) {
      try {
        const response = await callApi(
          `/message/${chatId}/${selectedMessage.id}`,
          {userId: curUser?._id, content: replyText},
          'POST',
        );
        setSelectedMessage(null); // Clear selected message after reply
        clearSelectedMessage();
        
        if (response?.statusCode === 201) {
          setMessages(prevMessages => [
            ...prevMessages,
            {
              ...response.data,
              senderId: curUser?._id, 
              msg_text: replyText,
              timestamp: new Date().toISOString(),
            },
          ]);
          setSelectedMessage(null); // Clear selected message after reply
          console.log('Reply sent successfully');
        } else {
          console.error('Error sending reply:', response.message);
        }
      } catch (error) {
        console.error('Error sending reply:', error);
      }
    } else {
      console.error('No message selected to reply to');
    }
  };

  return (
    <View className="absolute bottom-0 left-0 right-0 flex-col">
      {selectedMessage && isReply && (
        <View className="bg-white px-[5vw] py-[1vh]">
          <View className="flex flex-row justify-between z-10 pb-1">
            <Text className="text-gray-500">Replying to:</Text>
            <TouchableOpacity onPress={() => setIsReply(!isReply)}>
              <Icon name="close" color="black" size={hp('3%')} />
            </TouchableOpacity>
          </View>
          <Text
            style={{fontSize: rf(1.7), color: 'white'}}
            className="bg-[#C270CD] p-[1vh] rounded-xl ">
            {(selectedMessage.msg_text?.length > 130 
              ? selectedMessage.msg_text.slice(0, 130) + "..." 
              : selectedMessage.msg_text) || 'No message selected!'}

          </Text>
        </View>
      )}
      <View
        style={{height: hp('8%')}}
        className="flex-row px-4 py-2 w-full bg-white justify-center">
        <View
          style={{height: hp('6%')}}
          className="px-2 bg-white rounded-2xl shadow w-[85%] border border-gray-300 flex flex-row items-center justify-between">
          <TouchableOpacity>
            <Icon
              name="attachment"
              color={'#000'}
              size={hp('3%')}
              style={{transform: 'rotate(270deg)'}}
            />
          </TouchableOpacity>
          <TextInput
            value={selectedMessage && isReply ? replyText : messageText}
            onChangeText={
              selectedMessage && isReply
                ? value => setReplyText(value)
                : setMessageText
            }
            placeholder={
              selectedMessage && isReply ? 'Type your reply...' : 'Message'
            }
            placeholderTextColor="gray"
            style={{fontSize: rf(1.7), color: 'black'}}
            className="ml-3 w-[77%]"
          />
          <TouchableOpacity onPress={goToGamePage}>
            <Icon2 name="gamepad" color={'#000'} size={hp('3%')} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={isReply ? sendReply : sendMessage}
          style={{height: hp('6%'), width: hp('6%')}}
          className="flex flex-row items-center justify-center border border-gray-300 translate-x-2 rounded-2xl">
          <SendIconComp height={hp('3%')} width={hp('3%')} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
