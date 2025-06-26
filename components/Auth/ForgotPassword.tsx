import { useState } from "react";
import Field from "@/components/Field";
import Loading from "../Loading";
import { toast } from "react-hot-toast";
type ForgotPasswordProps = {};

const ForgotPassword = ({}: ForgotPasswordProps) => {
    const [email, setEmail] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/forget-password`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email }),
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
            <div className="mb-8 md:mb-5 text-center text-h3 md:!text-2xl">
          Forot your password?
        </div>
            <Field
                className="mb-3.5"
                label="Email"
                placeholder="Enter email"
                value={email}
                onChange={(e: any) => setEmail(e.target.value)}
                required
            />
           
            <button 
            className="w-full px-4 py-2 text-white transition-colors bg-black rounded-md hover:bg-n-8/75 items-center justify-center disabled:opacity-50 text-center flex"
            disabled={loading}
            type="submit">
                {loading ? <Loading /> : "Send OTP"}
            </button>
        </form>
    );
};

export default ForgotPassword;
