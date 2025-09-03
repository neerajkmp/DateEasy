import {View, Text, Image, TouchableOpacity} from 'react-native';
import React, {useEffect, useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icon2 from 'react-native-vector-icons/Octicons';
import { useNavigation } from '@react-navigation/native';
import {ScrollView} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import moment from 'moment';

import { 
  format,
  isToday,
  isYesterday,
  isThisWeek,
  isBefore,
  startOfWeek,
  subDays,
} from 'date-fns';

export default function NotificationsPage() {
  const Navigation = useNavigation();
  const [curUser, setCurUser] = useState<any>('Ayush Awasthi');
  const [curCoins, setCurCoins] = useState<any>(208);
  const [likedNotifications, setLikedNotifications] = useState<any>(null);
  const [notifications, setNotifications] = useState<any>([
    {
      userName: 'Ananya Pandey',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      label: 'Ananya completed her task!',
      viewed: false,
      type: "liked", // Added this parameter in notifications to categorize and display them differently on frontend.
      nav: 'ChatsPage',
      time: '2025-01-08T07:12:02.508409',
    },
    {
      userName: 'Ishita Mehrotra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      label: 'Ishita liked your profile!',
      viewed: true,
      type: "liked",
      nav: 'ChatsPage',
      time: '2025-01-07T07:12:02.508409',
    },
    {
      userName: 'Nandini Singh',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      label: 'Nandini sent you a wave! Tap to chat.',
      viewed: false,
      type: 'recieved_match',
      nav: 'ChatsPage',
      time: '2024-10-12T00:01:00+05:30',
    },
    {
      userName: 'Nandini Singh',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      label: 'Nandiniiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii',
      viewed: false,
      type: "others",
      nav: 'ChatsPage',
      time: '2024-10-12T00:01:00+05:30',
    },
    {
      userName: 'Kanishtha Mishra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      label: 'Kanishtha is interested in you!',
      viewed: false,
      type: 'recieved_match',
      nav: 'ChatsPage',
      time: '2024-12-10T17:10:00+05:30',
    },
    {
      userName: 'Ananya Pandey',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      label: 'Ananya sent you a message. Tap to Chat!',
      viewed: false,
      type: "others",
      nav: 'ChatsPage',
      time: '2024-12-12T00:01:00+05:30',
    },
    {
      userName: 'Ishita Mehrotra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      label: 'Ishita commented on your profile.',
      viewed: true,
      type: 'recieved_match',
      nav: 'ChatsPage',
      time: '2024-12-10T00:01:00+05:30',
    },
    {
      userName: 'Nandini Singh',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      label: 'Nandini liked your photo!',
      viewed: false,
      type: "liked",
      nav: 'ChatsPage',
      time: '2024-12-31T07:26:57.770629',
    },
    {
      userName: 'Kanishtha Mishra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      label: 'Kanishtha sent a message. Tap to Chat',
      viewed: false,
      type: "others",
      nav: 'ChatsPage',
      time: '2024-09-08T00:01:00+05:30',
    },
  ]);

  useEffect(()=>{
    sortNotifications();
    if( likedNotifications == null )
      getLikedNotifications();
  },[]);

  const sortNotifications = () => {
    const sortedNotifications = [...notifications].sort((a, b) => {
      const timeA = new Date(a.time).getTime();
      const timeB = new Date(b.time).getTime();
      return timeB - timeA;
    });
    setNotifications(sortedNotifications);
  };
  const getTimeOld = (notification: any) => {
      const notificationTime = moment(notification.time);
      const now = moment();
  
      const diffInMinutes = now.diff(notificationTime, 'minutes');
      const diffInHours = now.diff(notificationTime, 'hours');
      const diffInDays = now.diff(notificationTime, 'days');
      const diffInMonths = now.diff(notificationTime, 'months');
      const diffInYears = now.diff(notificationTime, 'years');
  
      let timeOld = '';
      if (diffInMinutes < 60) {
        timeOld = `${diffInMinutes} min`;
      } else if (diffInHours < 24) {
        timeOld = `${diffInHours} hour`;
      } else if (diffInDays < 30) {
        timeOld = `${diffInDays} day`;
      } else if (diffInMonths < 12) {
        timeOld = `${diffInMonths} month`;
      } else {
        timeOld = `${diffInYears} year`;
      }
  
      return timeOld;
  };
  const getLikedNotifications =() => {
    let likedNotif = [];
    for( let i=0 ; i<notifications.length ; i++ )
      if( notifications[i].type=="liked" )
        likedNotif.push({image: notifications[i].image});
    setLikedNotifications(likedNotif);
  };
  function isDateForThisWeek(dateString) {
    const inputDate = new Date(dateString); // Convert input to Date object
    const now = new Date();
  
    // Get the start of this week (Monday)
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay() + 1); // Set to this week's Monday
    startOfWeek.setHours(0, 0, 0, 0); // Reset time
  
    // Get the end of this week (Sunday)
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6); // Set to this week's Sunday
    endOfWeek.setHours(23, 59, 59, 999); // Max time
  
    // Check if the input date falls within the current week
    return inputDate >= startOfWeek && inputDate <= endOfWeek;
  }
  function isDateForLastWeek(dateString) {
    const inputDate = new Date(dateString); // Convert input to Date object
    const now = new Date();
  
    // Get the start of this week (Monday)
    const startOfThisWeek = new Date(now);
    startOfThisWeek.setDate(now.getDate() - now.getDay() + 1); // Set to this week's Monday
    startOfThisWeek.setHours(0, 0, 0, 0); // Reset time
  
    // Get the start of last week (Monday)
    const startOfLastWeek = new Date(startOfThisWeek);
    startOfLastWeek.setDate(startOfLastWeek.getDate() - 7);
  
    // Get the end of last week (Sunday)
    const endOfLastWeek = new Date(startOfThisWeek);
    endOfLastWeek.setDate(startOfThisWeek.getDate() - 1);
    endOfLastWeek.setHours(23, 59, 59, 999); // Max time
  
    // Check if the input date falls within last week
    return inputDate >= startOfLastWeek && inputDate <= endOfLastWeek;
  }
  function isDateOlderThanLastWeek(dateString) {
    const inputDate = new Date(dateString); // Convert input to Date object
    const now = new Date();
  
    // Get the start of this week (Monday)
    const startOfThisWeek = new Date(now);
    startOfThisWeek.setDate(now.getDate() - now.getDay() + 1); // Set to this week's Monday
    startOfThisWeek.setHours(0, 0, 0, 0); // Reset time
  
    // Get the start of last week (Monday)
    const startOfLastWeek = new Date(startOfThisWeek);
    startOfLastWeek.setDate(startOfLastWeek.getDate() - 7);
  
    // Check if the input date is older than the start of last week
    return inputDate < startOfLastWeek;
  }

  return (
    <View className="flex-1 bg-white">
      {/* <Navbar /> */}
      <View className="pt-6 pb-2 mb-2 justify-between flex-row items-center bg-white">
        <View className=" flex-row items-center">
          <Icon
            name="chevron-left"
            color="black"
            size={hp('4%')}
            style={{marginHorizontal: wp('2%')}}
            onPress={() => Navigation.goBack()}
          />
          <Text
            className="text-defaultText font-semibold m-0"
            style={{ fontSize: rf(2.2) }}>
            Notifications
          </Text>
        </View>
        <Icon
            name="error"
            color="black"
            size={hp('3%')}
            style={{marginRight: 18}}
          />
      </View>

      

      {/* Notifications */}
      <ScrollView className="">
        { likedNotifications && likedNotifications.length > 0 &&
          <>
            <View className="border-b border-gray-300 pb-2 px-4">
              <Text 
                style={{ fontSize: rf(1.8) }}
                className="font-semibold text-black"
                >Liked You</Text>
            </View>
            <ScrollView horizontal className="px-4">
              { likedNotifications.map((notification, index)=>(
                <View
                  style={{ 
                    height: hp('16%'), 
                    width: wp('20%'),
                    marginTop: hp('2%'),
                    marginRight: index==likedNotifications.length-1 ? 0 : wp('2%'),
                  }}
                >
                  <Image 
                    source={{ uri: notification.image }} 
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      resizeMode: 'cover',
                      borderRadius: 12,
                    }}
                  />
                </View>
              ))}
            </ScrollView>
          </>
        }
        { notifications && notifications.length > 0 && 
          <View className="py-[2vh]">
            {notifications 
              && notifications.length > 0 
              && notifications.map((notification, index) => (
                <>
                  { index == 0 &&
                    isDateForThisWeek(notification.time) && 
                  <View className="border-b border-gray-300 pb-2 my-2 px-4">
                      <Text 
                        style={{ fontSize: rf(1.8) }}
                        className="font-semibold text-black"
                        >This Week</Text>
                  </View>}
                  { index != 0 &&
                    isDateForThisWeek(notifications[index-1].time) &&
                    isDateForLastWeek(notification.time) && 
                  <View className="border-b border-gray-300 pb-2 my-2 px-4">
                      <Text 
                        style={{ fontSize: rf(1.8) }}
                        className="font-semibold text-black"
                        >Last Week</Text>
                  </View>}
                  { index != 0 &&
                    (isDateForThisWeek(notifications[index-1].time) ||
                     isDateForLastWeek(notifications[index-1].time)) &&
                    isDateOlderThanLastWeek(notification.time) && 
                  <View className="border-b border-gray-300 pb-2 my-2 px-4">
                      <Text 
                        style={{ fontSize: rf(1.8) }}
                        className="font-semibold text-black"
                        >Older</Text>
                  </View>}
                  {<View 
                    key={index} // Add a unique key
                    className={`${ notification.type=="recieved_match" ? "bg-[#FF738366]" : "bg-[#FFFFFF]"} 
                      h-[8vh] w-full flex-row items-center justify-between mb-[1px]`}
                    style={{ 
                      paddingLeft: notification.type=="recieved_match" ? hp('1%') : hp('3%'),
                      paddingRight: hp('1%'),
                    }}
                  >
                    { notification.type=="recieved_match" && <Icon
                      name="circle"
                      color="black"
                      size={hp('1%')}
                    />}
                    <TouchableOpacity 
                      onPress={() => Navigation.navigate(notification.nav)}
                      className="flex w-[10%] object-contain h-full justify-center items-start"
                    >
                      <Image
                        source={{ uri: notification.image }}
                        style={{ width: wp('9%'), height: wp('9%'), resizeMode: 'cover' }}
                        className="rounded-full mr-[2vw]"
                      />
                    </TouchableOpacity>
                    <TouchableOpacity 
                      onPress={() => Navigation.navigate(notification.nav)}
                      className="w-[65%] h-full justify-center items-start"
                    >
                      <Text
                        style={{ fontSize: rf(1.6) }}
                        className="text-defaultText flex-wrap"
                      >
                        {notification.label}
                      </Text>
                    </TouchableOpacity>
                    <View 
                      className="w-[15%] flex-col justify-around items-center"
                    >
                      {notification.time && (
                        <Text 
                          style={{ fontSize: rf(1.4) }} 
                          className="text-defaultText flex-wrap text-center"
                        >{getTimeOld(notification)}
                        </Text>
                      )}
                      <Icon name="more-horiz" size={hp('2.2%')} color="#000" />
                    </View>
                  </View>}
                </>
              ))}
          </View>
        }
        { notifications && notifications.length == 0 && 
          <View
            style={{ height: hp('50%'), width: wp('95%') }}
            className="flex justify-center items-center"
          >
            <Text 
                style={{ fontSize: rf(2) }}
                className="font-semibold text-gray-500"
                >No Notifications for you !</Text>
          </View>
        }
        { notifications==null && 
          <View
            style={{ height: hp('50%'), width: wp('95%') }}
            className="flex justify-center items-center"
          >
            <Text 
                style={{ fontSize: rf(2) }}
                className="font-semibold text-gray-500"
                >Loading !</Text>
          </View>
        }
      </ScrollView>
    </View>
  );
}
