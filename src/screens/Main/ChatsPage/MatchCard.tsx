import {View, Text, TouchableOpacity, Image} from 'react-native';
import React, {useEffect} from 'react';
import callApi from '../../../util/api';
import userIcon from '../../../../assets/userIcon.jpeg';
import {useNavigation} from '@react-navigation/native';

export default function MatchCard({index, match}: any) {
  const navigation = useNavigation();
  const [curProfile, setCurProfile] = React.useState<any>({});

  console.log('this is', match?.recieverID);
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
  const createChat = async () => {
    console.log('ds', match?.senderID);
    try {
      const response = await callApi(
        '/chat/oneOnone',
        {
          receiverProfileID: match?.recieverID,
          userProfileID: match?.senderID,
        },
        'POST',
      );
      if (response?.statusCode === 201) {
        navigation.navigate('DirectMessagePage', {
          chatId: response.data._id,
          senderID: match.senderID,
          recieverID: match?.partnerProfile?.profileID,
          curProfile: match?.partnerProfile,
        });
      } else {
        console.error('Error creating or retrieving chat:', response.message);
      }
    } catch (error) {
      console.error('Error calling create-or-get chat API:', error);
    }
  };
  return (
    <TouchableOpacity
      onPress={createChat}
      key={index}
      className="p-4 flex flex-row items-center justify-between">
      <View className="flex flex-row items-center gap-[10px]">
        <Image
          source={{uri: match?.partnerProfilePic} || userIcon}
          className="w-[60px] h-[60px] rounded-full object-cover border border-black"
        />
        <View>
          <Text className={`text-defaultText font-bold text-[18px] }`}>
            {match?.partnerProfile?.username || 'No Name'}
          </Text>
        </View>
      </View>
      <View>
        <Text className={'text-defaultText font-[600]'}>
          {getRelativeTime(match?.createdAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
