import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

const RelationShipPreferences = ({
  SelectRelationShipPreference,
  setSelectRelationShipPreference,
}) => {
  const choices = [
    {emoji: '❤️', label: 'Life Long partner'},
    {emoji: '💍', label: 'Long term relationship'},
    {emoji: '⏳', label: 'Short term relationship'},
    {emoji: '🫱🏻‍🫲🏼', label: 'Friendship & connection'},
    {emoji: '👀', label: 'Situationship'},
    {emoji: '🍹', label: 'Something Casual'},
  ];

  return (
    <View className="flex-wrap flex-row mx-2 justify-center items-center">
      {choices.map((choice, index) => {
        const isSelected = SelectRelationShipPreference === choice.label;
        return (
          <TouchableOpacity
            onPress={() => {
              setSelectRelationShipPreference(isSelected ? '' : choice.label);
            }}
            key={index}
            style={{
              height: wp('26%'),
              width: wp('26%'),
              margin: 5,
              borderRadius: 10,
              borderWidth: 1,
              borderColor: 'purple',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            {isSelected ? (
              <LinearGradient
                colors={['#994ECC', '#5108C4']}
                style={{
                  height: '100%',
                  width: '100%',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 8,
                }}>
                <Text style={{fontSize: 35}}>{choice.emoji}</Text>
                <Text
                    className="text-center"
                    style={{color: 'white',
                        marginTop: 8,
                        marginBottom: 2,
                        marginHorizontal: 2,
                        fontSize: rf(1.4)}}>
                  {choice.label}
                </Text>
              </LinearGradient>
            ) : (
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: '100%',
                  width: '100%',
                  backgroundColor: 'white',
                  borderRadius: 10,
                }}>
                <Text style={{fontSize: 30}}>{choice.emoji}</Text>
                <Text
                    className="text-center"
                    style={{color: 'black',
                        marginTop: 8,
                        marginBottom: 2,
                        marginHorizontal: 2,
                        fontSize: rf(1.4)}}>
                  {choice.label}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default RelationShipPreferences;
