// import { useState } from "react";
// import Field from "@/components/Field";
// import Loading from "../Loading";
// import { toast } from "react-hot-toast";
// type ResetPasswordProps = {};

// const ResetPassword = ({}: ResetPasswordProps) => {
//     // const [email, setEmail] = useState<string>("");
//     const [form, setForm] = useState({
//         email: "",
//         newPassword: "",
//         otp: "",
//     });
//     const [loading, setLoading] = useState<boolean>(false);

//     const handleSubmit = async (e: any) => {
//         e.preventDefault();
//         setLoading(true);
//         try {
//             const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/reset-password`, {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({ email: form.email, newPassword: form.newPassword, otp: form.otp }),
//             });
//             const data = await res.json();
//             if(!res.ok) {
//                 throw new Error(data.message);
//             }

//             toast.success("Password reset link sent to your email");
//         } catch (error:any) {
//             toast.error(error.message);
//         }
//         finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <form action="" onSubmit={handleSubmit}>
//             <div className="mb-8 text-center text-h3">
//           Reset password?
//         </div>
//             <Field
//                 className="mb-3.5"
//                 label="Email"
//                 placeholder="Enter email"
//                 value={form.email}
//                 onChange={(e: any) => setForm({...form, email: e.target.value})}
//                 required
//             />
//             <Field
//                 className="mb-3.5"
//                 label="New Password"
//                 placeholder="Enter new password"
//                 value={form.newPassword}
//                 onChange={(e: any) => setForm({...form, newPassword: e.target.value})}
//                 required
//             />
//             <Field
//                 className="mb-3.5"
//                 label="OTP"
//                 placeholder="Enter OTP"
//                 value={form.otp}
//                 onChange={(e: any) => setForm({...form, otp: e.target.value})}
//                 required
//             />

//             <button
//             className="w-full px-4 py-2 text-white transition-colors bg-black rounded-md hover:bg-n-8/75 items-center justify-center disabled:opacity-50 text-center flex"
//             disabled={loading}
//             type="submit">
//                 {loading ? <Loading /> : "Change Password"}
//             </button>
//         </form>
//     );
// };

// export default ResetPassword;








import React, { useState } from "react";
import axios from "axios";
import Image from "@/components/Image";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

type ForgotPasswordProps = {};

function ResetPassword(props: ForgotPasswordProps) {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [verificationCode, setVerificationCode] = useState<string[]>([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [step, setStep] = useState<number>(1);
  const [error, setError] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const router = useRouter();

  const handleSubmit = async () => {
    if (!email.trim()) {
      setError("Email is required");
      toast.error("Email is required");
      return;
    }
  
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/forget-password`,
        { email }
      );
      if (response?.data?.status == "Success") {
        toast.success(`${response?.data?.message}`);
        setStep(2);
      } else {
        setError(response?.data?.message || "Error initiating password reset");
        toast.error(response?.data?.message || "Error initiating password reset");
      }
    } catch (error) {
      setError("Error initiating password reset");
      toast.error("Error initiating password reset");
    }
  };
  
  const handleVerify = async () => {
    if (!password.trim() || !confirmPassword.trim()) {
      setError("Both password fields are required");
      toast.error("Both password fields are required");
      return;
    }
  
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      toast.error("Passwords do not match");
      return;
    }
  
    const code = verificationCode.join("");
    if (code.length < 6) {
      setError("Please enter the 6-digit verification code");
      toast.error("Please enter the 6-digit verification code");
      return;
    }
  
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/reset-password`,
        {
          email,
          newPassword: password,
          otp: code,
        }
      );
      if (response.statusText === "OK") {
        toast.success(response?.data?.message);
        router.push("/");
      } else {
        setError(response?.data?.message || "Error resetting password");
        toast.error(response?.data?.message || "Error resetting password");
      }
    } catch (error) {
      console.error("Error verifying code:", error);
      setError("Error verifying code");
      toast.error("Error verifying code");
    }
  };  

  const handleCodeChange = (index: number, value: string) => {
    if (/^\d*$/.test(value)) {
      const newCode = [...verificationCode];
      newCode[index] = value;
      setVerificationCode(newCode);
      if (value !== "" && index < 5) {
        document.getElementById(`code-${index + 1}`)?.focus();
      }
    }
  };

  const handleKeyPress = (
    event: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (event.key === "Backspace" && !verificationCode[index] && index > 0) {
      document.getElementById(`code-${index - 1}`)?.focus();
    }
  };

  return (
    <div className="h-full flex items-center justify-center bg-[#F0F3F8] dark:!bg-n-8 rounded-2xl p-6">
      <div className="w-full max-w-2xl px-10 py-4">
        {/* <div className="flex items-center justify-center h-24">
          <Image
            src="/images/site-logo.png"
            alt="inso"
            width={130}
            height={100}
          />
        </div> */}
        <h1 className="text-center text-h4 mb-10 font-semibold text-n-7 dark:text-n-2">
          {step === 1 && "Forgot your password?"}
          {step === 2 && "Reset password?"}
        </h1>
        {step === 1 && (
          <div className="flex flex-col gap-6">
            <input
              type="email"
              placeholder="Email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-n-8 dark:border-n-5 dark:focus:ring-n-2"
            />
            <button
              onClick={handleSubmit}
              className="w-full px-4 py-3 transition-colors bg-black rounded-xl hover:bg-n-6 text-n-2 items-center justify-center text-center flex cursor-pointer"
            >
              Submit
            </button>
          </div>
        )}
        {step === 2 && (
          <div className="flex flex-col space-y-5">
            <div className="flex flex-wrap gap-6 justify-center mb-3">
              <div className="flex-col gap-3 space-y-6 mb-4 w-full">
                <input
                  type="password"
                  placeholder="New Password"
                  value={password}
                  required
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-n-8 dark:border-n-5 dark:focus:ring-n-2"
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  required
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-n-8 dark:border-n-5 dark:focus:ring-n-2"
                />
              </div>
              <div className="flex items-stretch gap-4">
                {verificationCode.map((digit, index) => (
                  <input
                    key={index}
                    id={`code-${index}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyPress(e, index)}
                    className="w-full text-center py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-n-8 dark:border-n-5 dark:focus:ring-n-2"
                  />
                ))}
              </div>
            </div>
            <button
              onClick={handleVerify}
              className="w-full px-4 py-3 transition-colors bg-black rounded-xl hover:bg-n-6 text-n-2 items-center justify-center text-center flex cursor-pointer"
            >
              Reset Password
            </button>
            <div className="flex flex-col justify-center gap-0 leading-5 py-5">
              <p className="text-center text-[18px] mb-5 font-semibold text-n-7 dark:text-n-2">
                OTP is valid for 10 minutes.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResetPassword;
