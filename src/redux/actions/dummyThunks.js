// create thunks for accessing

import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchPosts = createAsyncThunk('dummy/fetchPosts', () => {
  return fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      return response.json();
    })
    .then(data => {
      return data; 
    })
    .catch(error => {
      throw new Error('Error fetching data: ' + error.message);
    });
});


// fetch post in single screen called Details

export const fetchPostById = createAsyncThunk(
  'dummy/fetchPostById',
  async (id) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch post details');
    }
    return await response.json();
  }
);