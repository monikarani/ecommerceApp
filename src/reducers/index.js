// import {combineReducers} from 'redux';
import ProcductReducer from './procductReducer';
import {combineReducers,} from '@reduxjs/toolkit';
import commonReducer from './commonReducer';

const reducers = combineReducers({
  ProcductReducer,
  commonReducer,
});

export default reducers;
