import {  applyMiddleware, compose } from "redux";
import { configureStore } from '@reduxjs/toolkit'
import logger from 'redux-logger'

import thunk from "redux-thunk";
import rootReducer from "../reducers";

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const middleware = [thunk]

const store = configureStore({
  reducer:rootReducer,
  middleware:(getDefaultMiddleware)=>getDefaultMiddleware().concat(logger)
});

export default store;
