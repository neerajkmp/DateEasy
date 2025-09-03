import React, { useEffect, useState } from "react";
import { View, Image, StyleSheet, Dimensions, ImageBackground, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  runOnJS,
} from "react-native-reanimated";
import { GestureDetector, Gesture } from "react-native-gesture-handler";
import callApi from "../../util/api";
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import LikeIconComp from "../../AssetsComponents/LikeIconComp";

const { width, height } = Dimensions.get("window");

const SwipeCards = ({partners}: any) => {
  const [cards, setCards] = useState<any>(null);

  useEffect(() => {
    if( !cards || cards.length<=0 )
        getProfilesData();
  }, [partners]);

  const getProfilesData = async () => {
    if (partners && partners.length > 0) {
        var tempProfiles = [];
        for( var i = 0; i < partners.length; i++ ) {
            const profileID = partners[i].match;
            const res = await getPartnerProfile(profileID);
            console.log(res);
            tempProfiles.push(res);
        }
        setCards(tempProfiles);
    }
  };

  const getPartnerProfile = async (profileID: any) => {
    try {
      const response = await callApi(
        '/profile/fetch/id',
        {profileID: profileID},
        'POST',
      );
      return response?.data;
    } catch (error) {
      console.error('Error making API request:', error);
      throw error;
    }
  };

  const handleSwipe = (id, direction) => {
    console.log(`Card ${id} swiped ${direction}`);
    setCards((prev) => prev.filter((c) => c.id !== id));
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#FFFFFF",
      marginBottom: hp("10%")
    }
  });

  return (
    <View style={styles.container}>
      { cards && cards.length > 0 && cards.map((card, index) => (
        <Card
            key={card._id}
            card={card}
            isFront={index === cards.length - 1}
            onSwipe={(direction) => handleSwipe(card._id, direction)}
        />
      ))}
    </View>
  );
};




const Card = ({ card, isFront, onSwipe }: any) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const rotateZ = useSharedValue(0);
  const opacity = useSharedValue(1);
  const [image, setImage] = useState<any>(card?.userPhotos[0]?.url);
  const [bgColor, setBgColor] = useState<any>("white");
  const [swipingRight, setSwipingRight] = useState<any>(false);
  const [swipingLeft, setSwipingLeft] = useState<any>(false);
  const [swipingUp, setSwipingUp] = useState<any>(false);

  useEffect(() => {
    var index = 0;
    const interval = setInterval(() => {
      index = index + 1;
      if( index >= card?.userPhotos?.length ) 
        index = 0;
      setImage(card?.userPhotos[index]?.url);
    }, 2000);

    return () => clearInterval(interval);
  }, []);



  function getAgeFromDOB(dobString: any) {
    const dob = new Date(dobString);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    if (
        today.getMonth() < dob.getMonth() || 
        (today.getMonth() === dob.getMonth() && today.getDate() < dob.getDate())
    ) { age--; }
    return age.toString(); // Return as string
  }


  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotateZ: `${rotateZ.value}deg` },
    ],
    opacity: opacity.value,
  }));


  const swipeGesture = Gesture.Pan()
  .onUpdate((event) => {
    translateX.value = event.translationX;
    translateY.value = event.translationY;
    rotateZ.value = interpolate(event.translationX, [-150, 150], [-18, 18]);
    opacity.value = interpolate(event.translationY, [-height*2 / 8, 0, height*2 / 8], [0, 1, 0]);

    // ✅ Change color dynamically while dragging
    if (event.translationX > 10) {
      runOnJS(setBgColor)("green");
    } else if (event.translationX < -10) {
      runOnJS(setBgColor)("red");
    } else {
      runOnJS(setBgColor)("white");
    }
  })
  .onEnd((event) => {
    let direction = null;

    // Determine swipe direction
    if (event.translationX > 100) {
      direction = "right";
    } else if (event.translationX < -100) {
      direction = "left";
    } else if (event.translationY < -100) {
      direction = "up";
    }

    if (direction) {
      if (direction === "right" || direction === "left") {
        translateX.value = withSpring(direction === "right" ? width : -width, {}, () => {
          runOnJS(onSwipe)(direction);
        });

        opacity.value = withSpring(0); // Hide card smoothly

      } else if (direction === "up") {
        translateY.value = withSpring(-height, {}, () => {
          runOnJS(onSwipe)(direction);
        });

        opacity.value = withSpring(0); // Hide card smoothly
      }
    } else {
      // Reset position if swipe is weak
      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
      rotateZ.value = withSpring(0);
      opacity.value = withSpring(1);
    }

    runOnJS(setBgColor)("white"); // ✅ Reset background color after swipe ends
  });



  const styles = StyleSheet.create({
    card: {
      position: "absolute",
      width: wp("90%"),
      height: hp("75%"),
      borderRadius: 15,
      backgroundColor: bgColor,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 5,
      justifyContent: "center",
      alignItems: "center",
      overflow: "hidden",
    },
    image: {
      width: "100%",
      height: "100%",
      borderRadius: 15,
    },
    titleText: {
      fontSize: rf(2),
      fontWeight: "bold",
      marginRight: wp("2%"),
      color: "#FFFFFF"
    },
    locationText: {
      fontSize: rf(1.6),
      fontWeight: "bold",
      marginLeft: wp("2%"),
      color: "#FFFFFF"
    },
    bioText: {
      fontSize: rf(1.6),
      marginLeft: wp("2%"),
      color: "#FFFFFF"
    },
  });

  return (
    <GestureDetector gesture={swipeGesture}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <ImageBackground 
            source={{uri: image}}
            className="h-full w-full justify-between"
        >
            <View
                className="flex-row justify-around items-center mt-2"
                >
                {Array.from({ length: card?.userPhotos?.length }).map((_, index) => (
                    <View key={index} 
                        style={{ 
                            width: wp("80%")/card?.userPhotos?.length,
                            backgroundColor: image==card?.userPhotos[index].url ? "#994ECC" : "#FFFFFF80",
                        }}
                        className="flex-row h-[1vh] rounded-full"
                    ></View>
                ))}
            </View>
            <View>
                <View className="flex-row justify-end px-[5vw] mb-[5vh] z-10">
                  <LikeIconComp />
                </View>
                <View className="flex-row px-[5vw] py-[1vh] items-center z-10">
                  <Image
                    source={{uri: card?.userPhotos[0]?.url}} 
                    className="w-[6vh] h-[6vh] rounded-full mr-[4vw]"
                  />
                  <Text style={styles.titleText}>{card.username}</Text>
                  <Text style={styles.titleText}>|</Text>
                  <Text style={styles.titleText}>{getAgeFromDOB(card.dob)}</Text>
                </View>
                <View className="flex-row px-[5vw] items-center z-10">
                  <Icon name="location-on" color="white" size={hp('2.3%')} />
                  <Text style={styles.locationText}>{card.city}</Text>
                </View>
                <View className="flex-row px-[5vw] pt-[0.5vh] pb-[2vh] items-center z-10">
                  <Text style={styles.bioText}>{card.bio}</Text>
                </View>
                <LinearGradient
                  colors={['transparent', 'black']} // Black to White Gradient
                  start={{ x: 0, y: 0 }} // Top
                  end={{ x: 0, y: 1 }} // Bottom
                  className="w-full h-[20vh] -mt-[20vh] z-0"
                />
            </View>
            
        </ImageBackground>
      </Animated.View>
    </GestureDetector>
  );
};



export default SwipeCards;
