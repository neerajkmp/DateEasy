import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Animated,
  Alert,
  FlatList,
  BackHandler,
  Dimensions,
  StyleSheet,
} from 'react-native';
import Navbar from '../../../components/Navbar';
import TopBar from '../../../components/MatchPage/TopBar';
import ProfileCard from '../../../components/MatchPage/ProfileCard';
import userIcon from '../../../../assets/AyushProfile.png';
import callApi from '../../../util/api.js';
import {getCurUser} from '../../../util/getUser.js';
import {useNavigationState} from '@react-navigation/native';
import NoMatchFound from '../../../AssetsComponents/General/NoMatchFound.tsx';
import CircularLoader from '../../../components/CircularLoader.tsx';
import getProfile from '../../../util/getProfile.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSharedValue} from 'react-native-reanimated';
import Carousel from 'react-native-reanimated-carousel';
import {renderItem} from '../../../util/render-item.tsx';
import Carausal from '../../Carausal.tsx';
import TinderCard from 'react-tinder-card';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MatchProfileCard from '../../../components/MatchPage/MatchProfileCard.tsx';
import SwipeCards from '../../../components/MatchPage/SwipeCards.tsx';


const {height} = Dimensions.get('window');
const width = height * 0.78;

const MatchPage = ({navigation}: any) => {
  const [partners, setPartners] = useState<any[]>([]);
  const [curProfile, setCurProfile] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const flatListRef = useRef<FlatList<any>>(null);
  const routeIndex = useNavigationState(state => state.index);
  const scrollY = useRef(new Animated.Value(0)).current;
  const scrollOffsetValue = useSharedValue<number>(0);
  const carouselRef = useRef(null);

  // useEffect(() => {
  //   AsyncStorage.removeItem('userData');
  // }, []);
  // console.log("partners => ", partners);

  const onSwipe = (direction) => {
    console.log('You swiped: ' + direction)
  }
  
  const onCardLeftScreen = (myIdentifier) => {
    console.log(myIdentifier + ' left the screen')
  }

  useEffect(() => {
    const backAction = () => {
      if (routeIndex === 0) {
        Alert.alert('Exit App', 'Do you want to exit the app?', [
          {text: 'Cancel', onPress: () => null, style: 'cancel'},
          {text: 'Yes', onPress: () => BackHandler.exitApp()},
        ]);
        return true;
      }
      return false;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [routeIndex]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = await getCurUser();
        const profile = await getProfile(user.profileID);
        setCurProfile(profile);
        if (!user) {
          setError('User not found.');
          return;
        }

        const response = await callApi(
          '/profile/fetch/by-preference',
          {userID: user._id},
          'POST',
        );
        if (response?.data) {
          setPartners(response.data);
          console.log('partner', response.data);
        } else {
          setError('No matches found.');
        }
      } catch (error) {
        console.error('Error fetching partners:', error);
        setError('Error fetching partners.');
      }
    };

    fetchData();
  }, []);

  return (
    <View className="flex-1 bg-white">
      <Navbar
        navigation={navigation}
        userImage={curProfile?.userPhotos?.[0]?.url || null}
      />
      <TopBar profileImg={userIcon} />

      {error ? (
        <View className="flex-1 justify-center items-center pb-[10vh]">
          <NoMatchFound height={hp('30%')} width={wp('80%')} />
        </View>
      ) : partners.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <CircularLoader color="#5108C4" />
        </View>
      ) : (
        // <Animated.FlatList
        //   ref={flatListRef}
        //   data={partners}
        //   keyExtractor={item => item._id.toString()}
        //   renderItem={({item}) => <ProfileCard partn={item.match} />}
        //   pagingEnabled
        //   showsVerticalScrollIndicator={false}
        //   decelerationRate="fast"
        //   snapToAlignment="center"
        //   snapToInterval={height}
        //   onScroll={Animated.event(
        //     [{nativeEvent: {contentOffset: {y: scrollY}}}],
        //     {useNativeDriver: false},
        //   )}
        // />

        // UPDATED TTHING BY DEEPAK
        // <View
        //   id="carousel-component"
        //   dataSet={{kind: 'basic-layouts', name: 'normal'}}>
        //   <Carousel
        //     ref={carouselRef}
        //     loop={false}
        //     width={Dimensions.get('window').width}
        //     height={Dimensions.get('window').height * 0.7}
        //     snapEnabled={true}
        //     pagingEnabled={true}
        //     autoPlay={false}
        //     data={partners}
        //     defaultScrollOffsetValue={scrollOffsetValue}
        //     vertical={true}
        //     style={{width: '100%', height: '100%'}}
        //     onScrollStart={() => console.log('scroll start')}
        //     onScrollEnd={() => console.log('scroll end')}
        //     onSnapToItem={(index: number) =>
        //       console.log('Current index', index)
        //     }
        //     onConfigurePanGesture={(g: {enabled: (arg0: boolean) => any}) => {
        //       'worklet';
        //       g.enabled(false);
        //     }}
        //     renderItem={renderItem({rounded: true})}
        //   />
        // </View>

        <SwipeCards partners={partners}/>
      )}
    </View>
  );
};

export default MatchPage;