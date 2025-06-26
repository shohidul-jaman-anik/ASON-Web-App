// "use client";
// import LoginModal from "@/components/Auth/Login";
// import RegisterModal from "@/components/Auth/Register";
// import Profile from "@/components/Header/Profile";
// import Logo from "@/components/Logo";
// import { userController } from "@/hooks/user/controller";
// import { useSession } from "next-auth/react";
// import Image from "next/image";
// import React, { useEffect, useState, useCallback } from "react";
// import { getUserData } from "../../lib/actions";
// import { useRouter } from "next/navigation";
// import { useSelector, useDispatch } from "react-redux";
// import { clearMessages } from "@/hooks/chat/controller";

// interface HeaderProps {
//   visible: boolean;
//   onClick: () => void;
// }

// const Header: React.FC<HeaderProps> = ({ visible, onClick }) => {
//   const router = useRouter();
//   const [isLoginOpen, setIsLoginOpen] = useState(false);
//   const [isRegisterOpen, setIsRegisterOpen] = useState(false);
//   const { data: session } = useSession();
//   const dispatch = useDispatch();

//   useEffect(() => {
//     if (session)
//       getUserData(session.user.email).then((data) => {
//         dispatch(userController.actions.setUserProfile(data));
//       });
//   }, [session, dispatch]);

//   const submitNewChatForm = useCallback(() => {
//     if(session){
//       router.push("/");
//       dispatch(clearMessages());
//     }
//     else{
//     dispatch(clearMessages());
//     }
//   }, [router, dispatch, session]);

//   // absolute top-0 left-0 right-0
//   return (
//     <div className="z-10 flex items-center h-16 border-b border-n-3 bg-n-1 rounded-t-xl md:justify-between md:px-3 dark:bg-n-6 dark:border-n-5 md:fixed md:z-30 md:rounded-none">
//       <div
//         className={`grid grid-cols-3 w-full px-3 ${
//           session ? "" : "sm:grid-cols-2 md:grid-cols-2"
//         }`}
//       >
//         <div
//           className={`flex items-center ${
//             session ? "" : "sm:hidden md:hidden"
//           }`}
//         >
//           <button
//             onClick={submitNewChatForm}
//             style={{ background: "none", border: "none", cursor: "pointer" }}
//           >
//             <Image
//               src="/newchat.svg"
//               width={32}
//               height={32}
//               style={{ borderRadius: 20 }}
//               alt="New Chat"
//             />
//           </button>
//         </div>

//         <div className="flex items-center justify-center sm:justify-start md:justify-start">
//           <Logo />
//         </div>

//         <div className="flex items-center gap-4 sm:gap-1 md:gap-2 justify-end">
//           {session ? (
//             <Profile />
//           ) : (
//             <>
//               <button
//                 onClick={() => setIsLoginOpen(true)}
//                 className="px-4 py-2 mr-2 text-white transition-colors bg-black rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
//               >
//                 Login
//               </button>
//               <button
//                 onClick={() => setIsRegisterOpen(true)}
//                 className="px-4 py-2 text-white transition-colors bg-black rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
//               >
//                 Register
//               </button>
//             </>
//           )}
//         </div>
//       </div>

//       <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
//       <RegisterModal
//         isOpen={isRegisterOpen}
//         onClose={() => setIsRegisterOpen(false)}
//       />
//     </div>
//   );
// };

// export default Header;





"use client";
import LoginModal from "@/components/Auth/Login";
import RegisterModal from "@/components/Auth/Register";
import Profile from "@/components/Header/Profile";
import Logo from "@/components/Logo";
import { userController } from "@/hooks/user/controller";
import { useSession } from "next-auth/react";
import Image from "next/image";
import React, { useEffect, useState, useCallback } from "react";
import { getUserData } from "../../lib/actions";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { clearMessages } from "@/hooks/chat/controller";

interface HeaderProps {
  visible?: boolean;
  onClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ visible, onClick }) => {
  const router = useRouter();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const { data: session } = useSession();
  const dispatch = useDispatch();

  useEffect(() => {
    if (session)
      getUserData(session.user.email).then((data) => {
        dispatch(userController.actions.setUserProfile(data));
      });
  }, [session, dispatch]);

  const submitNewChatForm = useCallback(() => {
    if(session){
      router.push("/");
      dispatch(clearMessages());
    }
    else{
    dispatch(clearMessages());
    }
  }, [router, dispatch, session]);

  // absolute top-0 left-0 right-0
  return (
    <div className={`${session ? "" : "absolute top-0 left-0 right-0"} z-50 flex items-center h-16 md:h-11 border-b border-n-3 dark:border-n-6 bg-n-1 dark:bg-n-6 dark:text-n-2 rounded-t-xl`}>
      {/* flex flex-row-reverse w-full px-3 justify-between items-center */}
      <div
        // className={`grid grid-cols-3 w-full px-3 ${
        //   session ? "" : "sm:grid-cols-2 md:grid-cols-2 flex flex-row-reverse"
        // }`}

        className={`w-full px-3 ${
          session ? "grid grid-cols-3" : "flex flex-row-reverse w-full px-3 justify-between items-center"
        }`}
        
      >
        {/* 1st */}
        <div className="flex items-center gap-4 md:gap-1">
          {session ? (
            <Profile />
          ) : (
            <>
              <button
                onClick={() => setIsLoginOpen(true)}
                className="px-4 py-2 mr-2 md:mr-1 md:px-2 md:py-1 text-white transition-colors bg-black rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 md:!text-[12px]"
              >
                Login
              </button>
              <button
                onClick={() => setIsRegisterOpen(true)}
                className="px-4 py-2 md:px-2 md:py-1 text-white transition-colors bg-black rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 md:!text-[12px]"
              >
                Register
              </button>
            </>
          )}
        </div>


        {/* 2nd */}
        <div className="flex items-center justify-center">
          <Logo />
        </div>



        {/* 3rd */}
        <div
          className={`flex items-center justify-end ${
            session ? "" : ""
          }`}
        >
          <button
            onClick={submitNewChatForm}
            style={{ background: "none", border: "none", cursor: "pointer" }}
          >
            {/* light mood */}
            <Image
              src="/newchat1.svg"
              width={21}
              height={21}
              className="mr-2 dark:hidden block md:w-6 md:h-6"
              // style={{ borderRadius: 20 }}
              alt="New Chat light"
            />
            {/* Dark mood */}
            <Image
              src="/newchat-white.svg"
              width={21}
              height={21}
              className="mr-2 hidden dark:block"
              // style={{ borderRadius: 20 }}
              alt="New Chat dark"
            />
          </button>
        </div>
      </div>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />
    </div>
  );
};

export default Header;







// "use client";
// import LoginModal from "@/components/Auth/Login";
// import RegisterModal from "@/components/Auth/Register";
// import Profile from "@/components/Header/Profile";
// import Logo from "@/components/Logo";
// import { userController } from "@/hooks/user/controller";
// import { useSession } from "next-auth/react";
// import Image from "next/image";
// import React, { useEffect, useState, useCallback } from "react";
// import { getUserData } from "../../lib/actions";
// import { useRouter } from "next/navigation";
// import { useSelector, useDispatch } from "react-redux";
// import { clearMessages } from "@/hooks/chat/controller";

// interface HeaderProps {
//   visible: boolean;
//   onClick: () => void;
// }

// const Header: React.FC<HeaderProps> = ({ visible, onClick }) => {
//   const router = useRouter();
//   const [isLoginOpen, setIsLoginOpen] = useState(false);
//   const [isRegisterOpen, setIsRegisterOpen] = useState(false);
//   const { data: session } = useSession();
//   const dispatch = useDispatch();

//   useEffect(() => {
//     if (session)
//       getUserData(session.user.email).then((data) => {
//         dispatch(userController.actions.setUserProfile(data));
//       });
//   }, [session, dispatch]);

//   const submitNewChatForm = useCallback(() => {
//     if(session){
//       router.push("/");
//       dispatch(clearMessages());
//     }
//     else{
//     dispatch(clearMessages());
//     }
//   }, [router, dispatch, session]);

//   // absolute top-0 left-0 right-0
//   return (
//     <div className="z-10 flex items-center h-16 border-b border-n-3 bg-n-1 rounded-t-xl md:justify-between md:px-3 dark:bg-n-6 dark:border-n-5 md:fixed md:z-30 md:rounded-none">
//       <div
//         className={`grid grid-cols-3 w-full px-3 ${
//           session ? "" : "sm:grid-cols-2 md:grid-cols-2"
//         }`}
//       >
//         <div
//           className={`flex items-center ${
//             session ? "" : "sm:hidden md:hidden"
//           }`}
//         >
//           <button
//             onClick={submitNewChatForm}
//             style={{ background: "none", border: "none", cursor: "pointer" }}
//           >
//             <Image
//               src="/newchat.svg"
//               width={32}
//               height={32}
//               style={{ borderRadius: 20 }}
//               alt="New Chat"
//             />
//           </button>
//         </div>

//         <div className="flex items-center justify-center sm:justify-start md:justify-start">
//           <Logo />
//         </div>

//         <div className="flex items-center gap-4 sm:gap-1 md:gap-2 justify-end">
//           {session ? (
//             <Profile />
//           ) : (
//             <>
//               <button
//                 onClick={() => setIsLoginOpen(true)}
//                 className="px-4 py-2 mr-2 text-white transition-colors bg-black rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
//               >
//                 Login
//               </button>
//               <button
//                 onClick={() => setIsRegisterOpen(true)}
//                 className="px-4 py-2 text-white transition-colors bg-black rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
//               >
//                 Register
//               </button>
//             </>
//           )}
//         </div>
//       </div>

//       <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
//       <RegisterModal
//         isOpen={isRegisterOpen}
//         onClose={() => setIsRegisterOpen(false)}
//       />
//     </div>
//   );
// };

// export default Header;










// "use client";
// import LoginModal from "@/components/Auth/Login";
// import RegisterModal from "@/components/Auth/Register";
// import Profile from "@/components/Header/Profile";
// import Logo from "@/components/Logo";
// import { userController } from "@/hooks/user/controller";
// import { useSession } from "next-auth/react";
// import Image from "next/image";
// import React, { useEffect, useState, useCallback } from "react";
// import { getUserData } from "../../lib/actions";
// import { useRouter } from "next/navigation";
// import { useSelector, useDispatch } from "react-redux";
// import { clearMessages } from "@/hooks/chat/controller";

// interface HeaderProps {
//   visible: boolean;
//   onClick: () => void;
// }

// const Header: React.FC<HeaderProps> = ({ visible, onClick }) => {
//   const router = useRouter();
//   const [isLoginOpen, setIsLoginOpen] = useState(false);
//   const [isRegisterOpen, setIsRegisterOpen] = useState(false);
//   const { data: session } = useSession();
//   const dispatch = useDispatch();

//   useEffect(() => {
//     if (session)
//       getUserData(session.user.email).then((data) => {
//         dispatch(userController.actions.setUserProfile(data));
//       });
//   }, [session, dispatch]);

//   const submitNewChatForm = useCallback(() => {
//     if(session){
//       router.push("/");
//       dispatch(clearMessages());
//     }
//     else{
//     dispatch(clearMessages());
//     }
//   }, [router, dispatch, session]);

//   // absolute top-0 left-0 right-0
//   return (
//     <div className="z-10 flex items-center h-16 border-b border-n-3 bg-n-1 rounded-t-xl md:justify-between md:px-3 dark:bg-n-6 dark:border-n-5 md:fixed md:z-30 md:rounded-none">
//       <div
//         className={`grid grid-cols-3 w-full px-3 ${
//           session ? "" : "sm:grid-cols-2 md:grid-cols-2"
//         }`}
//       >
//         {/* 1st */}
//         <div className="flex items-center gap-4 sm:gap-1 md:gap-2">
//           {session ? (
//             <Profile />
//           ) : (
//             <>
//               <button
//                 onClick={() => setIsLoginOpen(true)}
//                 className="px-4 py-2 mr-2 text-white transition-colors bg-black rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
//               >
//                 Login
//               </button>
//               <button
//                 onClick={() => setIsRegisterOpen(true)}
//                 className="px-4 py-2 text-white transition-colors bg-black rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
//               >
//                 Register
//               </button>
//             </>
//           )}
//         </div>


//         {/* 2nd */}
//         <div className="flex items-center justify-center sm:justify-start md:justify-start">
//           <Logo />
//         </div>



//         {/* 3rd */}
//         <div
//           className={`flex items-center justify-end ${
//             session ? "" : "sm:hidden md:hidden"
//           }`}
//         >
//           <button
//             onClick={submitNewChatForm}
//             style={{ background: "none", border: "none", cursor: "pointer" }}
//           >
//             <Image
//               src="/newchat.svg"
//               width={32}
//               height={32}
//               style={{ borderRadius: 20 }}
//               alt="New Chat"
//             />
//           </button>
//         </div>
//       </div>

//       <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
//       <RegisterModal
//         isOpen={isRegisterOpen}
//         onClose={() => setIsRegisterOpen(false)}
//       />
//     </div>
//   );
// };

// export default Header;
