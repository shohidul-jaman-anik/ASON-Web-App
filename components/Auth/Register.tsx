import React, { useState } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { clearMessages } from "@/hooks/chat/controller";


const RegisterModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading,setLoading]= useState(false);
  const dispatch = useDispatch();
  
  const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(password !== confirmPassword){
      toast.error('Password does not match')
      return
    }

    try {
      setLoading(true)
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password ,confirmPassword}),
      });
      const data = await res.json();
      // console.log(data);
      if (!res.ok) {
      toast.error(data.error || 'Registration failed');
      return;
    }
    dispatch(clearMessages());
    toast.success(data?.message || 'Registration successful');
  
    }
    catch (error: any) {
      toast.error('An error occurred:', error.message);
      console.error('An error occurred:', error);
     } finally {
      setLoading(false)
    }

    // Handle form submission
    console.log('Form submitted:', { email, password, confirmPassword });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="relative w-full max-w-md p-6 bg-white rounded-lg dark:!bg-n-8">
        <button onClick={onClose} className="absolute text-gray-500 dark:text-n-2 right-4 top-4 hover:text-gray-700">
          <X size={20} />
        </button>
        
        <h2 className="mb-6 text-2xl font-semibold text-n-7 dark:text-n-2">Register</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full px-3 py-2 border text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div> */}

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
              className="absolute inset-y-0 right-0 flex items-center px-3 mt-5 text-gray-600"
             // Adjust this value to move the icon down
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          
          <div className="relative">
            <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-n-2">
              Confirm Password <span className="text-red-500">*</span>
            </label>
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-n-8 dark:border-n-5 dark:focus:ring-n-2"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 flex items-center px-3 mt-5 text-gray-600"
              mt-5 // Adjust this value to move the icon down
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <div>
            <div></div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-2 mt-12 mb-4 text-white transition-colors bg-black hover:bg-n-6 rounded-md"
          >
            {loading ? 'LOADING' : 'REGISTER'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterModal;