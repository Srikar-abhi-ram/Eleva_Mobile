import { auth } from './firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

const handleLogin = async () => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    console.log("Logged in!");
  } catch (err) {
    console.error("Login error:", err.message);
  }
};

export default handleLogin;