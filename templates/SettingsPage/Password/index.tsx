import { useState } from "react";
import Field from "@/components/Field";
import Icon from "@/components/Icon";
import Loading from "@/components/Loading";
import { toast } from "react-hot-toast";

const Password = ({ _id }: { _id: string }) => {
  const [oldPassword, setOldPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handlePasswordChange = async (e: any) => {
    e.preventDefault();

    if (!oldPassword.trim() || !newPassword.trim() || !confirmPassword.trim()) {
      toast.error("All fields are required");
      return;
    }

    if (newPassword.trim().length < 6) {
      toast.error("New password at least 6 characters long");
      return;
    }

    if (newPassword.trim() !== confirmPassword.trim()) {
      toast.error("New and confirm password do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/change-password/${_id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            oldPassword: oldPassword.trim(),
            newPassword: newPassword.trim(),
          }),
        }
      );

      const data = await res.json();
      if (res.ok) {
        console.log("Success:", data);
        toast.success("Password changed successfully");
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        console.log("Error:", data);
        toast.error(data.error || "Failed to change password");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong, please try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="" action="">
      <div className="mb-12 text-h4 md:text-2xl lg:mb-8">Password</div>
      <Field
        className="mb-10 lg:mb-8"
        label="Password"
        placeholder="Password"
        type="password"
        icon="lock-1"
        value={oldPassword}
        onChange={(e: any) => setOldPassword(e.target.value)}
        required
      />
      <Field
        className="mb-10 lg:mb-8"
        label="New password"
        placeholder="New password"
        note="Minimum 12 characters"
        type="password"
        icon="lock-1"
        value={newPassword}
        onChange={(e: any) => setNewPassword(e.target.value)}
        required
      />
      <Field
        className="mb-10 lg:mb-8"
        label="Confirm new password"
        placeholder="Confirm new password"
        note="Minimum 12 characters"
        type="password"
        icon="lock-1"
        value={confirmPassword}
        onChange={(e: any) => setConfirmPassword(e.target.value)}
        required
      />
      {/* <div className="flex"> */}
        <button
          onClick={handlePasswordChange}
          className="bg-black hover:bg-n-6 text-n-2 px-4 py-2 rounded-full md:grow"
          type="submit"
          disabled={loading}
        >
          {loading ? <Loading /> : "Save change"}
        </button>
        {/* <button className="btn-stroke dark:hover:text-n-2 ml-3" type="button">
          Cancel
        </button> */}
      {/* </div> */}
    </form>
  );
};

export default Password;
