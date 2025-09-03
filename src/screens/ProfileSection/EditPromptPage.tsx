import React, {useState, useEffect} from 'react';
import {ScrollView, View, Text, Alert} from 'react-native';
import AuthButton from '../../components/AuthButton';
import PromptTextarea from '../../components/PromptTextarea';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function EditPromptPage({navigation, route}: any) {
  const {onPromptsUpdate, initialPrompts} = route.params;
  const [open, setOpen] = useState(-1);

  const prompts = [
    'Favorite Way To Spend A Weekend?',
    "What's A Small Thing That Makes Your Day Better?",
    'The Best Part Of A First Date?',
    "What's Your Go-To Comfort Food?",
    'One Hobby I Could Never Give Up Is...',
    "If I Could Live Anywhere In The World, I'd Choose...",
    'My Friends Would Describe Me As...',
    "I'm Most Passionate About...",
  ];

  const [answers, setAnswers] = useState(() => {
    const answerMap = new Map(
      initialPrompts?.map(({prompt, ans}) => [prompt, ans]),
    );
    return prompts.map(prompt => ({
      prompt,
      ans: answerMap.get(prompt) || '',
    }));
  });

  const promptsDeselection = prompt => {
    setAnswers((prompt.ans = ''));
  };

  const [filledAnswers, setFilledAnswers] = useState(
    answers.filter(answer => answer.ans.trim() !== ''),
  );

  useEffect(() => {
    setFilledAnswers(answers.filter(({ans}) => ans.trim() !== ''));
  }, [answers]);

  const handleAnswerChange = (index: number, newAnswer: string) => {
    setAnswers(prevAnswers =>
      prevAnswers.map((item, i) =>
        i === index ? {...item, ans: newAnswer} : item,
      ),
    );
  };

  const handleNext = () => {
    if (filledAnswers.length < 1) {
      Alert.alert('Validation Error', 'Please answer at least one prompt.');
      return;
    }
    if (onPromptsUpdate) {
      onPromptsUpdate(filledAnswers);
    }
    navigation.goBack();
  };

  return (
    <View
      style={{paddingTop: hp('3%'), paddingBottom: wp('2.5%')}}
      className="h-full flex-1 bg-white">
      {/* Header */}
      <View className="flex flex-row w-full items-start">
        <View className="w-[20%] pl-[2vw]">
          <Icon
            onPress={() => navigation.goBack()}
            name={'chevron-left'}
            size={hp('5%')}
            color="black"
          />
        </View>
        <View className="w-[60%]">
          <Text
            style={{fontFamily: 'Satoshi', fontSize: rf(3.2)}}
            className="m-0 font-bold text-center text-black">
            Select A Prompt
          </Text>
          <Text
            style={{fontFamily: 'Satoshi', fontSize: rf(1.8)}}
            className="text-center text-gray-500 mx-auto my-0 p-2">
            Please select two or more to proceed.
          </Text>
        </View>
      </View>

      <ScrollView>
        <View className="w-[95%] flex flex-row justify-center flex-wrap mx-auto p-2">
          {prompts.map((prompt, index) => (
            <PromptTextarea
              key={index}
              prompt={prompt}
              open={open}
              index={index}
              setOpen={setOpen}
              value={answers[index].ans}
              answered={answers[index].ans.trim() !== ''}
              onChange={(newAnswer: any) =>
                handleAnswerChange(index, newAnswer)
              }
            />
          ))}
        </View>
      </ScrollView>

      <View className="w-[95%] mx-auto">
        <AuthButton btnLabel="Next" navTo="" onPress={handleNext} />
      </View>
    </View>
  );
}
