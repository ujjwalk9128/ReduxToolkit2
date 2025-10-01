import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

import { fetchPosts } from '../../src/redux/actions/dummyThunks';
import Header from './Header';
import CustomButton from './CustomButton';

const Product = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { posts, loading, error } = useSelector(state => state.dummy);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView contentContainerStyle={styles.list}>
        {posts.map(post => (
          <TouchableOpacity
            key={post.id}
            style={styles.card}
            activeOpacity={0.6}
            onPress={() => navigation.navigate('Details', { postId: post.id })}
          >
            <Text>User ID: {post.userId}</Text>
            <Text style={styles.title}>{post.title}</Text>
            <Text>{post.body}</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.footerBtn}>
          <CustomButton
            title="Finish"
            onPress={() => navigation.navigate('D')}
            backgroundColor="blue"
            textColor="#fff"
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  errorText: { color: 'red', fontSize: 16 },

  list: {
    padding: 16,
    paddingBottom: 100,
  },

  card: {
    backgroundColor: '#f2f2f2',
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },

  title: { fontWeight: 'bold', marginTop: 4, marginBottom: 4 },

  footerBtn: {
    marginTop: 20,
    marginBottom: 40,
    alignItems: 'center',
  },
});

export default Product;
