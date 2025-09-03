// TermsAndConditions.js
import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export default function TermsAndConditions() {
  return (
    <ScrollView>
      <View className="m-5">
        <Text className="text-3xl font-bold text-defaultText mb-4">Terms and Conditions</Text>
        <Text className="text-lg text-defaultText">
          This is the Terms and Conditions page. Add your terms and conditions
          content here.
        </Text>
      </View>
    </ScrollView>
  );
}
