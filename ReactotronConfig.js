import { isIOS } from "@react-native-firebase/app/dist/module/common";
import Reactotron from "reactotron-react-native";
import { Is_android, Is_ios } from "./src/constants/platform";
const host = Is_android ? "10.0.2.2" : "localhost";
Reactotron
  .configure({host}) 
  .useReactNative()
  .connect();

console.tron = Reactotron;

export default Reactotron;