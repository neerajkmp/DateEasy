import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import React, {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import {useToast} from 'react-native-toast-notifications';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function EditPrompts({finalData, setFinalData}) {
  const toast = useToast();
  const giveToast = () => {
    toast.show('It is under development yet !', {
      type: 'warning',
      placement: 'bottom',
      duration: 2000,
      offset: 30,
      animationType: 'slide-in',
    });
  };
  const {promptsAnswers} = finalData;
  const [holded, setHolded] = useState([]);

  const navigation = useNavigation();

  const deletePrompt = indexToDelete => {
    const updatedPrompts = prompts.filter(
      (_, index) => index !== indexToDelete,
    );
    setFinalData({...finalData, prompts: updatedPrompts});
  };

  const handleHold = index => {
    if (!holded.includes(index)) setHolded([...holded, index]);
  };

  const handleLeaveHold = index => {
    setHolded(prevNumbers => prevNumbers.filter(num => num !== index));
  };

  const openPromptEditor = () => {
    navigation.navigate('EditPromptPage', {
      initialPrompts: finalData.promptsAnswers || [],
      onPromptsUpdate: updatedPrompts => {
        setFinalData(prev => ({
          ...prev,
          promptsAnswers: updatedPrompts,
        }));
      },
    });
  };
  const handleDelete = index => {
    setFinalData(prev => {
      if (!finalData.promptsAnswers) {
        return prev;
      }
      const updatedPrompts = prev.promptsAnswers.filter((_, i) => i !== index);
      return {...prev, promptsAnswers: updatedPrompts};
    });
  };

  return (
    <View
      style={{padding: 15, borderRadius: 20}}
      className="mt-4 bg-[#FFFFFF] rounded-2xl border border-gray-300">
      <Text
        style={{fontSize: rf(1.8), fontWeight: 'bold', marginBottom: 10}}
        className="text-defaultText font-bold pl-1">
        Prompts
      </Text>

      {promptsAnswers.map((prompt, index) => (
        <TouchableOpacity
          key={index}
          // onPress={() => navigation.navigate('PromptAndAnswers')}
          activeOpacity={1}
          onPressIn={() => handleHold(index)}
          onPressOut={() => handleLeaveHold(index)}
          style={styles.promptContainer}
          className={
            holded.includes(index)
              ? 'bg-[#F5E0F7] rounded-2xl p-3 rounded-lg'
              : 'bg-[#F0F0F0] rounded-2xl p-3'
          }>
          <Text style={styles.promptQuestion}>{prompt.prompt}</Text>
          <Text style={styles.promptAnswer}>{prompt.ans}</Text>
          <TouchableOpacity
            className="w-8 h-8 absolute top-1 right-1 bg-white rounded-full flex items-center justify-center"
            onPress={() => handleDelete(index)}>
            <Icon name="delete" size={20} color="#000" />
          </TouchableOpacity>
        </TouchableOpacity>
      ))}

      {promptsAnswers.length < 3 && (
        <TouchableOpacity
          onPress={openPromptEditor}
          // onPress={giveToast}
        >
          <View className="rounded-2xl" style={styles.addPromptContainer}>
            <Text style={styles.addPromptText}>
              Click here to add more prompts
            </Text>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    paddingBottom: 20,
  },
  title: {
    fontSize: 20,
    margin: 8,
    fontWeight: 'bold',
    color: '#4A4A4A',
  },
  promptContainer: {
    borderRadius: 10,
    marginBottom: 10,
    position: 'relative',
  },
  promptQuestion: {
    fontWeight: 'bold',
    color: '#333',
    fontSize: rf(1.6),
    marginBottom: 5,
  },
  promptAnswer: {
    color: '#555',
    fontSize: rf(1.5),
  },
  deleteButton: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#FF6B6B',
  },
  deleteButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  addPromptContainer: {
    borderStyle: 'dotted',
    borderWidth: 2,
    borderColor: '#E9A8F2',
    backgroundColor: '#F0F0F0',
    padding: 15,
    alignItems: 'center',
  },
  addPromptText: {
    color: '#555',
    textAlign: 'center',
    fontSize: rf(1.5),
  },
});
