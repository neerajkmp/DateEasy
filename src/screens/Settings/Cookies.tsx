// CookiesPolicy.js
import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export default function Cookies() {
  return (
    <ScrollView>
      <View className="m-5">
        <Text className="text-3xl font-bold text-defaultText mb-4">Cookies Policy</Text>
        <Text className="text-lg text-defaultText">
          This is the Cookies Policy page. Here you can add your content
          explaining how cookies are used on your platform.
        </Text>
      </View>
    </ScrollView>
  );
}
