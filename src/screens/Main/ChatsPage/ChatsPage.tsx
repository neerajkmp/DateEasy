import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/Octicons';
import amorrCoin from '../../../../assets/amorrCoin.png';
import ProfileIcon from '../../../../assets/ProfileIcon.png';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';

import {ScrollView} from 'react-native';
import Navbar from '../../../components/Navbar';
import {getCurUser} from '../../../util/getUser';

import getProfile from '../../../util/getProfile';
import callApi from '../../../util/api';
import RequestCard from './RequestCard';
import MatchCard from './MatchCard';
import ChatCard from './ChatCard';
import CircularProgressBar from '../../../components/CirularProgressBar';
import CircularLoader from '../../../components/CircularLoader';

export default function ChatsPage({navigation}: any) {
  const [curUser, setCurUser] = useState<any>();
  const [curProfile, setCurProfile] = useState<any>({});
  const [curCoins, setCurCoins] = useState<any>(208);
  const [chatsTab, setChatsTab] = useState<any>(true);
  const [requests, setRequests] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [matches, setMatches] = useState<any>([]);
  const [allChats, setAllChats] = useState<any>([]);
  const [filteredMatches, setFilteredMatches] = useState<any>([]);
  const [selectedChat, setSelectedChat] = useState<any>([]);
  const [GroupName, setGroupName] = useState('');
  const [PartnerChatProfile, setPartnerChatProfile] = useState('');
  const [chatDetails, setChatDetails] = useState<{[key: string]: any}>({});
  const [matchDetails, setMatchDetails] = useState<{[key: string]: any}>({});
  const [isLoading, setIsLoading] = useState(true);
  const [areChatsLoaded, setAreChatsLoaded] = useState(false);
  const [areMatchesLoaded, setAreMatchesLoaded] = useState(false);

  useEffect(() => {
    setMatches([]);
    fetchData();
  }, []);

  useEffect(() => {
    if (allChats.length > 0 && matches.length > 0) {
      const filteredMatches = matches.filter(match => {
        return !allChats.some(
          chat =>
            chat.participants.includes(match.recieverID) &&
            chat.participants.includes(match.senderID),
        );
      });
      setFilteredMatches(filteredMatches);
    }
  }, [allChats, matches]);

  useEffect(() => {
    const fetchMatchDetails = async () => {
      if (filteredMatches.length > 0) {
        const details: {[key: string]: any} = {};
        const promises = filteredMatches.map(async (match: any) => {
          const partnerId =
            match.senderID === curUser.profileID
              ? match.recieverID
              : match.senderID;
          if (partnerId) {
            try {
              const partnerProfile = await getProfile(partnerId);
              details[match._id] = {
                partnerName: partnerProfile?.username || 'unknow',
                partnerProfile: partnerProfile,
                partnerProfilePic: partnerProfile?.userPhotos?.[0]?.url || null,
              };
            } catch (error) {
              console.log('Error fetching match details:', error);
            }
          }
        });
        await Promise.all(promises);
        setMatchDetails(details);
        setAreMatchesLoaded(true);
      }
    };
    fetchMatchDetails();
  }, [filteredMatches]);

  useEffect(() => {
    const fetchChatDetails = async () => {
      if (allChats.length > 0 && curUser?._id) {
        const details: {[key: string]: any} = {};

        const promises = allChats.map(async (chat: any) => {
          const partnerId = chat.participants.find(
            (id: string) => id !== curUser.profileID,
          );

          if (partnerId) {
            const partnerProfile = await getProfile(partnerId);
            //console.log('partnerProfile', partnerProfile.userPhotos[0].url);
            try {
              const lastMessageResponse = await callApi(
                `/message/singleMessage/${chat.lastMessage}`,
                {},
                'POST',
              );

              if (lastMessageResponse.statusCode === 200) {
                console.log('lastMessageResponse', lastMessageResponse.message);
                details[chat._id] = {
                  partnerName: partnerProfile?.username || 'Unknown',
                  lastMessage: lastMessageResponse?.data?.msg_text || '',
                  timestamp: lastMessageResponse?.data?.timestamp,
                  partnerProfilePic:
                    partnerProfile?.userPhotos?.[0]?.url || null,
                };
              } else {
                console.log('error');
              }
            } catch (error) {
              console.log('error', error);
            }
          }
        });
        await Promise.all(promises);
        setChatDetails(details);
        setAreChatsLoaded(true);
      }
    };

    fetchChatDetails();
  }, [allChats, curUser]);

  useEffect(() => {
    if (areChatsLoaded || areMatchesLoaded) {
      setIsLoading(false);
    } else {
      setIsLoading(true);
    }
  }, [areChatsLoaded, areMatchesLoaded]);

  const fetchData = async () => {
    try {
      const user = await getCurUser();
      setCurUser(user);
      // console.log('user', user);
      if (user && user?.profileID) {
        const profileData = await getProfile(user.profileID);
        setCurProfile(profileData);

        const pendingPayload = {profileId: user.profileID, status: 'pending'};
        //   console.log('pendingPayload', pendingPayload);
        const pendingResponse = await callApi(
          `/swipe/get_matches_by_status`,
          pendingPayload,
          'POST',
        );
        console.log('pendingResponse', pendingResponse);
        if (pendingResponse?.statusCode === 200) {
          //    console.log('user match requests:', pendingResponse.data);
          setRequests(
            pendingResponse.data.filter(
              (data: any) =>
                user?.profileID === data.recieverID &&
                data.status === 'pending',
            ),
          );
        }
        console.log('requests', requests);
        console.log('user', user._id);
        const acceptedPayload = {
          profileId: user.profileID,
          status: 'accepted',
        };
        const fetchAllChats = await callApi(
          '/chat/allchats',
          {userId: user._id},
          'POST',
        );
        if (fetchAllChats?.statusCode === 200) {
          //   console.log('fetchAllChats:', fetchAllChats.data);
          var tempData = fetchAllChats.data;
          // fetch Partner Name
          // fetch last message text
          setAllChats(fetchAllChats.data);
        }
        const acceptedResponse = await callApi(
          `/swipe/get_matches_by_status`,
          acceptedPayload,
          'POST',
        );
        if (acceptedResponse?.statusCode === 200) {
          setMatches(acceptedResponse.data);
        }
      }
    } catch (error) {
      console.error('Error in fetching data:', error);
    }
  };
  const handleLongPress = (chatId: String) => {
    setSelectedChat(prev =>
      prev.includes(chatId)
        ? prev.filter(id => id !== chatId)
        : [...prev, chatId],
    );
    console.log('selecected chat', selectedChat);
  };
  const handleGroupCreation = () => {
    if (selectedChat.length > 0) {
      navigation.setOptions({
        onGroupCreated: newGroup => {
          setAllChats(prevChats => [newGroup, ...prevChats]);
        },
      });

      navigation.navigate('GroupCreationPage', {
        selectedChat,
        userID: curUser?._id,
      });
    } else {
      Alert.alert('Please select at least one profile to create a group.');
    }
  };
  const getRelativeTime = (dateTimeString: string) => {
    const date = new Date(dateTimeString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return `${date.toLocaleString('default', {
        month: '2-digit',
      })}/${date.toLocaleString('default', {
        day: '2-digit',
      })}/${date.getFullYear()}`;
    }
  };
  const checkMsg = (msg: any) => {
    if (msg?.length > 1) {
      return (
        <Text className="text-defaultText flex flex-row items-center">
          <Icon2 name="dot-fill" color={'#651BC7'} size={12} /> {msg.length} new
          messages
        </Text>
      );
    } else {
      if (msg[0]?.sender === curUser?.username) {
        return 'You: ' + msg[0].message;
      } else {
        if (!msg[0].read) {
          return (
            <Text className="text-defaultText flex flex-row items-center">
              <Icon2 name="dot-fill" color={'#651BC7'} size={12} />{' '}
              {msg[0].message}
            </Text>
          );
        } else {
          return msg[0].message;
        }
      }
    }
  };
  // useEffect(() => {
  //   if (chatDetails) {
  //     setIsLoading(false);
  //   }
  // }, [chatDetails]);

  if (isLoading) {
    return (
      <View className="flex-1">
        <CircularLoader />
      </View>
    );
  } else
    return (
      <View className="flex-1 pb-[100px] bg-white">
        <Navbar
          navigation={navigation}
          userImage={curProfile?.userPhotos?.[0]?.url || null}
        />
        {selectedChat.length == 0 && (
          <View className="flex flex-row items-center justify-between p-8 pb-4">
            <Text
              style={{fontSize: rf(2.2)}}
              className="text-defaultText font-[500]">
              {curUser?.username}
            </Text>
            <View className="flex flex-row items-center gap-[10px]">
              <Icon name="information" color={'#3B3535'} size={hp('2.5%')} />
              <Image
                source={amorrCoin}
                style={{height: hp('3%'), width: hp('3%')}}
              />
              <Text style={{fontSize: rf(2)}} className="text-defaultText">
                {curCoins}
              </Text>
            </View>
          </View>
        )}
        {selectedChat.length > 0 && (
          <View className="flex flex-row items-center justify-end p-8 pb-4">
            <TouchableOpacity onPress={handleGroupCreation}>
              <Icon name="group" size={hp('3%')} color="#000" />
            </TouchableOpacity>
          </View>
        )}
        <View className="pt-0 border-b border-gray-400">
          <View className="border border-gray-400 mx-auto w-[90%] flex flex-row items-center rounded-full p-0 px-3">
            <Icon2 name="search" color={'#3B3535'} size={20} />
            <TextInput
              placeholder="Search"
              placeholderTextColor="gray"
              className="text-black p-1 ml-3 justify-center w-full"
            />
          </View>
          <View className="border-2 border-blueText w-[70%] h-[4.5vh] rounded-2xl mx-auto my-5 flex flex-row items-center">
            <View
              className={`absolute h-full w-full flex ${
                chatsTab ? 'flex-row' : 'flex-row-reverse'
              }`}>
              <View className="h-full w-1/2 bg-blueText rounded-xl"></View>
            </View>
            <TouchableOpacity
              className="w-1/2 h-full flex items-center justify-center"
              onPress={() => setChatsTab(true)}>
              <Text
                style={{fontSize: rf(1.9)}}
                className={`${
                  !chatsTab ? 'text-defaultText' : 'text-white'
                } text-[16px]`}>
                Chats
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="w-1/2 h-full flex items-center justify-center"
              onPress={() => setChatsTab(false)}>
              <Text
                style={{fontSize: rf(1.9)}}
                className={`${
                  chatsTab ? 'text-defaultText' : 'text-white'
                } text-[16px]`}>
                Requests
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="flex-1 p-4">
          {chatsTab ? (
            <ScrollView>
              {filteredMatches.length > 0 &&
                filteredMatches.map((match: any, index: any) => (
                  <MatchCard
                    key={index}
                    match={{
                      ...match,
                      partnerName: matchDetails[match._id]?.username,
                      partnerProfile: matchDetails[match._id]?.partnerProfile,
                    }}
                    navigation={navigation}
                  />
                ))}

              {allChats.length > 0 &&
                allChats.map((chat: any, index: any) => (
                  <ChatCard
                    key={index}
                    onLongPress={() => handleLongPress(chat._id)}
                    chat={{
                      ...chat,
                      partnerName: chatDetails[chat._id]?.partnerName,
                      lastMessage: chatDetails[chat._id]?.lastMessage,
                      timestamp: chatDetails[chat._id]?.timestamp,
                      partnerProfilePic:
                        chatDetails[chat._id]?.partnerProfilePic,
                    }}
                    curUser={curUser}
                    navigation={navigation}
                    isSelected={selectedChat.includes(chat._id)}
                    setSelectedChat={setSelectedChat}
                    isGroup={chat.isGroup}
                  />
                ))}
            </ScrollView>
          ) : (
            <ScrollView>
              {requests.length > 0 ? (
                requests.map((request: any, index: any) => (
                  <RequestCard
                    key={index}
                    match={request}
                    navigation={navigation}
                  />
                ))
              ) : (
                <Text className="text-gray-500 text-center mt-4">
                  No requests at the moment.
                </Text>
              )}
            </ScrollView>
          )}
        </View>
      </View>
    );
}
