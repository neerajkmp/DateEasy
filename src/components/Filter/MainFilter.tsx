import {View, ScrollView, Text, Alert} from 'react-native';
import React, {useEffect, useState} from 'react';
import BasicFilter from './BasicFilter';
import AdvancedFilter from './AdvancedFilter';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AuthButton from '../AuthButton';

import {TouchableOpacity} from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import callApi from '../../util/api';
import GradientBackground from '../GradientBackground';
import {useNavigation} from '@react-navigation/native';
import {getCurUser} from '../../util/getUser';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';

export default function Main() {
  const [location, setLocation] = useState<any>();
  const [curUser, setCurUser] = useState();
  const [profile, setProfile] = useState<any>();

  const Navigation = useNavigation();
  const [finalFilterdata, setFinalFilterData] = useState({
    id: '',
    verified: false,
    exceedDistance: false,
    exceedAge: false,
    distance: 5,
    city: profile?.city,
    language: 'English',
    ageRange: {
      min: 18,
      max: 100,
    },
    specInterests: [],
  });

  useEffect(() => {
    const getUser = async () => {
      const user = await getCurUser();
      setCurUser(user);

      setFinalFilterData((prevData: any) => ({
        ...prevData,
        id: curUser?._id,
      }));
    };
    const getUserPreference = async () => {
      const user = await getCurUser();

      try {
        const response = await callApi(
          `/preference/get`,
          {userID: user?._id},
          'POST',
        );
        if (response.statusCode === 200) {
          setFinalFilterData(response.data);
          setFinalFilterData((prevData: any) => ({
            ...prevData,
            distance: response.data?.distance || 10,
            ageRange: {
              min: response.data?.ageRange?.min || 18,
              max: response.data?.ageRange?.max || 25,
            },
            preferredGender: response.data?.preferredGender,
            language: response.data?.language || 'English',
            exceedDistance: response.data?.exceedDistance,
            exceedAge: response.data?.exceedAge,
          }));
        } else {
          console.error('Failed to fetch user preference:', response);
        }
      } catch (error: any) {
        console.error('Error fetching user preference:', error);
      }
    };
    const getProfile = async () => {
      const user = await getCurUser();
      try {
        const response = await callApi(
          `/profile/fetch/id`,
          {profileID: user?.profileID},
          'POST',
        );
        if (response?.statusCode === 200) {
          setProfile(response?.data);
          const loc = await getLocation(
            response.data.location.latitude,
            response.data.location.longitude,
          );
          setLocation(loc);
          setFinalFilterData((prevData: any) => ({
            ...prevData,
            relationshipPreference: response.data.relationshipPreference,
          }));
        } else {
          console.error('Failed to fetch profile:', response);
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };

    getUser();
    // console.log(JSON.stringify(curUser, null, 2))
    getProfile();
    getUserPreference();
  }, []);

  useEffect(() => {
    console.log(location, 'LOCa');
  }, [location]);
  console.log(finalFilterdata);

  useEffect(() => {}, [finalFilterdata]);
  const getLocation = async (lat: any, lon: any) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
        {
          headers: {
            'User-Agent': 'ApnaConsultant v0.2 (support@apnaconsultant.in)',
          },
        },
      );
      const data = await response.json();
      return data?.display_name;
    } catch (error) {
      return null;
    }
  };

  const navigation = useNavigation();
  const applyPreference = async () => {
    try {
      console.log('finalfilterdata', finalFilterdata);
      const Response = await callApi(
        '/preference/update',
        finalFilterdata,
        'POST',
      );
      console.log(Response, 'UPDATED RESPONSE');
      if (Response.statusCode === 200) {
        console.log('Applied preference successfully');
        Alert.alert('Success', 'Preferences applied');
      } else {
        Alert.alert('Error', 'Could not updated the preference');
      }
    } catch (error) {
      console.log(error);
      console.error('Error making API request:', error);
      Alert.alert(
        'Error',
        'An error occurred while updating your preferences.',
      );
    }
  };
  const [viewBasicFilter, setViewBasicFilter] = useState(true);
  const toggleBasicFilter = () => {
    setViewBasicFilter(true);
  };
  const toggleAdvancedFilter = () => {
    setViewBasicFilter(false);
  };

  return (
    <View>
      <ScrollView
        className="bg-white first-letter"
        contentContainerStyle={{flexGrow: 1}}>
        <View className=" -mt-3 h-[160] w-[100vw]">
          <View className="flex-1 mt-7 justify-between flex-row">
            <Icon
              name="chevron-left"
              color="black"
              size={hp('5%')}
              style={{marginLeft: 5}}
              onPress={() => Navigation.goBack()}
            />
            <View>
              <Text
                style={{fontSize: rf(2.2)}}
                className="text-defaultText font-semibold translate-y-2">
                Refine your match
              </Text>
            </View>
            <View className="w-9"></View>
          </View>

          <View className="justify-center gap-3 flex flex-row mb-4">
            <TouchableOpacity
              onPress={toggleBasicFilter}
              className="text-defaultText">
              {/* Linear Gradient for Basic Filters */}
              {viewBasicFilter ? (
                <View className="bg-[#752CC8] px-3 rounded-full">
                  <Text
                    style={{fontSize: rf(1.6)}}
                    className="text-white p-2  font-bold">
                    Basic Filters
                  </Text>
                </View>
              ) : (
                <View className="bg-white px-3 rounded-full">
                  <Text
                    style={{fontSize: rf(1.6)}}
                    className="text-defaultText p-2  font-bold">
                    Basic Filters
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={toggleAdvancedFilter}
              className="text-defaultText">
              {/* Linear Gradient for Basic Filters */}
              {!viewBasicFilter ? (
                <View className="bg-[#752CC8] px-3 rounded-full">
                  <Text
                    style={{fontSize: rf(1.6)}}
                    className="text-white p-2  font-bold">
                    Advanced Filters
                  </Text>
                </View>
              ) : (
                <View className="bg-white px-3 rounded-full">
                  <Text
                    style={{fontSize: rf(1.6)}}
                    className="text-defaultText p-2  font-bold">
                    Advanced Filters
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
        <View className="h-[1px] bg-gray-400 mb-5"></View>

        <View className="flex-1">
          <View className="mt-4 p-2">
            {viewBasicFilter ? (
              <BasicFilter
                finalFilterdata={finalFilterdata}
                setFinalFilterData={setFinalFilterData}
              />
            ) : (
              <AdvancedFilter
                finalFilterdata={finalFilterdata}
                setFinalFilterData={setFinalFilterData}
              />
            )}
          </View>
        </View>
      </ScrollView>
      <View className="bg-white absolute bottom-0 right-0 left-0 pb-4 pt-3">
        <TouchableOpacity
          className="bg-[#752CC8] rounded-2xl mx-3 p-3 "
          onPress={applyPreference}>
          <Text className="text-white font-bold text-center">Apply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
