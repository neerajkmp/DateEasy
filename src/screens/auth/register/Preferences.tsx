import React, { useEffect, useState, useRef } from 'react';
import { View, Image, Text, ScrollView, TouchableOpacity, Alert, TextInput, Dimensions } from 'react-native';
import { ProgressBar } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import LookingFor from '../../../../assets/LookingForImg.png';
import LocationImage from '../../../../assets/LocationImg.png';

import Textarea from '../../../components/Preferences/TextArea';
import RelationShipPreferenceImage from '../../../../assets/RelationShipPreference.png';
import AboutYourSelfImageComp from '../../../AssetsComponents/AboutYourSelfImageComp.tsx';
import GenderSelector from '../../../components/Preferences/Gender';
// import GenderImage from '../../../../assets/GenderImage.png';
import GenderImageComp from '../../../AssetsComponents/GenderImageComp.tsx';
import HeightSelector from '../../../components/HeightSelector';
import RelationShipPreferences from '../../../components/Preferences/RelationShipPreference';
import BirthDateImg from '../../../../assets/BirthdateImg.png';
import LookingForImageComp from '../../../AssetsComponents/LookingForImageComp.tsx';
import HeightImageComp from '../../../AssetsComponents/HeightImageComp.tsx';
import LocationImageComp from '../../../AssetsComponents/LocationImageComp.tsx';
import OrganizationImageComp from '../../../AssetsComponents/OrganizationImageComp.tsx';
import RelationPreferenceImageComp from '../../../AssetsComponents/RelationPreferenceImageComp.tsx';
import { useToast } from "react-native-toast-notifications";

import BirthDatePage from '../../BirthDatePage';
import BirthDateImageComp from '../../../AssetsComponents/BirthDateImageComp.tsx';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import callApi from '../../../util/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LocationSelector from '../../../components/Preferences/LocationPage';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';


export default function InputForm({ navigation, route }: any) {
  const toast = useToast();
    const scrollViewRef = useRef(null);
  const [userID, setUserID] = useState();
  const [containerHeight, setContainerHeight] = useState(Dimensions.get('window').height); // Default to screen height
  const [containerWidth, setContainerWidth] = useState(Dimensions.get('window').width); // Default to screen height
  const ratioBig = (Dimensions.get('window').height / Dimensions.get('window').width) >= 2;

  useEffect(() => {
    const getCurUser = async () => {
      const user = await AsyncStorage.getItem('userData');
      const parsedUser = user ? JSON.parse(user) : null;
      if (parsedUser) {
        setUserID(parsedUser._id);
        setFormData({ ...formData, userID: parsedUser._id });
      }
    };
    getCurUser();
    console.log(userID);
  }, []);

  const [formData, setFormData] = useState({
    userID: userID,
    profilePic: '',
    dob: '',
    gender: '',
    lookingFor: '',
    height: '',
    location: {
      latitude: "",
      longitude: ""
    },
    city: '',
    bio: '',
    org: '',
    relationshipPreference: '',
  });
  const [currentStep, setCurrentStep] = useState(0);
  const handleSubmit = async () => {
    console.log(formData);
    const {
      userID,
      dob,
      gender,
      lookingFor,
      height,
      bio,
      relationshipPreference,
      org,
      location,
      city
    } = formData;
    if (!userID || !dob || !gender || !lookingFor || !height || !bio || !relationshipPreference || !org) {
      toast.show("All fields are required!", {
          type: "danger",
          placement: "bottom",
          duration: 2000,
          offset: 30,
          animationType: "slide-in",
        });
      return;
    }
    console.log("PAYLOAD: ", formData);
    // return;
    try {
      const result = await callApi('/profile/update', formData, 'POST');
      console.log(result);
      if (result.statusCode === 200) {
        navigation.navigate('SetupEducation', { formData });
      } else {
        toast.show("Something went wrong!", {
          type: "danger",
          placement: "bottom",
          duration: 2000,
          offset: 30,
          animationType: "slide-in",
        });
      }
    } catch (error) {
      console.error(error);
      toast.show("Failed to register. Please try again later.", {
        type: "danger",
        placement: "bottom",
        duration: 2000,
        offset: 30,
        animationType: "slide-in",
      });
    }
  };

  // Step information and form elements
  const info = {
    0: {
      Header: "When's Your Birthday?",
      Description:
        'Your Age Information will be Updated On your Profile Page And will be Publicly displayed On your Dashboard',
      image:  <BirthDateImageComp height={containerHeight*0.3} width={containerWidth*0.8} />,
        inputForm: (
          <BirthDatePage navigation={navigation} formData={formData} setFormData={setFormData} />
        ),
      check: () => {
        if (!formData.dob) {
          toast.show("Please enter your birth date.", {
              type: "danger",
              placement: "bottom",
              duration: 2000,
              offset: 30,
              animationType: "slide-in",
            });
          return false;
        }
        return true;
      },
    },
    1: {
      Header: 'What’s your gender?',
      Description:
        'Your Gender information will be updated on your profile page and this will displayed publicly on your dashboard.',
      image: <GenderImageComp height={containerHeight*0.3} width={containerWidth*0.8} />,
      inputForm: (
        <GenderSelector
          selectedGender={formData.gender}
          setSelectedGender={(value: any) => handleInputChange('gender', value)}
        />
      ),
      check: () => {
        if (!formData.gender) {
          toast.show("Please select your gender.", {
              type: "danger",
              placement: "bottom",
              duration: 2000,
              offset: 30,
              animationType: "slide-in",
            });
          return false;
        }
        return true;
      },
    },
    2: {
      Header: 'Looking For?',
      Description: 'This preference will affect your feed recommendations.',
      image: <LookingForImageComp />,
      inputForm: (
        <GenderSelector
          selectedGender={formData.lookingFor}
          setSelectedGender={(value: any) => handleInputChange('lookingFor', value)}
        />
      ),
      check: () => {
        if (!formData.lookingFor) {
          toast.show("Please select your preference.", {
              type: "danger",
              placement: "bottom",
              duration: 2000,
              offset: 30,
              animationType: "slide-in",
            });
          return false;
        }
        return true;
      },
    },
    3: {
      Header: 'What’s your height?',
      Description: 'Your Height information will be updated on your profile page and this will displayed publicly on your dashboard',
      HeightSelector: null,
      image: <HeightImageComp />,
      inputForm: <HeightSelector
         selectedHeight={formData.height}
         setSelectedHeight={(value: any) => handleInputChange('height', value)}
       />,
      check: () => {
        if (!formData.height) {
          toast.show("Please select your height.", {
              type: "danger",
              placement: "bottom",
              duration: 2000,
              offset: 30,
              animationType: "slide-in",
            });
          return false;
        }
        return true;
      },
    },
    4: {
      Header: 'Tell us a bit about yourself.',
      Description: 'Your bio will be displayed on your dashboard.',
      image: <AboutYourSelfImageComp />,
      inputForm: <Textarea
        text={formData.bio}
        setText={(value: any) => handleInputChange('bio', value)}
      />,
      check: () => {
        if (!formData.bio) {
          toast.show("Please enter your bio.", {
              type: "danger",
              placement: "bottom",
              duration: 2000,
              offset: 30,
              animationType: "slide-in",
            });
          return false;
        }
        return true;
      },
    },
    5: {
      Header: 'Your Native Place',
      Description: 'Share your location to help find nearby matches.',
      image: <LocationImageComp />,
      inputForm: <LocationSelector
        city={formData.city}                                                  
        setCity={(value: any) => handleInputChange('city', value)}
        location={formData.location}
        setLocation={(value: any) => handleInputChange('location', value)}
      />,
      check: () => {
        if (!formData.location) {
          toast.show("Please enter your location.", {
              type: "danger",
              placement: "bottom",
              duration: 2000,
              offset: 30,
              animationType: "slide-in",
            });
          return false;
        }
        return true;
      },
    },
    6: {
      Header: 'Your Relationship Preference',
      Description: "Choose the type of connection you're looking for to help us find the right matches for you.",
      image: <RelationPreferenceImageComp />,
      inputForm: (
        <RelationShipPreferences
          SelectRelationShipPreference={formData.relationshipPreference}
          setSelectRelationShipPreference={(value: any) =>
            handleInputChange('relationshipPreference', value)
          }
        />
      ),
      check: () => {
        if (!formData.relationshipPreference) {
          toast.show("Please select your relationship preference.", {
              type: "danger",
              placement: "bottom",
              duration: 2000,
              offset: 30,
              animationType: "slide-in",
            });
          return false;
        }
        return true;
      },
    },
    7: {
      Header: 'What organization you are in?',
      Description: 'Share your college or company to get common matches!',
      image:  <OrganizationImageComp height={hp('30%')} width={wp('90%')}/>,
      inputForm: <TextInput
         value={formData.org}
         placeholder={"Enter your organization"}
         placeholderTextColor="rgba(0, 0, 0, 0.5)"
         onChangeText={(value: any) => handleInputChange('org', value)}
         className="rounded-xl border border-violet-600 text-defaultText px-4 self-center w-[93vw]"
       />,
      check: () => {
        if (!formData.org) {
          toast.show("Please enter your education details.", {
              type: "danger",
              placement: "bottom",
              duration: 2000,
              offset: 30,
              animationType: "slide-in",
            });
          return false;
        }
        return true;
      },
    },
  };
  const handleInputChange = (key: any, value: any) => {
    setFormData(prevData => ({
      ...prevData,
      [key]: value,
    }));
  };

  const scrollToTop = () => {
      if (scrollViewRef.current) {
        scrollViewRef.current.scrollTo({ y: 0, animated: true });
      }
    };

  const handleNext = () => {
    scrollToTop();
    if (info[currentStep].check()) {
      setCurrentStep(currentStep + 1);
    }
  };
  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const submitForm = async () => {
    console.log('Final form data:', formData);
    try {
      const response = await callApi('/profile/update', formData, 'POST');
      console.log(response);
      if (response.statusCode === 200) {
        console.log('User updated successfully');
        toast.show("Profile completed successfully", {
            type: "success",
            placement: "bottom",
            duration: 2000,
            offset: 30,
            animationType: "slide-in",
          });
      } else {
        toast.show("Update failed, could not complete profile", {
            type: "danger",
            placement: "bottom",
            duration: 2000,
            offset: 30,
            animationType: "slide-in",
          });
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View className="flex-1 flex flex-col justify-between bg-white">
      <View className="z-100">
        <LinearGradient
          colors={['#994ECC', '#5108C4']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1 }}>
          <ProgressBar
            progress={(currentStep + 1) / Object.keys(info).length}
            className="h-3"
          />
        </LinearGradient>
      </View>

      {currentStep > 0 && <TouchableOpacity className="p-4 z-10 absolute" onPress={() => handlePrevious()}>
        <Icon name="chevron-left" color={'#3B3535'} size={45} />
      </TouchableOpacity>}

      <ScrollView ref={scrollViewRef} className="flex-1 mt-3">
        <View style={{ height: 'max-content' }}>
            <View className="mt-20 items-center">
                {info[currentStep]?.image}
            </View>
            <Text
                className="text-defaultText mt-8 mx-10 text-center font-bold"
                style={{ fontSize: rf(3.2)  }}>
              {info[currentStep].Header}
            </Text>
            <Text className="text-center mx-10 mt-8 w-[90%] mx-auto my-3 text-lightGrayText"
                style={{ fontSize: rf(1.8)  }}>
              {info[currentStep].Description}
            </Text>
            {/* Form step input */}
            <View style={{ height: 'max-content'  }}>{info[currentStep].inputForm}</View>
        </View>
      </ScrollView>
      <View className="mb-5 p-4">
        <TouchableOpacity
          className="shadow w-full"
          style={{
            shadowColor: '#7A00E640',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.8,
            shadowRadius: 10,
            elevation: 8,
          }}
          onPress={currentStep < Object.keys(info).length - 1 ? handleNext : handleSubmit}>
          <LinearGradient
            className="rounded-xl"
            colors={['#994ECC', '#5108C4']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}>
            <Text className="p-[10px] text-center text-[#FFFFFF]"
            style={{ fontSize: rf(2.2) }}>
              {currentStep < Object.keys(info).length - 1 ? "Continue" : "Submit"}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

