import * as React from 'react';
import {Colors, IMAGES, NAV_SCREEN_NAME} from '../utils';
import {createStackNavigator} from '@react-navigation/stack';
import {Image, Text, TouchableOpacity} from 'react-native';
import {styles} from '../navigation/styles';

import { ComponentWrapper } from './ComponentWrapper';
import ProductList from '../screens/ProductList';
import ProductDetail from '../screens/ProductDetail';
import CartScreen from '../screens/CartScreen';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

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
    title:'Products'
  },
  {
    name:  NAV_SCREEN_NAME.PRODUCT_DETAIL,
    component: (props) => {
      return (
        <ComponentWrapper statusBarColor={Colors.LOGIN_SCREEN_STATUS_BAR_COLOR}>
          <ProductDetail {...props} />
        </ComponentWrapper>
      );
    },
     title:'Product Detail'
  },
   {
    name:  NAV_SCREEN_NAME.CART_SCREEN,
    component: (props) => {
      return (
        <ComponentWrapper statusBarColor={Colors.LOGIN_SCREEN_STATUS_BAR_COLOR}>
          <CartScreen {...props} />
        </ComponentWrapper>
      );
    },
     title:'My Cart'
  },
 
];

export const PublicRoute = props => {
      const {cartItems} = useSelector(state => state.ProcductReducer);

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
        const isHeader = true;
        return (
          <Stack.Screen
            key={index}
            name={item.name}
            options={optionProps => {
              const {navigation} = optionProps;
              return {
                headerShown: isHeader,
                headerTitleAlign: item?.name!==NAV_SCREEN_NAME.PRODUCT_LIST&&'center', // centers the title
              headerTitle: item?.title, // set the title here
              headerTintColor: Colors.text_color,
                headerTintColor: Colors.text_color,
                headerBackTitle: '',
                headerBackTitleVisible: false,
                headerStyle: customHeadetStyle,
                headerLeftContainerStyle: {
                  marginLeft: 12,
                },
                headerLeft: props => (
                  <>
                  {
                    item?.name!==NAV_SCREEN_NAME.PRODUCT_LIST&&
                    <TouchableOpacity
                    style={styles.backBtnStyle}
                    onPress={() =>{
                      if(item?.name==NAV_SCREEN_NAME.CART_SCREEN){
                        navigation.navigate(NAV_SCREEN_NAME.PRODUCT_LIST)
                      }else{
                       navigation.goBack()
                      }
                       }}>
                    <Image source={IMAGES.BACK_ICON} style={styles.backStyle} />
                  </TouchableOpacity>
                  }
                  </>
                  
                ),
                headerRight: () => (
                  <>
                   {item?.name!==NAV_SCREEN_NAME.CART_SCREEN&& <TouchableOpacity style={{ marginRight: 16 }} onPress={()=>{navigation.navigate(NAV_SCREEN_NAME.CART_SCREEN)}}>
                    <Image source={IMAGES.CART_ICON} style={styles.cartIcontyle} />
                    {cartItems?.length>0&&<Text style={styles.cartItemCount} >{cartItems?.length}</Text>}
                  </TouchableOpacity>}
                  </>
                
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
