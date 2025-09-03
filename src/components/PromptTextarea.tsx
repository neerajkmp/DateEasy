import {useState} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';

const PromptTextarea = ({
  prompt,
  onChange,
  index,
  open,
  setOpen,
  answered,
}: any) => {
  const [answer, setAnswer] = useState('');
  const maxChars = 100;

  const handleInputChange = (text: string) => {
    if (text.length <= maxChars) {
      setAnswer(text);
      onChange(text);
    }
  };

  return (
    <View className="w-full mb-3">
      <TouchableOpacity
        className={`${
          answered || open == index
            ? 'bg-lightBlue'
            : 'bg-white border border-gray-400'
        } rounded-xl p-2 mb-1`}
        onPress={() => {
          if (open == index) setOpen(-1);
          else setOpen(index);
        }}>
        <View className="p-2 text-defaultText flex flex-row w-full justify-between">
          <Text
            style={{fontFamily: 'Satoshi', fontSize: rf(2.2)}}
            className="text-defaultText w-[90%]">
            {prompt || 'Select a Prompt'}
          </Text>
          {/* <Text className="text-defaultText"> {">"} </Text> */}
          <View className="px-1 w-[10%]">
            <Icon
              name="chevron-right"
              color={'#3B3535'}
              size={hp('3%')}
              style={{
                margin: 0,
                transform: open == index ? 'rotate(90deg)' : 'rotate(0deg)',
              }}
            />
          </View>
        </View>

        {open == index && (
          <>
            <TextInput
              className={`text-defaultText bg-white rounded-xl p-3`}
              multiline
              placeholder="Type your answer here..."
              placeholderTextColor="gray"
              onChangeText={handleInputChange}
              value={answer}
              style={styles.textInput}
            />
            <Text
              style={[
                styles.charCount,
                {fontSize: rf(1.7)},
                answer.length > maxChars ? {color: 'red'} : {color: 'gray'},
              ]}>
              {answer.length}/{maxChars}
            </Text>
          </>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default PromptTextarea;
const styles = StyleSheet.create({
  textInput: {
    height: 70,
    textAlignVertical: 'top',
  },
  charCount: {
    alignSelf: 'flex-end',
    marginTop: 5,
  },
});
