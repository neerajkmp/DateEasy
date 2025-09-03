import React, {useState} from 'react';
import {
  View,
  TextInput,
  Button,
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import GradientBackground from '../../../components/GradientBackground';
import callApi from '../../../util/api';
import {useNavigation} from '@react-navigation/native';

const SendOTP = () => {
  const [forgotemail, setforgotEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const navigation = useNavigation();
  const handleSendOTP = async userEmail => {
    if (!forgotemail) {
      Alert.alert('Error', 'Please enter a valid email.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await callApi(
        '/auth/send-email-otp',
        {email: userEmail, isforgotmail: true},
        'POST',
      );

      if (response.statusCode === 200) {
        setMessage(response.message || 'OTP has been sent to your email!');
        //navigation.navigate('ResetPassword', {email});
        setTimeout(() => {
          navigation.navigate('EmailOtp', { flag: true, forgotemail: forgotemail });
        }, 1000);
      } else {
        Alert.alert(
          'Error',
          response.message || 'Failed to send OTP. Please try again.',
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Email</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        placeholderTextColor="gray"
        value={forgotemail}
        onChangeText={setforgotEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        className="text-defaultText"
      />
      <TouchableOpacity className="" onPress={() => handleSendOTP(forgotemail)}>
        <GradientBackground className="rounded-2xl   p-2  mb-4">
          <Text className="text-white text-center p-2">Send Otp</Text>
        </GradientBackground>
      </TouchableOpacity>
      {message && <Text className="text-defaultText">{message}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#6200EE',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  loader: {
    marginTop: 20,
  },
  message: {
    marginTop: 20,
    fontSize: 16,
    textAlign: 'center',
    color: 'green',
  },
});

export default SendOTP;
