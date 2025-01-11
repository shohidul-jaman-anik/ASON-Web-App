import { useState } from "react";
import Field from "@/components/Field";
import Loading from "../Loading";
import { toast } from "react-hot-toast";
type ResetPasswordProps = {};

const ResetPassword = ({}: ResetPasswordProps) => {
    // const [email, setEmail] = useState<string>("");
    const [form, setForm] = useState({
        email: "",
        newPassword: "",
        otp: "",
    });
    const [loading, setLoading] = useState<boolean>(false);

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/reset-password`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email: form.email, newPassword: form.newPassword, otp: form.otp }),
            });
            const data = await res.json();
            if(!res.ok) {
                throw new Error(data.message);
            }

            toast.success("Password reset link sent to your email");
        } catch (error:any) {
            toast.error(error.message);
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <form action="" onSubmit={handleSubmit}>
            <div className="mb-8 text-center text-h3">
          Reset password?
        </div>
            <Field
                className="mb-3.5"
                label="Email"
                placeholder="Enter email"
                value={form.email}
                onChange={(e: any) => setForm({...form, email: e.target.value})}
                required
            />
            <Field
                className="mb-3.5"
                label="New Password"
                placeholder="Enter new password"
                value={form.newPassword}
                onChange={(e: any) => setForm({...form, newPassword: e.target.value})}
                required
            />
            <Field
                className="mb-3.5"
                label="OTP"
                placeholder="Enter OTP"
                value={form.otp}
                onChange={(e: any) => setForm({...form, otp: e.target.value})}
                required
            />
           
            <button 
            className="w-full px-4 py-2 text-white transition-colors bg-black rounded-md hover:bg-gray-800 items-center justify-center disabled:opacity-50 text-center flex"
            disabled={loading}
            type="submit">
                {loading ? <Loading /> : "Change Password"}
            </button>
        </form>
    );
};

export default ResetPassword;
