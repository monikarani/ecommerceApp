
import React, { useEffect } from "react";
import Navigation from "./src/navigation/index";
import { AppState, LogBox } from "react-native";

LogBox.ignoreAllLogs();
const App = (props) => {
 
  return (<>
   <Navigation {...props} />
  </>);
};

export default App;