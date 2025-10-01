import React from 'react';
import { View, StyleSheet } from 'react-native';
import Product from './Product'; 
import { Provider } from 'react-redux';
import store from '../../src/redux/reducer/index';
import Navigation from './Navigation'; 
import Details from './Details';


const App = () => {
  return (
    <Provider store={store}>
      <Navigation />
      {/* <Product/>
      <Details/> */}
    </Provider>
  );
};




const styles = StyleSheet.create({
  container: {
    flex: 1,
  }
});

export default App;
