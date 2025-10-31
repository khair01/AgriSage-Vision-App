// firebaseConfig.js
import { firebase } from '@react-native-firebase/app';
import auth from '@react-native-firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAaNXBIfedqTI18tUxzq0AL_NoBS1LFvCA",
  authDomain: "agri-sage-auth.firebaseapp.com",
  projectId: "agri-sage-auth",
  storageBucket: "agri-sage-auth.firebasestorage.app",
  messagingSenderId: "275697990777",
  appId: "1:275697990777:android:8e32332ac8e807df9a68a8",
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export { auth };
