import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  Image,
  Animated,
  PanResponder,
  StyleSheet,
  Dimensions,
} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import activityIcon from '../../../assets/activityBtn.png';
import LinearGradient from 'react-native-linear-gradient';
import callApi from '../../util/api'; // Import your callApi function
import {getCurUser} from '../../util/getUser';
import {useNavigation} from '@react-navigation/native';
import defaultProfile from '../../../assets/partner1.jpeg';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../navigators/types';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import ProfileIcon from '../../../assets/ProfileIcon.png';

const {width: SCREEN_WIDTH, height} = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH / 3;

type ProfileCardScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ProfileCard'
>;
type OtherProfileScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'OtherProfile'
>;

export default function ProfileCard({key, partn, last}: any) {
  const navigation = useNavigation<OtherProfileScreenNavigationProp>();
  const [partner, setPartner] = useState<any>(null);
  const [curImg, setCurImg] = useState(0);
  const [curUser, setCurUser] = useState(getCurUser());
  const [popupText, setPopupText] = useState('');
  const [cardHt, setCardHt] = useState(77);

  useEffect(() => {
    if (cardHt === 77) setCardHt(76);
    else setCardHt(77);
  }, []);

  const position = useRef(new Animated.ValueXY()).current;

  useEffect(() => {
    const getPartnerProfile = async () => {
      console.log(partn);
      try {
        const response = await callApi(
          '/profile/fetch/id',
          {profileID: partn},
          'POST',
        );
        if (response?.statusCode === 200) {
          setPartner(response?.data);
          // console.log(partner, 'partner');
        }
      } catch (error) {
        console.error('Error making API request:', error);
        throw error;
      }
    };

    getPartnerProfile();
  }, [partn]);

  useEffect(() => {
    const getCurrentUser = () => {
      const user = getCurUser();
      setCurUser(user);
    };
    getCurrentUser();
  }, []);

  useEffect(() => {
    if (partner && partner?.userPhotos && partner.userPhotos.length > 0) {
      const intervalId = setInterval(() => {
        setCurImg(prev => (prev + 1) % partner.userPhotos.length);
      }, 4000);
      return () => clearInterval(intervalId);
    }
  }, [partner]);

  function getAge(dob: Date) {
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    const dayDifference = today.getDate() - birthDate.getDate();

    if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
      age--;
    }
    return age;
  }

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event(
        [null, {dx: position.x, dy: position.y}],
        {
          useNativeDriver: false,
        },
      ),
      onPanResponderRelease: (e, gestureState) => {
        if (gestureState.dx > SWIPE_THRESHOLD) {
          likeProfile();
        } else if (gestureState.dx < -SWIPE_THRESHOLD) {
          dislikeProfile();
        } else {
          resetPosition();
        }
      },
    }),
  ).current;
  const resetPosition = () => {
    Animated.spring(position, {
      toValue: {x: 0, y: 0},
      useNativeDriver: false,
    }).start();
  };

  const showPopup = (text: string) => {
    setPopupText(text);
    setTimeout(() => setPopupText(''), 1000);
  };

  const likeProfile = async () => {
    showPopup('Liked');
    console.log(partn);
    if (!curUser?._j?.profileID || !partn) {
      console.error('Missing required IDs:', {
        profileId: curUser?._j?.profileID,
        targetUserId: partner?._id,
      });
      return;
    }
    const payload = {
      profileID: curUser?._j?.profileID, // Pass the logged-in user's ID here
      targetUserId: partn, // The ID of the profile being liked
      action: 'like',
    };
    try {
      const result = await callApi('/swipe/like_dislike', payload, 'POST');
      if (result && result.statusCode === 200) {
        console.log('Profile liked successfully:', result);
      } else {
        console.error('Unexpected status code or response:', result);
      }
    } catch (error) {
      console.error('Error liking profile:', error);
    } finally {
      resetPosition();
    }
  };

  const dislikeProfile = async () => {
    showPopup('Disliked');
    const payload = {
      profileId: curUser?._j?.profileID,
      targetUserId: partn,
      action: 'dislike',
    };

    try {
      const result = await callApi('/swipe/like_dislike', payload, 'POST');
      if (result.ok) {
        console.log('Profile disliked successfully:', result);
      }
    } catch (error) {
      console.error('Error disliking profile:', error);
    } finally {
      resetPosition();
    }
  };

  const navigateToOtherProfile = () => {
    navigation.navigate('OtherProfile', {profileId: partn});
  };
  

  return (
    <View className='border h-[40vh] w-[80vw]' key={key} style={{marginBottom: hp('14%')}}>
      {popupText ? (
        <View style={styles.popupContainer}>
          <Text style={styles.popupText}>{popupText}</Text>
        </View>
      ) : null}
      {partner && partner._id !== curUser?._j?.profileID && (
        <Animated.View
          {...panResponder.panHandlers}
          style={[position.getLayout(), styles.cardContainer]}>
          <View
            onPress={() =>
              setCurImg(prev => (prev + 1) % partner.userPhotos.length)
            }
            style={styles.card}>
            <ImageBackground
              className="w-full h-full bg-gray-300"
              source={{uri: partner?.userPhotos[curImg]?.url}}
              resizeMode="cover">
              <View className="flex-1 flex-col justify-between">
                <View className="p-4 flex flex-row justify-around">
                  {partner.userPhotos.map((img: any, index: any) => (
                    <View
                      key={index}
                      className={`h-[10px] rounded-full transition-all ${
                        curImg === index ? 'bg-blueText' : 'bg-[#ffffff75]'
                      }`}
                      style={{
                        width: `${
                          100 / Math.min(partner.userPhotos.length, 6) - 2
                        }%`,
                      }}></View>
                  ))}
                </View>
                <TouchableOpacity
                  style={{bottom: hp('20%')}}
                  className="LIKE_PROFILE absolute right-3 z-[5]"
                  onPress={likeProfile}>
                  <View
                    style={{
                      height: hp('5%'),
                      width: hp('5%'),
                      padding: hp('3.7%'),
                    }}
                    className="rounded-full bg-[#ffffff] flex items-center justify-center">
                    <Image className="object-contain" source={activityIcon} />
                  </View>
                </TouchableOpacity>
                <LinearGradient
                  className="h-[25%] justify-center px-4"
                  colors={['#000000', 'transparent']}
                  start={{x: 0, y: 1}}
                  end={{x: 0, y: 0}}>
                  <TouchableOpacity
                    className="flex flex-row items-center gap-2"
                    onPress={navigateToOtherProfile}>
                    <Image
                      style={{height: hp('6%'), width: hp('6%')}}
                      className="rounded-full"
                      source={
                        partner?.userPhotos[1]?.url
                          ? {uri: partner?.userPhotos[1]?.url}
                          : ProfileIcon
                      }
                      // source={{ uri: partner?.userPhotos[1]?.url }}
                    />
                    <View className="flex flex-row gap-[1rem]">
                      <View>
                        <Text
                          style={{fontSize: rf(2.1)}}
                          className="font-bold  text-white">
                          {partner?.username || 'No Name'}
                        </Text>
                        <Text
                          style={{fontSize: rf(1.8)}}
                          className="text-white">
                          {partner?.city || 'User Location'}
                        </Text>
                      </View>
                      <Text
                        style={{fontSize: rf(2.1)}}
                        className="font-bold text-white mx-2">
                        |
                      </Text>
                      <Text
                        style={{fontSize: rf(2.1)}}
                        className="font-bold text-white">
                        {getAge(partner.dob) || 'No Age'}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  <View className="flex flex-col gap-2 mt-2">
                    <Text style={{fontSize: rf(1.6)}} className="text-inputBg2">
                      {partner?.bio?.length > 100
                        ? `${partner?.bio?.slice(0, 97)}...`
                        : partner?.bio}
                    </Text>
                  </View>
                </LinearGradient>
              </View>
            </ImageBackground>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    marginHorizontal: 'auto',
    overflow: 'hidden',
    borderRadius: 20,
    width: '95%',
    // borderWidth: 1,
    height: height * 0.78,
  },
  cardContainer: {
    width: '95%',
    borderRadius: 20,
    alignSelf: 'center',
    overflow: 'hidden',
  },
  popupContainer: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    zIndex: 1000,
    alignItems: 'center',
  },
  popupText: {
    backgroundColor: '#000',
    color: '#fff',
    padding: 10,
    borderRadius: 5,
  },
});
