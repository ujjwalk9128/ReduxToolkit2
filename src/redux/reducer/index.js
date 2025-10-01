// root reducer... combined reducer 

// src/redux/index.js
import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import dummyReducer from './dummySlice';

const rootReducer = combineReducers({
  dummy: dummyReducer,
});

const store = configureStore({
  reducer: rootReducer,
});

export default store;
