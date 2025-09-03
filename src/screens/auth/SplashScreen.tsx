import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Animated,
  Text,
  ScrollView,
  Image,
  SafeAreaView,
  StyleSheet,
  Dimensions,
  Alert,
} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import callApi from '../../util/api';
import {getCurUser} from '../../util/getUser';
import LinearGradient from 'react-native-linear-gradient';
import AuthButton from '../../components/AuthButton';
import CircularLoader from '../../components/CircularLoader.tsx';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import InfiniteImageFlow from '../../components/InfiniteImageFlow.tsx';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const SplashScreen = ({ navigation }: any) => {
  const { top, bottom } = useSafeAreaInsets();
  const windowHeight = Dimensions.get('window').height;
  const [startButtonVisible, setStartButtonVisible] = useState(false);

  useEffect(() => {
    const checkUserStatus = async () => {
      try {
        const user = await getCurUser();
        if (!user || user === 'nan') {
          console.log('User not found or invalid, redirecting to AuthStack');
          setStartButtonVisible(true);
          return;
        } else {
          const {_id} = user;
        //  AsyncStorage.removeItem('userData');
          Geolocation.getCurrentPosition(
            async position => {
              const {latitude, longitude} = position.coords;
              console.log('Retrieved position:', {latitude, longitude});

              try {
                const response = await callApi(
                  '/profile/update/location',
                  {userID: _id, latitude, longitude},
                  'POST'
                );

                console.log('Location update response:', response);

                if (response?.hasMovedExtensively) {
                  Alert.alert(
                    'Location Update',
                    'You may see different matches due to changes in your region.',
                    [
                      {
                        text: 'OK',
                        onPress: () => navigation.replace('MainStack'),
                      },
                    ],
                  );
                } else {
                  console.log('Navigation to MainStack');
                  navigation.replace('MainStack');
                }
              } catch (error) {
                console.error('Error updating location:', error);
                navigation.replace('MainStack');
              }
            },
            error => {
              console.error('Error getting current position:', error);
              navigation.replace('MainStack');
            },
            {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
          );
        }
      } catch (error) {
        console.error('Error resolving user data or making API call:', error);
        navigation.replace('AuthStack'); 
      }
    };
    checkUserStatus();
  }, []);
  const handleGetStarted = async () => {
    navigation.replace('AuthStack');
  };

  return (
    <View className="flex-1 bg-white">
      <View className="h-full justify-between">
        <View>
          <View className="flex flex-row px-2" style={{height: hp('50%')}}>
            <InfiniteImageFlow col={1} />
            <InfiniteImageFlow col={2} />
            <InfiniteImageFlow col={3} />
            <InfiniteImageFlow col={4} />
          </View>

          <LinearGradient
            className="h-40 w-full -mt-40 z-10"
            colors={['#FFFFFF00', '#FFFFFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}>
          </LinearGradient>
        </View>


        <View>
          <View className="justify-end"
            style={{
              marginBottom: hp('3%'),
              marginLeft: hp('4%'),
              marginRight: hp('4%'),
            }}>
            <View>
              <Text className="text-defaultText font-black" style={{ fontSize: rf(4.2) }}>Embrace</Text>
              <Text className="text-defaultText font-black" style={{ fontSize: rf(4.2) }}>fresh romance</Text>
              <Text className="text-defaultText font-black" style={{ fontSize: rf(4.2) }}>bloom.</Text>
              <Text className="text-lightGrayText w-[90%]" style={{ fontSize: rf(1.8), marginTop: hp('1') }}>
                Weaving timeless romance into every meeting,
                embracing love's journey with a modern flair.
              </Text>
            </View>
            {startButtonVisible && <View className="w-full" style={{ marginTop: hp('4') }}>
              <AuthButton
                btnLabel={'Get Started'}
                navTo=""
                onPress={handleGetStarted}
              />
            </View>}
            {!startButtonVisible && <View className="w-full" style={{ height: hp('6%'), marginTop: hp('4') }}>
              <CircularLoader size={35} color={"#05050599"} />
            </View>}
          </View>
        </View>
      </View>
    </View>
  );
};

export default SplashScreen;
