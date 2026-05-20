import { createContext, useState, useEffect, useContext } from 'react';
import { auth } from '../utils/firebase';
import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut 
} from 'firebase/auth';
import api from '../utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [loading, setLoading] = useState(true);

  const handleAuthResponse = (data) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data));
    setUser(data);
  };

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const { displayName, email, photoURL } = result.user;
    
    const { data } = await api.post('/auth/social-login', {
      name: displayName,
      email,
      photoUrl: photoURL
    });
    
    handleAuthResponse(data);
    return data;
  };

  const loginWithEmail = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    handleAuthResponse(data);
    return data;
  };

  const registerWithEmail = async (name, email, password, photoUrl) => {
    const { data } = await api.post('/auth/register', { name, email, password, photoUrl });
    handleAuthResponse(data);
    return data;
  };

  const logOut = async () => {
    try {
      await signOut(auth);
    } catch {
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const value = {
    user,
    loading,
    signInWithGoogle,
    loginWithEmail,
    registerWithEmail,
    logOut
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
