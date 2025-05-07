import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import ChatWithExpert from './pages/ChatWithExpert';
import DiseaseDetectionForm from './pages/DieseaseDetectionForm';
import HistoryPage from './pages/History';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import PrivateRoute from './PrivateRoute';

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/login' element={<Login />} />

          
          <Route element={<PrivateRoute />}>
            <Route path='/detect-disease' element={<DiseaseDetectionForm />} />
            <Route path='/history' element={<HistoryPage />} />
            <Route path='/chatexpert'element={<ChatWithExpert/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
