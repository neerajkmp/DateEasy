import React, { useState, useEffect, useRef } from 'react';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import Modal from 'react-native-modal';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Pressable,
  ScrollView,
} from 'react-native';
import SingleSelectionCapsule from '../SingleSelectionCapsule';
import AuthButton from '../AuthButton';

const BottomToUpSlider = ({
  finalData,
  setFinalData,
  sliderContent,
  setStatus,
  topPosition = 200,
}) => {
  const slide = useRef(new Animated.Value(300)).current;
  const [select, setSelect] = useState('');
  const [selectedInterest, setSelectedInterest] = useState([]);

  useEffect(() => {
    console.log('Slider Content:', sliderContent);
    slideUp();
  }, []);

  const slideUp = () => {
    Animated.timing(slide, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }).start();
  };

  const slideDown = () => {
    Animated.timing(slide, {
      toValue: topPosition,
      duration: 800,
      useNativeDriver: true,
    }).start();
  };

  const closeModel = () => {
    slideDown();
    setTimeout(() => {
      setStatus(false);
    }, 800);
  };

  const finalSave = (field, select) => {
    const shortSelect = select === "male" ? 'm' : select === "female" ? 'f' : select;
    setFinalData((prevData) => {
      const updatedData = { ...prevData, [field]: shortSelect };
      console.log(updatedData);  // Immediate access to updated data
      return updatedData;
    });
    closeModel();
  };
  

  return (
    <Modal isVisible={true} onBackdropPress={closeModel} style={styles.backdrop}>
    {/* <Pressable onPress={closeModel} style={styles.backdrop}> */}
      <View style={{ width: '100%', height: '30%' }}>
        <Animated.View style={[styles.bottomSheet, { transform: [{ translateY: slide }] }]}>
          <ScrollView>
            <View style={styles.contentContainer}>
              {sliderContent.options?.map((content, index) => (
                <SingleSelectionCapsule
                  key={index}
                  index={index}
                  select={select}
                  setSelect={setSelect}
                  options={content}
                />
              ))}
            </View>
          </ScrollView>
          <AuthButton  btnLabel={'Save'} onPress={() => finalSave(sliderContent.field, select)} />
        </Animated.View>
      </View>
    {/* </Pressable> */}
    </Modal>
  );
};

export default BottomToUpSlider;

const styles = StyleSheet.create({
  backdrop: {
    justifyContent: 'flex-end',
    margin: 0,
    alignItems: 'center', 
  },
  bottomSheet: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f9f9f9',
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  contentContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'left',
  },
  optionButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#994ECC',
    backgroundColor: '#ffffff',
    margin: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  optionText: {
    fontSize: 16,
    color: '#3b82f6',
    fontWeight: 'bold',
    textAlign: 'center',
  }
});
