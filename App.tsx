import React, {useState, useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {createStackNavigator} from '@react-navigation/stack';
import LinearGradient from 'react-native-linear-gradient';
import InputForm from './src/screens/auth/register/Preferences';
import {ToastProvider} from 'react-native-toast-notifications';
import {AuthStackScreen, MainStackScreen} from './src/navigators/Stacks';
import SplashScreen from './src/screens/auth/SplashScreen';
import {SocketProvider} from './src/context/socketContext';
import {getCurUser} from './src/util/getUser';
//import AsyncStorage from '@react-native-async-storage/async-storage';
const RootStack = createStackNavigator();
const App = () => {
  const [userId, setUserId] = useState<string | null>(null);
  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurUser();
      if (user && user._id) {
        setUserId(user._id);
      }
    };
    fetchUser();
  }, []);
  return (
    <SocketProvider userId="678027c007f7f3776f98c9f9">
      <SafeAreaProvider>
        <ToastProvider>
          <NavigationContainer>
            <LinearGradient
              colors={['#F7F5FA', '#FAF4FD', '#EFCDFF']}
              style={{flex: 1}}>
              <RootStack.Navigator screenOptions={{headerShown: false}}>
                <RootStack.Screen
                  name="SplashScreen"
                  component={SplashScreen}
                />
                <RootStack.Screen
                  name="AuthStack"
                  component={AuthStackScreen}
                />
                <RootStack.Screen
                  name="MainStack"
                  component={MainStackScreen}
                />
                {/* <RootStack.Screen name="Preferences" component={InputForm} /> */}
              </RootStack.Navigator>
            </LinearGradient>
          </NavigationContainer>
        </ToastProvider>
      </SafeAreaProvider>
    </SocketProvider>
  );
};

export default App;

function getUser() {
  throw new Error('Function not implemented.');
}
