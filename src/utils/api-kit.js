import axios from "axios";
import store from "../store";


// Create axios client, pre-configured with baseURL
let APIKit = axios.create({
  timeout: 10000,
  headers: {
    app_id: "alexZamble",
    Authorization: ''
  },
});

// Set JSON Web Token in Client to be included in all calls
export const setClientToken = (token) => {
  
  // console.log(' ==== OTK ==== ', store.getState());
  // APIKit.interceptors.request.use(function (config) {
  //   config.headers.Authorization    = `Bearer ${token}`;
  //   try {
  //     if (__DEV__) {
  //       console.log('>>> Config: ', config);
  //     }
  //   } catch (error) { }
  //   return config;
  // });
};

export { APIKit };
