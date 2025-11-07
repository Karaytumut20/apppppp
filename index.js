/**
 * @format
 */
import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';

// Uygulama giriş noktası (RN burada App'i kaydeder)
AppRegistry.registerComponent(appName, () => App);
