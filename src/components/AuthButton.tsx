import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Image, Dimensions} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import CircularLoader from './CircularLoader.tsx';

const AuthButton = ({btnLabel, navTo='', navigation, onPress}: any) => {
  const [clicked, setClicked] = useState(false);
  const [containerHeight, setContainerHeight] = useState(
    Dimensions.get('window').height,
  ); // Default to screen height
  const [containerWidth, setContainerWidth] = useState(
    Dimensions.get('window').width,
  ); // Default to screen height
  const ratioBig =
    Dimensions.get('window').height / Dimensions.get('window').width >= 2;

  /*
     Changed by : Om Singh
     Changed Date : 12-12-2024
     Changing Reason :  To implement the loading circle,
                        we were required to manage state of 'clicked' variable,
                        so to handle this asynchronous task of handling state of 'clicked' variable
                        from false to true, then true to false, we implemented this function.clicked
                        And also we retained the functionality which was implemented initially
                        in that inline function on the onPress of TouchableOpacity.
     */
    const handleButtonClick = async () => {
        if(clicked)
            return;
        else if( navTo === '' ) {
            setClicked(true);
            await onPress();
            setClicked(false);
        } else {
            navigation.navigate(navTo);
        }
    };
  return (
    <View className="w-full">
      <TouchableOpacity
        className="shadow w-full"
        style={{
          shadowColor: '#7A00E640', // Replace with your color
          shadowOffset: {width: 0, height: 4},
          shadowOpacity: 0.8,
          shadowRadius: 10,
          elevation: 8,
        }}
        onPress={handleButtonClick}>
        <LinearGradient
          style={{height: hp('6%')}}
          className="rounded-xl items-center justify-center"
          colors={['#994ECC', '#5108C4']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}>
          {clicked ? (
            <View style={{fontSize: rf(2.1)}}>
              <CircularLoader size={hp('3')} color={'#FFFFFF'} />
            </View>
          ) : (
            <Text
              className="text-center text-[#FFFFFF]"
              style={{fontSize: rf(2.1)}}>
              {btnLabel}
            </Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
      {/* </View> */}
    </View>
  );
};
export default AuthButton;
