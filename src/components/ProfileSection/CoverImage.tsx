import React, {useState, useEffect} from 'react';
import {Image, View, TouchableOpacity, Alert} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import Svg, {Path, Defs, LinearGradient, Stop} from 'react-native-svg';
import AyushProfile from '../../../assets/AyushProfile.png'; // Default profile image
import {useNavigation} from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import axios from 'axios';
import ImageCropPicker from 'react-native-image-crop-picker';
import { getCurUser } from '../../util/getUser';

export default function ({coverImage, editable, finalData, setFinalData}: any) {
  const navigation = useNavigation();
  const [profilePic, setProfilePic] = useState(finalData?.profilePic);
  const [curUser, setCurUser] = useState<any>();
  const [userID, setUserID] = useState<any>();
  useEffect(() => {
    if (finalData?.profilePic) {
      setProfilePic(finalData?.profilePic);
    }
  }, [finalData]);
  useEffect(() => {
    const getUser = async () => {
      const user = await getCurUser();
      setCurUser(user);
      setUserID(user._id);
    };
    getUser();
  }, []);
 

  return (
    <View style={{ height: hp('35%'), width: wp('100%'), zIndex: 1 }}>
        <Image
          className={`w-full object-center ${
            navigation.getState()?.routes[
              navigation.getState()?.routes.length - 1
            ]?.name === 'OtherProfile'
              ? 'rounded-none'
              : 'rounded-none'
          } h-full`}
          source={{uri: coverImage}}
        />
      <Svg
        height="100"
        width="100%"
        viewBox="0 0 1440 200"
        className="absolute bottom-0">
        <Defs>
          <LinearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="100%" stopColor="#fff" stopOpacity="1" />
            <Stop offset="100%" stopColor="#fff" stopOpacity="1" />
            <Stop offset="100%" stopColor="#fff" stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Path
          fill="url(#gradient)"
          d="M0,224 C480,10 720,600 960,224 C1200,300 1440,32 1440,10 L1440,320 L0,320 Z"
        />
      </Svg>
    </View>
  );
}
