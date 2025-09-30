import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { View ,} from 'react-native';
import { PrivateRoute } from '../navigation/PrivateRoute';
import { PublicRoute } from '../navigation/PublicRoute';
import { useSelector, useDispatch } from 'react-redux';
import { Colors, CACHE, CACHE_KEY, setClientToken } from '../utils';
import { navigationRef } from '../services';
// import SplashScreen from 'react-native-splash-screen';
import { ACTION_TYPES } from '../actions/actionTypes';
import { Loader } from '../components/atoms';
const Navigation = props => {
  const {isLoader} = useSelector((state) => state.commonReducer);
  const [isAuth, setIsAuth] = useState(false);
  const [loadComp, setLoadComponent] = useState(false);

  const dispatch = useDispatch();

  return (
    <View style={{ flex: 1, backgroundColor: Colors.WHITE }}>
       {isLoader && <Loader />}
      <NavigationContainer ref={navigationRef}>
        {isAuth ? <PrivateRoute  /> : <PublicRoute />}
      </NavigationContainer>
    </View>
  );
};

export default Navigation;
