import { closeModel } from "@/hooks/model/controller";
import { RootReducerType, store } from "@/hooks/store";
import {
  Spacer,
  Button,
} from "@nextui-org/react";
import FormTextField from "@/components/Input/FormTextField";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm, FormProvider } from "react-hook-form";
import Swal from "sweetalert2";
import axios from "axios";
import { useSelector } from "react-redux";

type AddInviteProps = {
//   onCancel?: () => void;
};

interface InviteFormData {
    email: string;
}


const InviteFriends = ({ }: AddInviteProps) => {
const user = useSelector((state: any) => state.user.data);

  const formSchema = yup.object().shape({
    email: yup
      .string()
      .email("Invalid email address")
      .required("This field is required"),
  });

  const formMethods = useForm<InviteFormData>({
    resolver: yupResolver(formSchema),
  });

  const { handleSubmit, reset } = formMethods;

  const handelForm = handleSubmit(
    async (data) => {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/marketing/invite-friend/${user?._id}`,
          {
            ...data,
          }
        );
        if (response?.data?.data?.success === true) {
          Swal.fire({
            position: "center",
            icon: "success",
            title: "Invitation Sent!",
            text: response?.data?.message || 'Your friend will receive it shortly.',
            showConfirmButton: false,
            timer: 1500
          });
        //   onCancel?.();
          reset();
        } else {
          Swal.fire({
            position: "center",
            icon: "error",
            title: "Error",
            text: `This ${response?.data?.data?.message}`,
            showConfirmButton: false,
            timer: 1500
          });
        }
      } catch (error:any) {
        Swal.fire({
          position: "center",
          icon: "error",
          title: "Error",
          text: error?.message,
          showConfirmButton: false,
          timer: 1500
        });
      }
    },
  );

  return (
    <div className="p-8">
    <FormProvider {...formMethods}>
      <form 
      // onSubmit={handelForm}
      >
        <div className="pb-0 py-4">
          <div className="flex flex-col items-start">
            <h4 className="text-xl text-n-7 dark:text-n-2">Invite Your Friends</h4>
            <p className="text-small text-n-7/75 dark:text-n-2 mt-1">
            Invite your friends to join the ason platform and enjoy the benefits of artificial intelligence together. Just enter their email addresses below.
            </p>
          </div>
        </div>
        <Spacer y={4} />
        <FormTextField
                  name="email"
                  inputProps={{
                    label: "Email",
                    labelPlacement: "inside",
                  }}
                />
        <div className="flex-wrap-reverse justify-between gap-2 md:flex-wrap pt-4">
          <div className="flex items-center w-full justify-end gap-2">
          {/* type="submit" */}
            <Button className="bg-black hover:bg-n-6 text-n-2">Send Invite</Button>
          </div>
        </div>
      </form>
    </FormProvider>
    </div>
  );
};

export default InviteFriends;