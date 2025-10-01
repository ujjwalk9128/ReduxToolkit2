// configure store
// src/index.js
import React from 'react';
import { Provider } from 'react-redux';
import store from './redux';
import Navigation from './Navigation'; 
import Details from '../../app/(tabs)/Details';

const App = () => {
  return (
    <Provider store={store}>
      <Navigation />
      <Product/>
      <Details/>
    </Provider>
  );
};

export default App;
