// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity } from 'react-native';
// import { Picker } from '@react-native-picker/picker';

// export default function HeightSelector({ navigation, selectedHeight, setSelectedHeight }: any) {
//   const [heightCm, setHeightCm] = useState(167); // Initial height for 5'6"


//   // Convert height string to centimeters
//   const convertToCm = (height: string) => {
//     const [feet, inches] = height.split(/['"]/).map(Number);
//     const totalInches = feet * 12 + inches;
//     const cm = (totalInches * 2.54).toFixed(0);
//     setHeightCm(parseInt(cm));
//   };

//   const handleReset = () => {
//     setSelectedHeight('5\'6"');
//     setHeightCm(167);
//   };

//   return (
//     <View style={{ flex: 1, alignItems: 'center', padding: 10 }}>

//       {/* Height Selection Dropdown */}
//       <View className="flex-row items-center gap-3">
//         <View style={{ borderWidth: 1, borderColor: '#8A2BE2', borderRadius: 10, marginBottom: 20 }}>
//           <Picker
//             selectedValue={selectedHeight}
//             style={{ width: 200, color: '#666' }}
//             onValueChange={(itemValue) => {
//               setSelectedHeight(heightCm);
//               convertToCm(itemValue);
//             }}
//           >
//             {heightOptions.map((option) => (
//               <Picker.Item className="text-defaultText" key={option} label={option} value={option} />
//             ))}
//           </Picker>
//         </View>

//       </View>

//       <Text style={{ fontSize: 18, marginBottom: 20, color: '#666' }}>{heightCm} cm</Text>

//       <TouchableOpacity
//         onPress={handleReset}
//         style={{ marginBottom: 20, backgroundColor: '#E0E0E0', padding: 10, borderRadius: 5 }}
//       >
//         <Text style={{ color: '#8A2BE2' }}>Reset</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }
import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import { TextInput } from 'react-native';

export default function HeightSelector({
  selectedHeight,
  setSelectedHeight,
}: any) {
  const [heightCm, setHeightCm] = useState(167); // Initial height for 5'6"
  const [isCm, setIsCm] = useState(false); // Track the unit (cm or ft/inches)

  // Heights from 4'0" to 6'11"
  const heightOptions = [];
  for (let feet = 4; feet <= 6; feet++) {
    for (let inches = 0; inches < 12; inches++) {
      heightOptions.push(`${feet}'${inches}"`);
    }
  }

  // Convert height string to centimeters
  const convertToCm = (height: string) => {
    const [feet, inches] = height.split(/['"]/).map(Number);
    const totalInches = feet * 12 + inches;
    const cm = (totalInches * 2.54).toFixed(0);
    setHeightCm(parseInt(cm));
    setSelectedHeight(height);
  };

  // Convert cm to height string (feet and inches)
  const convertToFeetInches = (cm: number) => {
    const totalInches = cm / 2.54;
    const feet = Math.floor(totalInches / 12);
    const inches = Math.round(totalInches % 12);
    return `${feet}'${inches}"`;
  };

  // Handle selection of height in feet/inches or cm
  const handleUnitToggle = () => {
    setIsCm(!isCm);
    if (isCm) {
      setSelectedHeight(convertToFeetInches(heightCm)); // Convert cm to feet/inches when switching back
    } else {
      setHeightCm(
        parseInt(convertToFeetInches(parseInt(selectedHeight.split("'")[0]))),
      ); // Set heightCm when switching to cm
    }
  };

  const handleReset = () => {
    setSelectedHeight('5\'6"');
    setHeightCm(167);
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', padding: hp('3')  }}>
      {/* Toggle for Centimeters/Feet-Inches */}
      <TouchableOpacity
        onPress={handleUnitToggle}
        style={{
          marginBottom: 20,
          backgroundColor: '#E0E0E0',
          padding: 10,
          borderRadius: 5,
        }}>
        <Text style={{color: '#8A2BE2'}}>
          {isCm ? 'Switch to Feet/Inches' : 'Switch to Centimeters'}
        </Text>
      </TouchableOpacity>

      {/* Height Selection Dropdown or Input Based on Unit */}
      {isCm ? (
        // Display input for Centimeters
        <View style={{width: 200, marginBottom: 20}}>
          <TextInput
            value={String(heightCm)}
            keyboardType="numeric"
            style={{
              borderWidth: 1,
              borderColor: '#8A2BE2',
              borderRadius: 10,
              padding: 10,
              textAlign: 'center',
            }}
            onChangeText={text => setHeightCm(Number(text))}
          />
        </View>
      ) : (
        // Display Picker for Feet/Inches
        <View className="flex-row items-center gap-3">
          <View
            style={{
              borderWidth: 1,
              borderColor: '#8A2BE2',
              borderRadius: 10,
              marginBottom: 20,
            }}>
            <Picker
              selectedValue={selectedHeight}
              style={{width: 200, color: '#666'}}
              onValueChange={itemValue => {
                setSelectedHeight(itemValue);
                convertToCm(itemValue);
              }}>
              {heightOptions.map(option => (
                <Picker.Item
                  className="text-defaultText"
                  key={option}
                  label={option}
                  value={option}
                />
              ))}
            </Picker>
          </View>
        </View>
      )}

      <Text style={{fontSize: rf(2.2), marginBottom: 20, color: '#666'}}>
        {isCm ? `${heightCm} cm` : selectedHeight}
      </Text>

      {/* Reset Button */}
      <TouchableOpacity
          className="w-[30%]"
          onPress={handleReset}>
          <Text
              className="text-blue-400 text-center rounded-3xl px-5 py-2 bg-[#D3D3D3]"
              style={{
                  paddingTop: hp('1'),
                  paddingBottom: hp('1'),
                  paddingRight: hp('2.5'),
                  paddingLeft: hp('2.5'),
                  fontSize: rf(1.8)
              }}>
            Reset
          </Text>
        </TouchableOpacity>

    </View>
  );
}
