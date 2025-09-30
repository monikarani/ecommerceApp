import * as React from 'react';
import { SafeAreaView } from 'react-native';
import { Colors } from '../utils';
import { Loader } from '../components/atoms';
import { StatusBar } from 'react-native';
import propTypes from 'prop-types';
import { useSelector } from 'react-redux';

export const ComponentWrapper = (props) => {
  // const { edges } = props.children.props;
  const loader = useSelector((state) => state.commonReducer.isLoader);
  // const loader = false

  return (
    <SafeAreaView
      // edges={edges}
      style={{ flex: 1, backgroundColor: Colors.APP_BG }}>
      {/* {loader && <Loader />} */}
      <StatusBar 
      backgroundColor={props.statusBarColor}
       barStyle='dark-content' />
      {props.children}
    </SafeAreaView>
  );
};

ComponentWrapper.propTypes = {
  statusBarColor: propTypes.string
}

ComponentWrapper.defaultProps = {
  statusBarColor: Colors.OTHER_SCREENS_STATUS_BAR_COLOR
}
