import React, { useRef, useEffect, useState } from 'react';
import { Animated, StyleSheet, View, Image, Dimensions, Easing } from 'react-native';
import r1_image1 from '../../assets/splash_r1/r1_image1.png';
import r1_image2 from '../../assets/splash_r1/r1_image2.png';
import r1_image3 from '../../assets/splash_r1/r1_image3.png';
import r1_image4 from '../../assets/splash_r1/r1_image4.png';

import r2_image1 from '../../assets/splash_r2/r2_image1.png';
import r2_image2 from '../../assets/splash_r2/r2_image2.png';
import r2_image3 from '../../assets/splash_r2/r2_image3.png';
import r2_image4 from '../../assets/splash_r2/r2_image4.png';

import r3_image1 from '../../assets/splash_r3/r3_image1.png';
import r3_image2 from '../../assets/splash_r3/r3_image2.png';
import r3_image3 from '../../assets/splash_r3/r3_image3.png';
import r3_image4 from '../../assets/splash_r3/r3_image4.png';

import r4_image1 from '../../assets/splash_r4/r4_image1.png';
import r4_image2 from '../../assets/splash_r4/r4_image2.png';
import r4_image3 from '../../assets/splash_r4/r4_image3.png';
import r4_image4 from '../../assets/splash_r4/r4_image4.png';

const InfiniteImageFlow = ({col}) => {
  var image1 = (col==1) ? r1_image1 :
                  (col==2) ? r2_image1 :
                      (col==3) ? r3_image1 : r4_image1 ;
  var image2 = (col==1) ? r1_image2 :
                  (col==2) ? r2_image2 :
                      (col==3) ? r3_image2 : r4_image2 ;
  var image3 = (col==1) ? r1_image3 :
                  (col==2) ? r2_image3 :
                      (col==3) ? r3_image3 : r4_image3 ;
  var image4 = (col==1) ? r1_image4 :
                  (col==2) ? r2_image4 :
                      (col==3) ? r3_image4 : r4_image4 ;
  const imageArray = [image1, image2, image3, image4];
  const translateY = useRef(new Animated.Value(0)).current;
  const [containerHeight, setContainerHeight] = useState(Dimensions.get('window').height); // Default to screen height

  const handleLayout = (event) => {
    const { height } = event.nativeEvent.layout;
    setContainerHeight(height); // Capture container height dynamically
  };


useEffect(() => {
  if (containerHeight) {
    const startAnimation = () => {
      const directionMultiplier = col % 2 === 0 ? 1 : -1; // 1 for down, -1 for up
      var toValueDestination = directionMultiplier * ((containerHeight / 3) * 4) - 40;
      if( col % 2 === 0 )
          toValueDestination = toValueDestination + 80;

      Animated.loop(
        Animated.sequence([
          Animated.timing(translateY, {
            toValue: toValueDestination, // Move down or up based on direction
            easing: Easing.linear, // Ensure linear animation
            duration: 20000, // Adjust duration to control speed
            useNativeDriver: true,
          }),
          Animated.timing(translateY, {
            toValue: 0, // Reset position to start
            duration: 0, // No delay for reset
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    startAnimation();
  }
}, [containerHeight, translateY, col]);


  return (
    <View style={styles.outerContainer}>
      <View style={styles.container} onLayout={handleLayout}>
        <Animated.View
        className={( col % 2 === 0 ) ? "bottom-0" : "top-0"}
          style={[
            styles.imageContainer,
            {
              transform: [{ translateY }],
            },
          ]}
        >
          {imageArray.map((image, index) => (
            <Image
              key={index}
              source={image}
              style={[styles.image, { height: containerHeight / 3 }]} // Dynamically adjust image height
              resizeMode="cover"
            />
          ))}
          {imageArray.map((image, index) => (
            <Image
              key={`duplicate-${index}`}
              source={image}
              style={[styles.image, { height: containerHeight / 3 }]} // Dynamically adjust image height
              resizeMode="cover"
            />
          ))}
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  container: {
    width: '80%', // Set container width
    height: '100%', // Responsive height
    overflow: 'hidden', // Hide overflowing images
    backgroundColor: '#fff',
  },
  imageContainer: {
    position: 'absolute',
    width: '100%',
    gap: 10,
  },
  image: {
    width: '100%', // Match container width
    borderRadius: 8,
  },
});

export default InfiniteImageFlow;
