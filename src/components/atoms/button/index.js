import React from 'react';
import { StyleSheet, Text, TouchableOpacity, ViewPropTypes, View } from 'react-native';
import propTypes from 'prop-types';
import { fontFamily, fontScale, hp,Colors } from '../../../utils';
 
export const Button = props => {
  const { containerStyle, textStyle, text,onPress } = props;
  return (
    <TouchableOpacity {...props} style={{ ...styles.parentView, ...props.containerStyle }} 
    hitSlop={{top: 20, bottom: 20, left: 50, right: 50}}
      onPress={()=>props.onPress()} activeOpacity={0.4}>
        <View style={styles.container} >
          <Text style={{ ...styles.text, ...textStyle }}>{props.text}</Text>
        </View>
    </TouchableOpacity>
  );
};

Button.propTypes = {
  text: propTypes.string,
  // containerStyle: ViewPropTypes.style,
  textStyle: propTypes.object,
};


const styles = StyleSheet.create({
  parentView: {
    alignSelf: 'stretch'
  },
  container: {
    height: hp(7),
    borderRadius: 8,
    justifyContent: 'center',
  },
  text: {
    color: Colors.WHITE,
    fontFamily: fontFamily.SemiBold,
    fontSize: fontScale(18),
    textAlign: 'center',
    includeFontPadding: false,
  },
});
