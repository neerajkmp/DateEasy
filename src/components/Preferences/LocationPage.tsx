import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  PermissionsAndroid,
  Platform,
  ActivityIndicator,
} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import InputField from '../InputField';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useToast } from "react-native-toast-notifications";

type Location = {
  latitude: number;
  longitude: number;
};

interface LocationSelectorProps {
  location: Location | null;
  setLocation: (location: Location) => void;
  city: string;
  setCity: (city: string) => void;
}

const LocationSelector: React.FC<LocationSelectorProps> = ({
  location,
  setLocation,
  city,
  setCity,
}) => {
  const [accessGranted, setAccessGranted] = useState(false);
  const toast = useToast();

  useEffect(() => {
    requestLocationPermission();
  }, []);

  // Function to request location permissions
  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Location permission granted');
          setAccessGranted(true);
          getCurrentLocation();
        } else {
          console.log('Location permission denied');
          toast.show("Permission Denied ! \n Location access is required to fetch your current position.", {
            type: "danger",
            placement: "bottom",
            duration: 2000,
            offset: 30,
            animationType: "slide-in",
          });
        }
      } catch (err) {
        console.warn(err);
      }
    } else {
      // For iOS, use react-native-permissions to handle permissions
      const status = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
      if (status !== RESULTS.GRANTED) {
        const response = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
        if (response === RESULTS.GRANTED) {
          getCurrentLocation();
        } else {
          toast.show("Permission Denied ! \n Location access is required to fetch your current position.", {
              type: "danger",
              placement: "bottom",
              duration: 2000,
              offset: 30,
              animationType: "slide-in",
            });
        }
      } else {
        getCurrentLocation();
      }
    }
  };

  // Function to get current location
  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });
        console.log('Current Location:', latitude, longitude);
      },
      error => {
        console.error(error);
        toast.show("Failed to get current location. Please try again.", {
            type: "danger",
            placement: "bottom",
            duration: 2000,
            offset: 30,
            animationType: "slide-in",
          });
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
    );
  };

  // Function to handle manual city input
  const handleCityInput = () => {
    if (city.trim() !== '') {
      console.log('Entered City:', city);
    } else {
      toast.show("lease enter a valid city name..", {
          type: "normal",
          placement: "bottom",
          duration: 2000,
          offset: 30,
          animationType: "slide-in",
        });
    }
  };

  return (
    <View style={{ flex: 1, padding: 10 }}>

      <TextInput
        value={city}
        placeholder={"Enter the city you are from"}
        placeholderTextColor="rgba(0, 0, 0, 0.5)"
        onChangeText={(value: any) => setCity(value)}
        className="rounded-xl border border-violet-600 text-defaultText px-4"
      />

      {location ? (
        null
      ) : (
        <ActivityIndicator
          size="large"
          color="#8A2BE2"
          style={{ marginTop: 20 }}
        />
      )}
  { !accessGranted && <View
  style={{ width: 'max-content'  }}
    onPress={requestLocationPermission}
    className="text-black flex-row rounded-full m-auto mt-10 py-2 px-3 bg-[#994ECC] justify-center items-center">
    <Icon name="map-marker" color={'#FFF'} size={wp('5%')} />
    <Text
        style={{ fontSize: rf(2)  }}
        className="text-white font-semibold">Grant Location Access</Text>
    </View>}
    </View>
  );
};

export default LocationSelector;
