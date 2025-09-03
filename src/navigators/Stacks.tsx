import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {ScrollView} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {RootStackParamList} from './types';

// Import your components
import SplashScreen from '../screens/auth/SplashScreen';
import ResetPassword from '../screens/auth/Login/ResetPassword';
import LoginForm from '../screens/auth/Login/LoginForm';
import Signup from '../screens/auth/register/SignupForm';
import Otp from '../screens/auth/register/Otp';
import EmailOtp from '../screens/auth/register/EmailOtp';
import Adhaar from '../screens/auth/register/Adhaar';
import SetupInit from '../screens/auth/register/SetupInit';
import Education from '../screens/auth/register/Education';
import KnowYouBetter from '../screens/auth/register/KnowYouBetter';
import YourBestShots from '../screens/auth/register/YourBestShots';
import InputForm from '../screens/auth/register/Preferences';
import MultipleInterests from '../screens/auth/register/MultipleInterests';
import PromptAndAnswers from '../screens/auth/register/PromptAndAnswers';
import MatchPage from '../screens/Main/MatchPage/MatchPage';
import ChatsPage from '../screens/Main/ChatsPage/ChatsPage';
import DirectMessagePage from '../screens/Main/DirectMessagePage/DirectMessagePage';
import MainFilter from '../components/Filter/MainFilter';
import NotificationsPage from '../screens/Main/NotificationsPage/NotificationsPage';
import Settings from '../screens/Settings/Main';
import Cookies from '../screens/Settings/Cookies';
import PrivacyPolicy from '../screens/Settings/PrivacyPolicy';
import TermsAndConditions from '../screens/Settings/TermsAndConditions';
import PersonalProfile from '../screens/ProfileSection/PersonalProfile';
import EditProfile from '../screens/ProfileSection/EditProfile';
import PhotoGallery from '../components/ProfileSection/PhotoGallery';
import OtherProfile from '../screens/ProfileSection/OtherProfile';
import TodayTask from '../screens/Tasks/TodayTask';
import TaskOverview from '../screens/Tasks/TaskOverview';
import GamePage from '../screens/Tasks/GamePage';
import EmailInputForgotPassPage from '../screens/auth/register/EmailInputForgotPassPage.tsx';
import SendOTP from '../screens/auth/Login/SendOtp';
import GroupCreationPage from '../screens/Main/GroupCreationPage';
import TaskRequestCard from '../components/Tasks/TaskRequestCard';
import TaskOnboarding from '../screens/Tasks/TaskOnboarding';
import TasksQuesAns from '../screens/Tasks/TasksQuesAns';
import BasketBallGame from '../components/Games/BasketBallGame';
import EditInterest from '../screens/ProfileSection/EditInterestPage.tsx';
import EditPromptPage from '../screens/ProfileSection/EditPromptPage.tsx';


const AuthStack = createStackNavigator();
const MainStack = createStackNavigator();

export const AuthStackScreen = () => (
  <AuthStack.Navigator
    screenOptions={{headerShown: false}}
    initialRouteName="Login">
    <AuthStack.Screen name="Login" component={LoginForm} />
    <AuthStack.Screen name="Signup" component={Signup} />
    <AuthStack.Screen name="Otp" component={Otp} />
    <AuthStack.Screen name="Adhaar" component={Adhaar} />
    <AuthStack.Screen name="SetupInit" component={SetupInit} />
    <AuthStack.Screen name="Preferences" component={InputForm} />
    <AuthStack.Screen name="SetupEducation" component={Education} />
    <AuthStack.Screen name="KnowYouBetter" component={KnowYouBetter} />
    <AuthStack.Screen name="YourBestShots" component={YourBestShots} />
    <AuthStack.Screen name="MultipleInterests" component={MultipleInterests} />
    <AuthStack.Screen name="PromptAndAnswers" component={PromptAndAnswers} />
    <AuthStack.Screen
      name="EmailInputForgotPassPage"
      component={EmailInputForgotPassPage}
    />
    {/* <AuthStack.Screen name="SendOtp" component={SendOTP} />
    <AuthStack.Screen name="EmailOtp" component={EmailOtp} /> */}
    <AuthStack.Screen name="ResetPassword" component={ResetPassword} />
  </AuthStack.Navigator>
);

export const MainStackScreen = () => (
  <MainStack.Navigator screenOptions={{headerShown: false}}>
    <MainStack.Screen name="HomeMatchPage" component={MatchPage} />
    <MainStack.Screen name="ChatsPage" component={ChatsPage} />
    <MainStack.Screen name="DirectMessagePage" component={DirectMessagePage} />
    <MainStack.Screen name="MainFilter" component={MainFilter} />
    <MainStack.Screen name="NotificationsPage" component={NotificationsPage} />
    <MainStack.Screen name="Settings" component={Settings} />
    <MainStack.Screen name="Cookies" component={Cookies} />
    <MainStack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
    <MainStack.Screen
      name="TermsAndConditions"
      component={TermsAndConditions}
    />
    <MainStack.Screen name="PersonalProfile" component={PersonalProfile} />
    <MainStack.Screen name="EditProfile" component={EditProfile} />
    <MainStack.Screen name="PhotoGallery" component={PhotoGallery} />
    <MainStack.Screen
      name="OtherProfile"
      component={OtherProfile}
      initialParams={{profileId: ''}}
    />
    <MainStack.Screen name="TaskOverview" component={TaskOverview} />
    <MainStack.Screen name="TodayTask" component={TodayTask} />
    <MainStack.Screen
      name="GamePage"
      // initialParams={{messages, setMessages}}
      component={GamePage}
    />
    <MainStack.Screen name="GroupCreationPage" component={GroupCreationPage} />
    <MainStack.Screen name="TaskRequestCard" component={TaskRequestCard} />
    <MainStack.Screen name="TaskOnboarding" component={TaskOnboarding} />
    <MainStack.Screen name="TasksQuesAns" component={TasksQuesAns} />
    <MainStack.Screen name="BasketBallGame" component={BasketBallGame} />
    <MainStack.Screen name="EditInterest" component={EditInterest} />
    <MainStack.Screen name="EditPromptPage" component={EditPromptPage} />

  </MainStack.Navigator>
);
