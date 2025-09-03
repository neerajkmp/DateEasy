import {
  View,
  Alert,
  Image,
  TouchableOpacity,
  PanResponder,
  Animated,
  Text,
} from 'react-native';

import React, {useState, useEffect} from 'react';
import {ScrollView} from 'react-native-gesture-handler';
import UserConvo from '../../../components/DMPage/UserConvo';
import BottomInput from '../../../components/DMPage/BottomInput';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import callApi from '../../../util/api'; // Assuming you have a utility for API calls
import userIcon from '../../../../assets/userIcon.jpeg';
import {SwipeableMessage} from './SwipeableMsg';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import socket from '../../../../server/socket';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import ProfileIcon from '../../../../assets/ProfileIcon.png';
import TaskRequestCard from '../../../components/Tasks/TaskRequestCard';
import {useSocket} from '../../../context/socketContext';
import io from 'socket.io-client';
import { BACKEND_URI } from '../../../util/apiDetails';

export default function DirectMessagePage({route, navigation}: any) {
  const {
    chatId,
    curProfile,
    isTaskRequestVisible,
    sessionId,
    curUser,
    requestTime,
    GameSessionMessage,
  } = route.params;
  const [isTaskRequestModalVisible, setIsTaskRequestModalVisible] =
    useState(false);
  useEffect(() => {
    if (isTaskRequestVisible) {
      setIsTaskRequestModalVisible(true);
    }
  }, [isTaskRequestVisible]);

  const {userID, username} = curProfile;
  const [partner, setPartner] = useState({
    name: curProfile?.username || 'Unknown User',
    image: curProfile?.profilePic || userIcon,
  });

  const [messages, setMessages] = useState();
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [isReply, setIsReply] = useState(false);
  const [replyToMessage, setReplyToMessage] = useState(null);
  const [allMessagesCopy, setAllMessagesCopy] = useState();

  const {joinChat: socketJoinChat} = useSocket();
  const {deleteMessage: socketDeleteMessage} = useSocket();

  const scrollViewRef = React.useRef<ScrollView>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await callApi(
          `/message/chatmessage/chats/${chatId}`,
          {userId: curUser?._id},
          'POST',
        );
        if (response?.statusCode === 200) {
          setMessages(response.data);
          socketJoinChat(chatId);
          setAllMessagesCopy(messages);
        } else {
          console.error('Error fetching messages:', response.message);
        }
      } catch (error) {
        console.error('Error making API call:', error);
      }
    };
    fetchMessages();
  }, [chatId, userID]);

  const socket = io(BACKEND_URI, {
    query: {userID},
  });

  useEffect(() => {
    const handleNewMessage = newMessage => {
      setMessages(prevMessages => {
        if (prevMessages.some(msg => msg._id === newMessage._id)) {
          return prevMessages; 
        }
        return [...prevMessages, newMessage];
      });
    };

    socket.on('newMessage', handleNewMessage);

    return () => {
      socket.off('newMessage', handleNewMessage); 
    };
  }, [chatId]); 

  useEffect(() => {
    if (GameSessionMessage) {
      setMessages(prev => [...prev, GameSessionMessage.message]);
    }
  }, [GameSessionMessage]);

  const scrollToBottom = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({animated: true});
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, []);

  const handleSelectMessage = (message: React.SetStateAction<null>) => {
    setSelectedMessage(message);
    setIsReply(false);
    setReplyToMessage(null);
  };
  const clearSelectedMessage = () => {
    setSelectedMessage(null);
  };
  const handleSwipeMessage = (message: any) => {
    setReplyToMessage(message);
    setIsReply(true);
    setSelectedMessage(null);
  };
  const deleteMessage = async () => {
    if (!selectedMessage) return;

    Alert.alert(
      'Delete Message',
      'Are you sure you want to delete this message?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const response = await callApi(
                `/message/${chatId}/${selectedMessage.id}`,
                {userId: curUser._id},
                'DELETE',
              );
              if (response?.statusCode === 200) {
                setMessages(prevMessages =>
                  prevMessages.filter(msg => msg.id !== selectedMessage.id),
                );
                console.log('message deleted successfully', response.data);
                const payload = {
                  msg_hash: response.data.msg_hash,
                  userId: response.data.msg_sender_amorr_id,
                  deleteForEveryone: true,
                };
                socketDeleteMessage(payload);
                setSelectedMessage(null);
              } else {
                console.error('Error deleting message:', response.message);
              }
            } catch (error) {
              console.error('Error making API call:', error);
            }
          },
        },
      ],
    );
  };

  return (
    <View>
      <View className="flex h-full bg-white">
        {!selectedMessage ? (
          <View className="flex-row justify-between w-full bg-white shadow-lg p-4">
            <View className="flex flex-row items-center gap-2">
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Icon name="chevron-left" color={'#000'} size={hp('4%')} />
              </TouchableOpacity>
              <Image
                style={{height: hp('3.5%'), width: hp('3.5%')}}
                className="rounded-full object-contain"
                source={partner.image | ProfileIcon}
              />
              <Text
                style={{fontSize: rf(2)}}
                className="text-black font-[500]">
                {partner?.name}
              </Text>
            </View>
            <View className="flex flex-row items-center gap-4">
              <TouchableOpacity>
                <Icon name="video" color={'#000'} size={hp('3%')} />
              </TouchableOpacity>
              <TouchableOpacity>
                <Icon name="phone" color={'#000'} size={hp('3%')} />
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View className="flex flex-row justify-between items-center p-4 gap-3 bg-white shadow-lg">
            <TouchableOpacity
              onPress={() => {
                setSelectedMessage(null);
                setIsReply(!isReply);
              }}>
              <Icon name={`chevron-left`} color="black" size={hp('4%')} />
            </TouchableOpacity>
            <View className="flex flex-row gap-x-5 mr-4 justify-center items-center">
              <TouchableOpacity onPress={() => setIsReply(!isReply)}>
                <Icon name="reply" color="black" size={hp('3%')} />
              </TouchableOpacity>
              <TouchableOpacity>
                <Icon name="star" color="black" size={hp('3%')} />
              </TouchableOpacity>
              <TouchableOpacity onPress={deleteMessage}>
                <Icon name="delete" size={hp('3%')} color="black" />
              </TouchableOpacity>
              <TouchableOpacity>
                <Icon name="share" color="black" size={hp('3%')} />
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={{marginBottom: hp('8%')}} className="flex-1">
          <ScrollView
            ref={scrollViewRef}
            onContentSizeChange={() => scrollToBottom()}
            className="p-6">
            {messages?.length > 0 ? (
              [...messages]?.map((message: any, index: number) => (                
                <View
                  style={{
                    marginBottom:
                      index == messages.length - 1 ? hp('2.5%') : hp('0%'),
                  }}>
                  <SwipeableMessage
                    key={index}
                    isReply={isReply}
                    setIsReply={() => setIsReply}
                    message={message}
                    onSelectMessage={handleSelectMessage}
                    clearSelectedMessage={clearSelectedMessage}
                    isSelected={selectedMessage && selectedMessage?.id === message.id}
                    sessionId={sessionId}
                    requestTime={requestTime}
                    onSwipeMessage={handleSwipeMessage}
                    GameSessionMessage={GameSessionMessage}
                    curProfile={curProfile}
                  />
                </View>
              ))
            ) : (
              <Text className="text-center text-gray-500">
                No messages yet.
              </Text>
            )}
          </ScrollView>
        </View>
        <BottomInput
          chatId={chatId}
          curProfile={curProfile}
          userID={userID}
          messages={messages}
          isReply={isReply}
          setIsReply={setIsReply}
          selectedMessage={selectedMessage || replyToMessage}
          setSelectedMessage={setSelectedMessage}
          setMessages={setMessages}
          userName={username}
          clearSelectedMessage={clearSelectedMessage}
        />
      </View>
      {isTaskRequestModalVisible && (
        <TaskRequestCard onClose={() => setIsTaskRequestModalVisible(false)} />
      )}
    </View>
  );
}
