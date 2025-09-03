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
// import SingleSelectionCapsule from './SingleSelectionCapsule';
import AuthButton from './AuthButton';

// Implement the multiple and single selection types by taking attribute for it in props, then
// Write seperate function for single & multi selection. 

const BottomModal = ({
  finalData,
  setFinalData,
  sliderContent,
  setStatus,
  topPosition = 200,
  choice="multiple",
}) => {
  const slide = useRef(new Animated.Value(300)).current;
  const [selected, setSelected] = useState(finalData || []);
  const [selectedSingle, setSelectedSingle] = useState(finalData || '');

  useEffect(() => {
    console.log('Slider Content:', sliderContent);
    slideUp();
  }, []);
  console.log(finalData);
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

  const finalSave = () => {
    if( choice=="multiple" )  
      finalSaveMultiple();
    else
      finalSaveSingle();
    closeModel();
  };
  const finalSaveMultiple = () => {
    setFinalData(selected);
  };
  const finalSaveSingle = () => {
    setFinalData(selectedSingle);
  };
  

  return (
    <Modal isVisible={true} onBackdropPress={closeModel} style={styles.backdrop}>
      <View style={{ width: '100%', height: '30%' }}>
        <Animated.View style={[styles.bottomSheet, { transform: [{ translateY: slide }] }]}>
          <ScrollView>
            <View style={styles.contentContainer}>
              {choice=='multiple' && sliderContent.map((content, index) => (
                <MultipleSelectionCapsule
                  key={index}
                  index={index}
                  select={content}
                  selectedOptions={selected}
                  setSelectedOptions={setSelected}
                  isSelected={selected.includes(content)}
                />
              ))}
              {choice=='single' && sliderContent.map((content, index) => (
                <SingleSelectionCapsule
                  key={index}
                  index={index}
                  select={content}
                  selectedOptions={selectedSingle}
                  setSelectedOptions={setSelectedSingle}
                  isSelected={selectedSingle==content}
                />
              ))}
            </View>
          </ScrollView>
          <AuthButton btnLabel={'Save'} onPress={finalSave} />
        </Animated.View>
      </View>
    </Modal>
  );
};


function MultipleSelectionCapsule({ selectedOptions, setSelectedOptions, select, isSelected }) {
  const handlePress = () => {
    if (isSelected) {
      // Remove the option if already selected
      setSelectedOptions(select);
    } else {
      // Add the option if not selected
      setSelectedOptions([...selectedOptions, select]);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      className={`m-1 p-3 py-1 rounded-full border-[2px] ${
        isSelected ? 'bg-blueText border-blueText' : 'border-blueText'
      } flex flex-row justify-between items-center`}
    >
      <Text className={`text-defaultText ${isSelected ? 'text-white' : ''}`}>
        {select}
      </Text>
    </TouchableOpacity>
  );
}

function SingleSelectionCapsule({ selectedOptions, setSelectedOptions, select, isSelected }) {
  const handlePress = () => {
    if (isSelected) {
      // Remove the option if already selected
      setSelectedOptions(select);
    } else {
      // Add the option if not selected
      setSelectedOptions(select);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      className={`m-1 p-3 py-1 rounded-full border-[2px] ${
        isSelected ? 'bg-blueText border-blueText' : 'border-blueText'
      } flex flex-row justify-between items-center`}
    >
      <Text className={`text-defaultText ${isSelected ? 'text-white' : ''}`}>
        {select}
      </Text>
    </TouchableOpacity>
  );
}

export default BottomModal;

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
