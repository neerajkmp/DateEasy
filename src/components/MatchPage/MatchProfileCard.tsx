import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import { ImageBackground } from 'react-native';
import callApi from '../../util/api';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from 'react-native-responsive-screen';

export default function MatchProfileCard({partnerProfileID}: any) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [profileData, setProfileData] = useState<any>();

    console.log("profileData => ",profileData);
    useEffect(() => {
        const getPartnerProfile = async () => {
          console.log(partnerProfileID);
          try {
            const response = await callApi(
              '/profile/fetch/id',
              {profileID: partnerProfileID},
              'POST',
            );
            console.log("response => ", response);
            if (response?.statusCode === 200) {
                setProfileData(response?.data);
                setIsLoaded(true);
            }
          } catch (error) {
            console.error('Error making API request:', error);
            throw error;
          }
        };
    
        getPartnerProfile();
    }, [partnerProfileID]);

    if (!isLoaded) {
        return null;
    }
    else 
    return (
        <ImageBackground 
            source={{uri: profileData?.userPhotos[0].url}} 
            className="w-40 h-40"
            style={{ height: hp("70%"), width: wp("80%") }}
            resizeMode="cover">
            <Text className="text-gray-500">MatchProfileCard = {partnerProfileID}</Text>
        </ImageBackground>
    )
}