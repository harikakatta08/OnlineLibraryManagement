// import React from 'react'
// import Navbar from './components/navbar/Navbar'
// import { Routes, Route } from 'react-router-dom'
// import Home from './pages/Home'
// import Login from './pages/Login'
// import Signup from './pages/Signup'
// import About from './pages/About'
// import Contact from './pages/Contact'
// import MainPage from './pages/MainPage.jsx'
// import { useSelector } from 'react-redux';
// import { Navigate } from 'react-router-dom'
// import {ToastContainer} from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css';
// import PrivateRoutes from "./utils/PrivateRoutes";
// import FavoritesPage from './pages/FavoritesPage';

// const App = () => {
//   const { token } = useSelector((state) => state.auth);

//   return (
//     <>
//     <ToastContainer position="top-right" autoClose={2000}/>
//     <Routes>
//       <Route path="/" element={<Home/>} />
//       <Route path="/signup" element={<Signup />} />
//       <Route path='/login' element={<Login/>}/>
//       <Route element={<PrivateRoutes />}>
//         <Route path="/main" element={token ? <MainPage /> : <Navigate to="/" />} />
//         <Route path="/favorites" element={<FavoritesPage />} />
//       </Route>
//     </Routes>
//     </>
//   )
// }

// export default App
// import React from 'react'
// import Navbar from './components/navbar/Navbar'
// import { Routes, Route } from 'react-router-dom'
// import Home from './pages/Home'
// import Login from './pages/Login'
// import Signup from './pages/Signup'
// import About from './pages/About'
// import Contact from './pages/Contact'
// import MainPage from './pages/MainPage.jsx'
// import { useSelector } from 'react-redux';
// import { Navigate } from 'react-router-dom'
// import {ToastContainer} from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css';
// import PrivateRoutes from "./utils/PrivateRoutes";
// import FavoritesPage from './pages/FavoritesPage';
// import ForgotPassword from './pages/ForgotPassword';
// import VerifyOtp from './pages/VerifyOtp';
// import ResetPassword from './pages/ResetPassword';
// const App = () => {
//   const { token } = useSelector((state) => state.auth);

//   return (
//     <>
//     <ToastContainer position="top-right" autoClose={2000}/>
//     <Routes>
//       <Route path="/" element={<Home/>} />
//       <Route path="/signup" element={<Signup />} />
//       <Route path='/login' element={<Login/>}/>
//       <Route element={<PrivateRoutes />}>
//         <Route path="/main" element={token ? <MainPage /> : <Navigate to="/" />} />
//         <Route path="/favorites" element={<FavoritesPage />} />
//       </Route>
//     </Routes>
//     </>
//   )
// }

// export default App
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ToastContainer } from 'react-toastify'

import 'react-toastify/dist/ReactToastify.css'

import Navbar from './components/navbar/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import About from './pages/About'
import Contact from './pages/Contact'
import MainPage from './pages/MainPage'
import FavoritesPage from './pages/FavoritesPage'
import PrivateRoutes from './utils/PrivateRoutes'
import ForgotPassword from './pages/ForgotPassword'
import VerifyOtp from './pages/VerifyOtp'
import ResetPassword from './pages/ResetPassword'

const App = () => {
  const { token } = useSelector((state) => state.auth)

  return (
    <>
      <ToastContainer position="top-right" autoClose={2000} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route element={<PrivateRoutes />}>
          <Route path="/main" element={token ? <MainPage /> : <Navigate to="/" />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
