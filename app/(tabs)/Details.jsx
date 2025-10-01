import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  TextInput,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { fetchPostById } from "../../src/redux/actions/dummyThunks";
import { deletePost, updatePost } from "../../src/redux/reducer/dummySlice";
import Header from "./Header";
import CustomButton from "./CustomButton";

const Details = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const { postId } = route.params;
  const { posts, selectedPost, loading, error } = useSelector(
    (state) => state.dummy
  );

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // If post is already in local state, use it. Otherwise fetch from API.
  useEffect(() => {
    if (postId) {
      const localPost = posts.find((p) => p.id === postId);
      if (localPost) {
        setTitle(localPost.title);
        setBody(localPost.body);
      } else {
        dispatch(fetchPostById(postId));
      }
    }
  }, [postId, posts, dispatch]);

  // Keep selectedPost in sync
  useEffect(() => {
    if (selectedPost) {
      setTitle(selectedPost.title);
      setBody(selectedPost.body);
    }
  }, [selectedPost]);

  const handleDelete = () => {
    dispatch(deletePost(postId));
    navigation.navigate("Product");
  };

  const handleUpdate = () => {
    dispatch(updatePost({ id: postId, title, body }));
    setIsEditing(false);
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>Error: {error}</Text>
      </View>
    );
  }

  if (!title && !body) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.headerWrapper}>
        <Text style={styles.headerText}>Post Details</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.userId}>User ID: {selectedPost?.userId || posts.find(p => p.id === postId)?.userId}</Text>
        {/* <Text style={styles.userId}>Post ID: {postId}</Text> */}

        {isEditing ? (
          <>
            <TextInput
              style={styles.input}
              value={title}
              onChangeText={setTitle}
            />
            <TextInput
              style={[styles.input, { height: 100 }]}
              value={body}
              onChangeText={setBody}
              multiline
            />
          </>
        ) : (
          <>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.body}>{body}</Text>
          </>
        )}
      </View>

      <View style={styles.buttonRow}>
        {isEditing ? (
          <>
            <CustomButton
              title="Save"
              onPress={handleUpdate}
              backgroundColor="green"
              textColor="#fff"
            />
            <CustomButton
              title="Cancel"
              onPress={() => setIsEditing(false)}
              backgroundColor="gray"
              textColor="#fff"
            />
          </>
        ) : (
          <>
            <CustomButton
              title="Edit"
              onPress={() => setIsEditing(true)}
              backgroundColor="orange"
              textColor="#fff"
            />
            <CustomButton
              title="Delete"
              onPress={handleDelete}
              backgroundColor="red"
              textColor="#fff"
            />
            <CustomButton
              title="Back"
              onPress={() => navigation.navigate("Product")}
              backgroundColor="blue"
              textColor="#fff"
            />
          
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flex: 1,
    backgroundColor: "#fff",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  error: {
    color: "red",
  },
  headerWrapper: {
    backgroundColor: "gray",
    alignItems: "center",
    padding: 5,
  },
  headerText: {
    color: "white",
    fontSize: 24,
  },
  card: {
    borderRadius: 10,
    backgroundColor: "#f0f0f0",
    padding: 15,
    marginTop: 8,
  },
  userId: {
    fontSize: 14,
    color: "#333",
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    marginTop: 30,
  },
  body: {
    fontSize: 16,
    lineHeight: 22,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  buttonRow: {
    marginTop: 50,
    marginBottom: 40,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    gap: 10,
  },
});

export default Details;
