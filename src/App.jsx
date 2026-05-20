import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from './components/Layout';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Tutors from './pages/Tutors';
import Login from './pages/Login';
import Register from './pages/Register';
import AddTutor from './pages/AddTutor';
import MyTutors from './pages/MyTutors';
import MyBookedSessions from './pages/MyBookedSessions';
import TutorDetails from './pages/TutorDetails';
import NotFound from './pages/NotFound';

const DynamicTitle = () => {
  const location = useLocation();
  
  useEffect(() => {
    const path = location.pathname;
    let title = 'MediQueue | Tutor Booking';
    
    if (path === '/') title = 'MediQueue | Home';
    else if (path === '/tutors') title = 'MediQueue | Find Tutors';
    else if (path === '/login') title = 'MediQueue | Login';
    else if (path === '/register') title = 'MediQueue | Register';
    else if (path === '/add-tutor') title = 'MediQueue | Add Tutor';
    else if (path === '/my-tutors') title = 'MediQueue | My Tutors';
    else if (path === '/my-booked-sessions') title = 'MediQueue | Booked Sessions';
    else if (path.startsWith('/tutor/')) title = 'MediQueue | Tutor Details';
    
    document.title = title;
  }, [location]);

  return null;
};

function App() {
  return (
    <BrowserRouter>
      <DynamicTitle />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tutors" element={<Tutors />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          
          <Route path="add-tutor" element={<PrivateRoute><AddTutor /></PrivateRoute>} />
          <Route path="my-tutors" element={<PrivateRoute><MyTutors /></PrivateRoute>} />
          <Route path="my-booked-sessions" element={<PrivateRoute><MyBookedSessions /></PrivateRoute>} />
          <Route path="tutor/:id" element={<PrivateRoute><TutorDetails /></PrivateRoute>} />
          
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
