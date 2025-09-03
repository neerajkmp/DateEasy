import React, {useState} from 'react';
import {
  Alert,
  Image,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import callApi from '../../util/api';

export default function GroupCreationPage({navigation, route}) {
  const {selectedChat, userID} = route.params;
  const [groupName, setGroupName] = useState('');
  const [members, setMembers] = useState(selectedChat || []);
  const [availableUser, setAvailableUser] = useState([]); // Placeholder for dynamic user additions.
  console.log(userID, members);
  console.log('GroupName', groupName);
  const handleRemoveMember = userId => {
    setMembers(prev => prev.filter(member => member._id !== userId));
  };

  const handleGroupCreation = async () => {
    if (!groupName.trim()) {
      Alert.alert('Error', 'Group name cannot be empty.');
      return;
    }
    if (members.length < 2) {
      Alert.alert('Error', 'A group must have at least 2 members.');
      return;
    }
    try {
      const response = await callApi(
        '/chat/group',
        {
          userId: userID,
          name: groupName,
          participants: members,
        },
        'POST',
      );
      console.log(response.statusCode);
      if (response?.statusCode === 200) {
        Alert.alert('Success', 'Group created successfully!');
        const onGroupCreated = navigation.getParam('onGroupCreated')
        if (onGroupCreated) {
          onGroupCreated(response.data.group);
        }
        navigation.goBack();
      } else {
        Alert.alert('Error', 'Failed to create group.');
      }
    } catch (error) {
      console.error('Error creating group:', error);
      Alert.alert('Error', 'Something went wrong. Please try again later.');
    }
  };

  const renderMember = ({item}) => (
    <View style={styles.memberItem}>
      <View style={styles.memberInfo}>
        <Image
          source={{uri: item.profilePic || 'https://via.placeholder.com/60'}}
          style={styles.memberAvatar}
        />
        <Text className="text-defaultText" style={styles.memberName}>
          {item.userName || 'Unnamed User'}
        </Text>
      </View>
      <TouchableOpacity onPress={() => handleRemoveMember(item._id)}>
        <Icon name="remove-circle" size={24} color="red" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create a New Group</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter Group Name"
          value={groupName}
          onChangeText={setGroupName}
        />
      </View>

      <Text style={styles.subTitle}>Members</Text>
      <FlatList
        data={members}
        keyExtractor={item => item._id}
        renderItem={renderMember}
        contentContainerStyle={styles.memberList}
      />

      <TouchableOpacity
        style={styles.createButton}
        onPress={handleGroupCreation}>
        <Text style={styles.createButtonText}>Create Group</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff',
  },
  subTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 8,
  },
  memberList: {
    paddingBottom: 16,
  },
  memberItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 8,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: '#fff',
    elevation: 1,
  },
  memberInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  memberAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  memberName: {
    fontSize: 16,
    fontWeight: '500',
  },
  createButton: {
    backgroundColor: '#651BC7',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
