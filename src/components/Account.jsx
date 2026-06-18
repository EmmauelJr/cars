import 'react'
import { useEffect, useState } from 'react'
import { CgProfile } from 'react-icons/cg'

const Account = ({ setAccountOpen }) => {

    const [activeTab, setActiveTab] = useState('profile');
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    return (
        <div onClick={() => setAccountOpen(false)}
        className='fixed inset-0 z-100 flex items-center justify-center 
        bg-black/50'>
            <div onClick={(e) => e.stopPropagation()}
            className='bg-white rounded-2xl w-200 max-w-[90%] h-137.5 max-h-[90%] 
            shadow-xl flex flex-col overflow-hidden'>
                
                <div className='flex flex-1 overflow-hidden'>
                    {/* Header */}
                    <div className='w-48 border-r border-gray-100 px-4 py-6 shrink-0'>
                        <h2 className='text-2xl font-semibold text-gray-900 mb-1'>
                            Account
                        </h2>
                        <p className='text-xs text-gray-500 mb-6'>
                            Manage your account info.
                        </p>

                        <nav className='space-y-1'>
                            <button onClick={() => setActiveTab('profile')}
                            className={`w-full flex items-center gap-4
                            text-left px-3 py-2 rounded-lg text-sm transition
                            ${activeTab === 'profile'  
                                ? 'bg-gray-100 text-gray-900 font-medium'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                            >
                                <CgProfile className='text-gray-600' />
                                Profile
                            </button>

                            <button onClick={() => setActiveTab('security')}
                            className={`w-full flex items-center gap-4
                            text-left px-3 py-2 rounded-lg text-sm transition
                            ${activeTab === 'security'  
                                ? 'bg-gray-100 text-gray-900 font-medium'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                            >
                                <CgProfile className='text-gray-600' />
                                Security
                            </button>
                        </nav>
                    </div>

                    {/* content */}
                    <div className='flex-1 overflow-y-auto px-8 py-6'>
                        {activeTab === 'profile' && (
                            <div className='space-y-8'>

                                {/* profile details */}
                                <div>
                                    <h3 className='font-bold text-gray-900 mb-4'>
                                        Profile details
                                    </h3>

                                    <div className='space-y-3'>
                                        <div className='flex items-center justify-between py-2'>
                                            <span className='text-sm font-medium'>
                                                Profile
                                            </span>
                                            
                                            <div className='p-4'>
                                                <div className='flex items-center gap-4 relative'>
                                                    
                                                    {/* avatar */}
                                                    <div
                                                    className='w-10 h-10 rounded-full bg-primary 
                                                    text-white flex items-center justify-center 
                                                    text-2xl'
                                                    >
                                                        {user?.name.charAt(0).toUpperCase()}
                                                    </div>

                                                    <div className='flex flex-col leading-tight'>
                                                        <p className='font-semibold'>
                                                        {user?.name}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            <button 
                                            className='bg-gray-200 px-4 py-2 rounded-lg text-sm
                                            font-medium hover:bg-gray-300'>
                                                Update profile
                                            </button>
                                        </div>
                                    </div>

                                    <div className='border-b border-gray-200' />

                                    {/* email */}
                                    <div className='mt-7 flex items-center justify-between py-2 mb-4'>
                                        <h3 className='font-medium text-gray-900 mb-8'>
                                            Email addresses
                                        </h3>

                                        <div className='flex flex-col items-start'>
                                            <div>
                                                <span className='text-gray-700 font-semibold text-sm'>
                                                    {user?.email}
                                                </span>

                                                <span className='text-xs to-green-600 bg-green-50 px-2 
                                                py-0.5 rounded ml-1'>
                                                    primary
                                                </span>
                                            </div>

                                            <button className='text-xs font-medium mt-4'>
                                                + Add email address
                                            </button>
                                        </div>

                                        <span className='text-gray-400 mb-8 cursor-pointer'>
                                            ...
                                        </span>
                                    </div>

                                    <div className='border-b border-gray-200' />

                                    {/* connected accounts */}
                                    <div>
                                        <h3>
                                            Connected accounts
                                        </h3>
                                    </div>
                            
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Account
