'use client'
import LoginModal from '@/components/Auth/Login';
import RegisterModal from '@/components/Auth/Register';
import Profile from '@/components/Header/Profile';
import Logo from '@/components/Logo';
import { userController } from "@/hooks/user/controller";
import { useSession } from "next-auth/react";
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { getUserData } from '../../lib/actions';

interface HeaderProps {
  visible: boolean;
  onClick: () => void;
}


const Header: React.FC<HeaderProps> = ({ visible, onClick }) => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const { data: session } = useSession();
  const dispatch = useDispatch();
  
  useEffect(() => {
    if(session)
        getUserData(session.user.email).then((data) => {
            dispatch(userController.actions.setUserProfile(data));
        });
  }, [session,dispatch]);




  return (
    <div className="absolute top-0 left-0 right-0 z-10 flex items-center h-16 border-b border-n-3 bg-n-1 rounded-t-xl md:justify-between md:px-3 dark:bg-n-6 dark:border-n-5 md:fixed md:z-30 md:rounded-none">
      <div className={`grid grid-cols-3 w-full px-3 ${session ? "" : "sm:grid-cols-2 md:grid-cols-2"}`}>

        <div className={`flex items-center ${session ? "" : "sm:hidden md:hidden"}`}> 
          <a href="/">
            <Image src="/newchat.svg" width={32} height={32} style={{ borderRadius: 20 }} alt="" />
          </a>
        </div>

        <div className="flex items-center justify-center sm:justify-start md:justify-start">
          <Logo />
        </div>

        <div className="flex items-center gap-4 sm:gap-1 md:gap-2 justify-end">
          {session ? (
            <Profile />
          ) : (
            <>
              <button
                onClick={() => setIsLoginOpen(true)}
                className="px-4 py-2 mr-2 text-white transition-colors bg-black rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                Login
              </button>
              <button
                onClick={() => setIsRegisterOpen(true)}
                className="px-4 py-2 text-white transition-colors bg-black rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                Register
              </button>
            </>
          )}
        </div>

      </div>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      <RegisterModal isOpen={isRegisterOpen} onClose={() => setIsRegisterOpen(false)} />
    </div>
  );
};

export default Header;