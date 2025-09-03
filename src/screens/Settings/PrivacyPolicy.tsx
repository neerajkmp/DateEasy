// PrivacyPolicy.js
import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export default function PrivacyPolicy() {
  return (
    <ScrollView>
      <View className="m-5">
        <Text className="text-3xl font-bold text-defaultText mb-4">Privacy Policy</Text>
        <Text className="text-lg text-defaultText">
          This is the Privacy Policy page. You can add your content explaining
          how user data is collected and handled.
        </Text>
      </View>
    </ScrollView>
  );
}
