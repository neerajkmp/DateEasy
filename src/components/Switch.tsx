import React, {useEffect, useState} from 'react';
import {TouchableOpacity, View, Animated, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function CustomSwitch({value, onValueChange}: any) {
  const [switchAnim, setSwitchAnim] = useState(new Animated.Value(value==true ? 1 : 0));

  useEffect(() => {
    if (value !== undefined) {
      setSwitchAnim(new Animated.Value(value==true ? 1 : 0));
    }
  }, [value]);
  
  const toggleSwitch = () => {
    Animated.timing(switchAnim, {
      toValue: value==true  ? 0 : 1,
      duration: 300,
      useNativeDriver: false,
    }).start();

    onValueChange(!value);
  };

  const switchTranslate = switchAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 21],
  });

  return (
    <TouchableOpacity onPress={toggleSwitch} activeOpacity={0.8}>
      {/* Add gradient border */}
      <View style={styles.gradientBorder} className="bg-[#5108C4]">

        <View style={styles.switchContainer}>
          <Animated.View
            style={[
              styles.switchKnobContainer,
              { transform: [{ translateX: switchTranslate }] },
            ]}>

            <View className="bg-[#5108C4]" style={styles.switchKnob}
            />
          </Animated.View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  gradientBorder: {
    width: 40,
    height: 20,
    borderRadius: 20,
    padding: 2,
  },
  switchContainer: {
    flex: 1,
    width: 36,
    borderRadius: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  switchKnobContainer: {
    width: 13,
    height: 13,
    borderRadius: 20,
    overflow: 'hidden',
  },
  switchKnob: {
    flex: 1,
    borderRadius: 20,
    width: 13,
    height: 13,
    marginLeft: 1,
    marginRight: 1,
  },
});
