import React, { useState } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';
import { toast } from "react-hot-toast";
import Loading from '../Loading';
import { signIn } from "next-auth/react";
import Link from 'next/link';
import { useDispatch } from "react-redux";
import { clearMessages } from "@/hooks/chat/controller";




const LoginModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading,setLoading]= useState(false);
  const dispatch = useDispatch();

  
  const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true)
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });
      // console.log(result);
      if (result?.error) {
        toast.error(result.error);
        return;
      }
      dispatch(clearMessages());
      toast.success('Login successful!');
      onClose();
    } catch (error: any) {
      console.error('An error occurred:', error);
      toast.error('An error occurred:', error.message);
    }
    finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="relative w-full max-w-md p-6 bg-white dark:!bg-n-8 rounded-lg">
        <button onClick={onClose} className="absolute text-gray-500 dark:text-n-2 right-4 top-4 hover:text-gray-700">
          <X size={20} />
        </button>
        
        <h2 className="mb-6 text-2xl font-semibold text-n-7 dark:text-n-2">Login</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-n-2">
             Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-n-8 dark:border-n-5 dark:focus:ring-n-2"
              required
            />
          </div>
          
          <div className="relative">
            <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-n-2">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-n-8 dark:border-n-5 dark:focus:ring-n-2"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex items-center px-3 mt-6 text-gray-600"// Adjust this value to move the icon down
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="mr-2 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-600 dark:text-n-2/75">Remember me</span>
            </label>
            
            <Link href="/reset-password" className="text-sm text-blue-600 dark:text-[#8AB4F8] hover:underline">
              Forgot password?
            </Link>
          </div>
          
          <button
            type="submit"
            className="w-full px-4 py-2 transition-colors bg-black rounded-md hover:bg-n-6 text-n-2 items-center justify-center text-center flex cursor-pointer"
            disabled={!email || !password || loading }
          >
            {/* LOGIN */}
            {loading ? <Loading /> : 'LOGIN'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;