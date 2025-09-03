import React from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {BiPhotoAlbum} from 'react-icons/bi';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';

import navbarIcon from '../../assets/navbarIcon.png';
import LinearGradient from 'react-native-linear-gradient';
import AmorrIcon from '../AssetsComponents/General/AmorrIcon.tsx';
import ChatIconComp from '../AssetsComponents/NavBarIcons/ChatIconComp.tsx';
import ProfileIconComp from '../AssetsComponents/NavBarIcons/ProfileIconComp.tsx';
import TaskIconComp from '../AssetsComponents/NavBarIcons/TaskIconComp.tsx';
import VibeIconComp from '../AssetsComponents/NavBarIcons/VibeIconComp.tsx';
import {useToast} from 'react-native-toast-notifications';
import ProfileIcon from '../../assets/ProfileIcon.png';

const Navbar = ({navigation, userImage}: {navigation: any; userImage: any}) => {
  console.log('userImage', userImage);
  const toast = useToast();
  const giveToast = () => {
    toast.show('Use of this button is not finalized yet!', {
      type: 'warning',
      placement: 'bottom',
      duration: 2000,
      offset: 30,
      animationType: 'slide-in',
    });
  };
  return (
    <View
      style={{
        height: hp('12%'),
        padding: hp('2%'),
        paddingTop: hp('2%'),
        paddingBottom: hp('2%'),
      }}
      className="bg-transparent z-[10] flex-row justify-between items-center absolute bottom-0">
      <TouchableOpacity
        className="flex flex-row items-center w-[20%] h-[90%]"
        onPress={() => navigation?.navigate('HomeMatchPage')}>
        <AmorrIcon height={'100%'} width={'100%'} />
      </TouchableOpacity>
      <View
        className="bg-[#F9F9F9] px-3 h-[85%] w-[79%] rounded-full flex flex-row items-center justify-around"
        style={{
          shadowColor: '#00000099',
          shadowOffset: {width: 0, height: 0},
          shadowOpacity: 0.9,
          shadowRadius: 5,
          elevation: 10,
        }}>
        <TouchableOpacity onPress={() => navigation.navigate('ChatsPage')}>
          <View className="h-full" style={{width: wp('6.7%')}}>
            <ChatIconComp height={'100%'} width={hp('3%')} />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={giveToast}
          // onPress={() => navigation.navigate('Settings')}
        >
          <View className="h-full" style={{width: wp('6.7%')}}>
            <VibeIconComp height={'100%'} width={hp('3%')} />
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('TaskOverview')}>
          <View className="h-full" style={{width: wp('6.7%')}}>
            <TaskIconComp height={'100%'} width={hp('3%')} />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('PersonalProfile')}>
          <View className="h-[60%]" style={{width: wp('6.5%')}}>
            <Image
              source={userImage ? {uri: userImage} : ProfileIcon}
              style={{
                height: hp('4%'),
                width: hp('4%'),
                resizeMode: 'cover',
                borderRadius: hp('3%'),
              }}
            />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Navbar;
