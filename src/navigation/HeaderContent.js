import React, { useState, useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  View,
  TouchableOpacity,
  Image,
  Text} from 'react-native';
import propTypes from 'prop-types';
import { Divider } from '../components/atoms';
import { styles } from './styles';
import { IMAGES } from '../utils';
import { useSelector } from 'react-redux';

export const HeaderContent = props => {
  const chat = useSelector(state => state.chatReducer);
  const insets = useSafeAreaInsets();
  const [isEnable, setSwitchValue] = useState(false);

  useEffect(() => {
   
  }, [])


  return (
    <>
      <View
        style={{
          paddingTop: insets.top,
          ...styles.headerContainer,
        }}>
        <View style={styles.headerTopRow}>
          {props.showBack ?
            <TouchableOpacity onPress={() => props.navigation.goBack()} activeOpacity={0.4}>
              <Image
                resizeMode="contain"
                source={IMAGES.BACK}
                style={styles.menuIcon}
              />
            </TouchableOpacity> :
            <TouchableOpacity activeOpacity={0.4}>
              <Image
                resizeMode="contain"
                source={IMAGES.ICON_MENU}
                style={styles.menuIcon}
              />
            </TouchableOpacity>}
          <View style={styles.headerTitleView}>
              <Text style={styles.headerTitleText} numberOfLines={1}>{props.title}</Text>
            </View>
        </View>
      </View>
      <Divider />
    </>
  );
};

HeaderContent.propTypes = {
  title: propTypes.string,
  showBack: propTypes.bool
}

HeaderContent.defaultProps = {
  title: 'Screen Name',
  showBack: false
}