import * as React from 'react';
import {Colors, IMAGES, NAV_SCREEN_NAME} from '../utils';
import {createStackNavigator} from '@react-navigation/stack';
import {Image, TouchableOpacity} from 'react-native';
import {styles} from '../navigation/styles';

import { ComponentWrapper } from './ComponentWrapper';
import ProductList from '../screens/ProductList';

const Stack = createStackNavigator();

const stackArray = [
 
 
  {
    name:  NAV_SCREEN_NAME.PRODUCT_LIST,
    component: (props) => {
      return (
        <ComponentWrapper statusBarColor={Colors.LOGIN_SCREEN_STATUS_BAR_COLOR}>
          <ProductList {...props} />
        </ComponentWrapper>
      );
    },
  },
  
 
];

export const PrivateRoute = props => {
  const customHeadetStyle = {
    backgroundColor: Colors.APP_BG,
    shadowOpacity: 0,
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: 'transparent',
  };

  return (
    <Stack.Navigator initialRouteName={NAV_SCREEN_NAME.PRODUCT_LIST}>
      {stackArray.map((item, index) => {
        const isHeader = false;
        return (
          <Stack.Screen
            key={index}
            name={item.name}
            options={optionProps => {
              const {navigation} = optionProps;
              return {
                headerShown: isHeader,
                title: '',
                headerTintColor: Colors.text_color,
                headerBackTitle: '',
                headerBackTitleVisible: false,
                headerStyle: customHeadetStyle,
                headerLeftContainerStyle: {
                  marginLeft: 12,
                },
                headerLeft: props => (
                  <TouchableOpacity
                    style={styles.backBtnStyle}
                    onPress={() => navigation.goBack()}>
                    <Image source={IMAGES.BACK_ICON} style={styles.backStyle} />
                  </TouchableOpacity>
                ),
              };
            }}>
            {p => <item.component {...p} {...props} />}
          </Stack.Screen>
        );
      })}
    </Stack.Navigator>
  );
};
