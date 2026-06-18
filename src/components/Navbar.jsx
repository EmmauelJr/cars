import 'react'
import { assets, menuLinks } from '../assets/assets'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react';
import { FiLogOut, FiSettings } from 'react-icons/fi';

const Navbar = ({ setShowLogin, setAccountOpen }) => {

    const location = useLocation(); 
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    const dropdownRef = useRef();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    // close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && ! 
            dropdownRef.current.contains(event.target)) {
                setOpen(false)
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, [])

  return (
    <div className={`flex items-center justify-between px-6 
    md:px-16 lg:gap-x-24 xl:px-32 py-4 text-gray-600 border-b 
    border-borderColor relative transition-all 
    ${location.pathname === '/' &&'bg-light'}`}>
        <Link 
            to='/'>
            <img 
                src={assets.logo} 
                alt="" 
                className='h-8'
            />
        </Link>

        <div className={`max-sm:fixed max-sm:h-screen 
        max-sm:w-full max-sm:top-16 max-sm:border-t 
        border-borderColor right-0 flex flex-col sm:flex-row
        items-start sm:items-center gap-4 sm:gap-8 max-sm:p-4
        transition-all duration-300 z-50 ${location.pathname     
        === '/' ? 'bg-light' : 'bg-white'} ${open ? 
        'max-sm:translate-x-0' : 'max-sm:translate-x-full'}`}>
            {menuLinks.map((link, index) => (
                <Link key={index} to={link.path}>
                    {link.name}
                </Link>
            ))}

            <div className='hidden lg:flex items-center text-sm
            gap-2 border border-borderColor px-3 rounded-full
            max-w-56'>
                <input 
                    type="text"
                    className='py-1.5 w-full bg-transparent
                    outline-none placeholder-gray-500'
                    placeholder='Search products'
                />
                <img src={assets.search_icon} alt="search" />
            </div>

            <div className='flex max-sm:flex-col items-start 
            sm:items-center gap-6'>
                <button 
                    onClick={() => navigate('/owner')}
                    className='cursor-pointer'>
                    Dashboard
                </button>
                {
                    user ? (
                        <div className='relative'>

                            <div onClick={() => setOpen(!open)}
                            className='w-10 h-10 rounded-full bg-primary 
                            text-white flex items-center justify-center 
                            text-2xl cursor-pointer'
                            >
                                {user.name.charAt(0).toUpperCase()}
                            </div>

                            {/* dropdown */}
                            {open && (
                                <div className='absolute right-0 mt-3 w-60 bg-white 
                                border border-borderColor shadow-lg rounded-xl 
                                z-50 overflow-hidden'>

                                    {/* user info */}
                                    <div className='p-4 border-b border-gray-200'>
                                        <div className='flex items-center gap-4 relative'>
                                            
                                            {/* avatar */}
                                            <div
                                            className='w-10 h-10 rounded-full bg-primary 
                                            text-white flex items-center justify-center 
                                            text-2xl'
                                            >
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>

                                            <div className='flex flex-col leading-tight'>
                                                <p className='font-semibold'>
                                                {user?.name}
                                                </p>

                                                <p className='text-xs text-gray-500'>
                                                    {user?.email}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <button 
                                    onClick={() => {
                                        setOpen(false);
                                        setAccountOpen(true)
                                        setAccountOpen(true)
                                    }}
                                    className='w-full flex items-center gap-5 text-left px-5 py-3 
                                    hover:bg-gray-100 text-sm border-b border-gray-200'
                                    >
                                        <FiSettings className='text-black' />
                                        Manage Account
                                    </button>

                                    <button 
                                    onClick={() => {
                                        setOpen(false);
                                        localStorage.removeItem("user");
                                        setUser(null);
                                        navigate('/');
                                    }}
                                    className='w-full flex items-center gap-5 text-left px-5 py-3 
                                    hover:bg-gray-100 text-red-500 text-sm'
                                    >
                                        <FiLogOut className='text-red-500' />
                                        Sign Out
                                    </button>
                                </div>
                            )}
                        </div>
                        
                    ) : (
                        <button 
                            onClick={() => setShowLogin(true)}
                            className='cursor-pointer px-8 py-2 
                            bg-primary hover:bg-primary-dull 
                            transition-all text-white rounded-2xl'>
                            Login
                        </button>
                    )
                }
            </div>
        </div>

        <button 
            className='sm:hidden cursor-pointer'
            aria-label='Menu'
            onClick={() => setOpen(!open)}>
            <img 
                src={open ? assets.close_icon : 
                assets.menu_icon} 
                alt="menu" />
        </button>
      
    </div>
  )
}

export default Navbar