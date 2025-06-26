import { useState } from "react";
import axios from "axios";
import Field from "@/components/Field";
import Icon from "@/components/Icon";
import Loading from "@/components/Loading";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-hot-toast";

type DeleteAccountProps = {
  _id: string;
};

const DeleteAccount = ({ _id }: DeleteAccountProps) => {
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

  const handleLogout = async () => {
    const data = await signOut({ redirect: false, callbackUrl: "/" });
    setTimeout(() => {
      window.location.href = data.url;
    }, 100);
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/delete-account-otp/${_id}`
      );
      console.log("Account delete data:", response.data);
      if (response?.data?.status == "Success") {
        toast.success(`${response?.data?.message}`);
        setStep(2);
      } else {
        setError(response?.data?.message || "Error Deleting Account");
        toast.error(response?.data?.message || "Error Deleting Account");
      }
    } catch (error) {
      setError("Error Deleting Account");
      toast.error("Error Deleting Account");
    }
  };

  const handleVerify = async () => {
    const code = verificationCode.join("").trim();

  if (code?.length !== 6) {
    toast.error("Please enter your verification code.");
    return;
  }

    try {
      const response = await axios.request({
        method: "DELETE",
        url: `${process.env.NEXT_PUBLIC_API_URL}/auth/delete-account/${_id}`,
        data: { otp: code },
      });

      // console.log("Verification successful:", response.data);

      if (response?.data?.status === "Success") {
        toast.success(`${response?.data?.message}`);
        handleLogout();
      } else {
        setError(response?.data?.message || "Error Deleting Account");
        toast.error(response?.data?.message || "Error Deleting Account");
      }
    } catch (error: any) {
      console.error("Error verifying code:", error);
      setError(error?.response?.data?.error || "Error verifying code");
      toast.error(error?.response?.data?.error || "Error verifying code");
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
    <div>
      {step === 1 && (
        <div>
          <div className="mb-12 pb-12 border-b border-n-3 text-h4 md:text-3xl md:mb-2 md:pb-4 lg:mb-8 lg:pb-8 dark:border-n-5">
            We’re sorry to see you go
          </div>
          <div className="mb-12 text-base-1 text-n-4 dark:text-n-2/75 lg:mb-8">
          Warning: Deleting your account will permanently remove all your data, including your profile, conversations, comments, and other associated information. This action is irreversible. Are you sure you want to proceed?
          </div>
          {/* <Field
                className="mb-8"
                label="Your password"
                note="Minimum 12 characters"
                placeholder="Password"
                type="password"
                icon="lock-1"
                value={password}
                onChange={(e: any) => setPassword(e.target.value)}
                required
            /> */}
          <div className="flex">
            <button onClick={handleSubmit} className="btn-red dark:shadow-md md:grow">
              <span>Delete my account</span>
              <Icon name="trash-1" />
            </button>
            {/* <button className="btn-stroke dark:hover:text-n-2 ml-3">Cancel</button> */}
          </div>
        </div>
      )}
      {step === 2 && (
        <div className="h-max flex-col items-center justify-center px-12 py-10">
          <h3 className="text-3xl font-semibold text-center mb-14">
            Enter OTP
          </h3>
          <div className="flex items-stretch gap-4 mb-10 justify-center">
            {verificationCode.map((digit, index) => (
              <input
                key={index}
                id={`code-${index}`}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleCodeChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyPress(e, index)}
                className="w-full px-5 py-5 border dark:border-n-13 border-b-black dark:border-b-white rounded-md text-center text-lg bg-transparent"
              />
            ))}
          </div>
          <button
            onClick={handleVerify}
            className="w-full py-[10px] bg-black hover:bg-n-6 text-n-2 font-semibold tracking-widest rounded-lg"
          >
            Verify Code
          </button>
          <div className="flex flex-col justify-center gap-0 leading-5 pt-7">
            <p className="text-md text-center text-n-4 dark:text-n-2/75 dark:text-n-10">
              Code is valid for 10 minutes.
            </p>
            {/* <p className="text-md text-center text-gray-600">
                Click here to resend the code.
              </p> */}
          </div>
        </div>
      )}
    </div>
  );
};

export default DeleteAccount;
