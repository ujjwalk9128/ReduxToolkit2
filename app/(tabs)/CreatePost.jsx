import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { addPost } from '../../src/redux/reducer/dummySlice';
import Header from './Header';
import CustomButton from './CustomButton';

const CreatePost = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [userId, setUserId] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = () => {
    if (!userId || !title || !body) {
      Alert.alert('Error', 'All fields are required!');
      return;
    }

    const newPost = {
    
      userId: parseInt(userId, 10),
      title,
      body,
    };

    dispatch(addPost(newPost));
    Alert.alert('Success', 'Post created!');
    navigation.navigate('Product');
  };

  return (
    <ScrollView style={styles.container}>
      <Header />

      <View style={styles.headerBar}>
        <Text style={styles.headerText}>Create Post</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Enter User ID"
          keyboardType="numeric"
          value={userId}
          onChangeText={setUserId}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter Post Title"
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={[styles.input, styles.bodyInput]}
          placeholder="Enter Post Body"
          value={body}
          onChangeText={setBody}
          multiline
        />

        <View style={styles.buttonRow}>
          <CustomButton
            title="Submit"
            onPress={handleSubmit}
            backgroundColor="green"
            textColor="#fff"
          />
          <CustomButton
            title="Cancel"
            onPress={() => navigation.navigate('Product')}
            backgroundColor="gray"
            textColor="#fff"
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  headerBar: {
    backgroundColor: 'gray',
    alignItems: 'center',
    paddingVertical: 8,
    marginBottom: 10,
  },
  headerText: { 
    color: '#fff', 
    fontSize: 22, 
    fontWeight: 'bold' },

  form: { padding: 16 },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  bodyInput: { height: 120 },

  buttonRow: {
    flexDirection: 'row',
    justifyContent:'space-around',
    marginTop: 10,
    gap: 10,
  },
});

export default CreatePost;
