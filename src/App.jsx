import 'react'
import Navbar from './components/Navbar'
import { useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import CarDetails from './pages/CarDetails';
import Cars from './pages/Cars';
import MyBookings from './pages/MyBookings';
import Footer from './components/Footer';
import Layout from './pages/owner/Layout';
import Dashboard from './pages/owner/Dashboard';
import AddCar from './pages/owner/AddCar';
import ManageCars from './pages/owner/ManageCars';
import ManageBookings from './pages/owner/ManageBookings';
import Login from './components/Login';
import Account from './components/Account';
import { Toaster } from 'react-hot-toast';

const App = () => {

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const [showLogin, setShowLogin] = useState(false);
  const isOwnerPath = useLocation().pathname.startsWith('/owner');
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <>
    <Toaster />
      {
        showLogin &&
          <Login 
            setUser={setUser}
            setShowLogin={setShowLogin} 
          />
      }

      {
        accountOpen &&
          <Account 
            setAccountOpen={setAccountOpen}
          />
      }
      
      {
        !isOwnerPath &&
          <Navbar 
            user={user}
            setShowLogin={setShowLogin}
            setAccountOpen={setAccountOpen} 
          />
      }

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/car-details/:id' element={<CarDetails />} />
        <Route path='/cars' element={<Cars />} />
        <Route path='/my-bookings' element={<MyBookings />} />
        <Route path='/owner' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='add-car' element={<AddCar />} />
          <Route path='manage-cars' element={<ManageCars />} />
          <Route path='manage-bookings' element={<ManageBookings />} />
        </Route>
      </Routes>

      {!isOwnerPath && <Footer />}
      
    </>
  )
}

export default App