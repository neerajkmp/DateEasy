import {View, Text, TouchableOpacity, Image} from 'react-native';
import React, {useEffect, useState} from 'react';
import callApi from '../../../util/api';
import userIcon from '../../../../assets/userIcon.jpeg';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import ProfileIcon from '../../../../assets/ProfileIcon.png';
import {getCurUser} from '../../../util/getUser';
import CircularLoader from '../../../components/CircularLoader';

export default function ChatCard({
  index,
  navigation,
  onLongPress,
  isSelected,
  setSelectedChat,
  chat,
  curUser,
  isGroup,
}: any) {
  const [curProfile, setCurProfile] = useState<any>({});
  const [isLoading, setIsLoading] = useState(true);
  console.log('chatrr', chat.partnerProfilePic);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await callApi(
          '/profile/fetch/id',
          {
            profileID:
              chat?.participants[0] === curUser.profileID
                ? chat?.participants[1]
                : chat?.participants[0],
          },
          'POST',
        );
        if (response?.statusCode === 200) {
          setCurProfile(response.data);
        }
      } catch (error) {
        console.error('Error making API request:', error, 'h');
      }
    };
    fetchProfile();
  }, [chat?.participants[0]]);
  // console.log('curProfile', curProfile);
  // console.log('this is', chat?.participants[1]);
  // console.log('This is profile id', currofile);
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
  console.log('chat', chat.name);
  const OpenChat = () => {
    navigation.navigate('DirectMessagePage', {
      chatId: chat._id,
      curProfile,
      curUser,
    });
  };

  return (
    <TouchableOpacity
      onPress={() =>
        isSelected
          ? setSelectedChat(prev => prev.filter(id => id !== chat._id))
          : OpenChat()
      }
      onLongPress={onLongPress}
      style={{
        backgroundColor: isSelected ? '#D3D3D3' : 'transparent',
        padding: 10,
        borderRadius: 10,
        marginVertical: 5,
      }}
      key={index}
      className="p-4 flex flex-row items-start justify-between">
      <View className="flex flex-row items-center gap-[10px]">
        <Image
          source={{uri: chat.partnerProfilePic} || ProfileIcon}
          style={{height: hp('5%'), width: hp('5%')}}
          className="rounded-full object-cover border border-black"
        />
        <View>
          <Text
            style={{fontSize: rf(1.9)}}
            className={'text-defaultText font-semibold'}>
            {chat.partnerName || 'User Name'}
          </Text>
          <Text style={{fontSize: rf(1.5)}} className="text-gray-500">
            {chat.lastMessage || 'Last message of this user'}
          </Text>
          {/* <Text className="text-defaultText">{checkMsg(chat.msg)}</Text> */}
        </View>
      </View>
      <View>
        <Text
          style={{fontSize: rf(1.4)}}
          className={'text-defaultText font-[600] mt-1'}>
          {getRelativeTime(chat?.timestamp || chat?.createdAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
