import {View, Text, Image,TouchableOpacity} from 'react-native';
import {React, useState} from 'react';
import genderMale from '../../../assets/genderMale.png'
import genderFemale from '../../../assets/genderFemale.png';
import GenderBinary from '../../AssetsComponents/GenderBinary.tsx';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

export default function GenderSelector({selectedGender, setSelectedGender} : any) {
  return (
    <View className="m-2">
      <TouchableOpacity
        onPress={() => setSelectedGender('m')}
        className={`border items-center flex-row rounded-lg border-solid border-blueText ${selectedGender === 'm' ? 'bg-blueText' : ''}`}
        style={{ margin: hp('1'), padding: hp('1') }}
      >
        <Image
            source={genderMale}
            className="mr-5"
            style={{ height: wp('12'), width: wp('12') }}
        />
        <Text
            className={`${selectedGender === 'm' ? "text-white" : "text-defaultText"}`}
            style={{
                padding: '10px',
                fontSize: rf(2.5),
                marginLeft: '10px'
            }}>Male</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setSelectedGender('f')}
        className={`border items-center flex-row rounded-lg border-solid border-blueText ${selectedGender === 'f' ? 'bg-blueText' : ''}`}
        style={{ margin: hp('1'), padding: hp('1') }}
      >
        <Image
            source={genderFemale}
            className="rounded-full mr-5"
            style={{ height: wp('12'), width: wp('12') }}/>
        <Text className={`${selectedGender === 'f' ? "text-white" : "text-defaultText"} `}
          style={{
             padding: '10px',
              fontSize: rf(2.5),
          }}>Female</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setSelectedGender('o')}
        className={`border items-center flex-row rounded-lg border-solid border-blueText ${selectedGender === 'o' ? 'bg-blueText' : ''}`}
        style={{ margin: hp('1'), padding: hp('1') }}
      >
        <View className="bg-white rounded-full mr-5" >
            <GenderBinary height={wp('12')} width={wp('12')} />
        </View>
        <Text  className={`${selectedGender === 'o' ? "text-white" : "text-defaultText"}`}
            style={{
                padding: '10px',
                fontSize: rf(2.5),
            }}>Non-Binary</Text>
      </TouchableOpacity>
    </View>
  );
}
