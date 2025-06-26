"use client"

import React, { useEffect, useState } from "react";
import axios from "axios";
import ActionButton from "@/components/Input/ActionButton";
import { CustomSelect } from "@/components/Input/CustomSelect";
import AdminLayout from "@/components/Layout/AdminLayout";
import { AppTable } from "@/components/Layout/AppTable";
import { User, Chip, Pagination } from "@nextui-org/react";
import { BsThreeDotsVertical } from "react-icons/bs";
// import { useAppTheme } from "@/constants/admin";
import Modal from "@/components/Modal";
import { Support } from "@/hooks/admin/type";
import SingleContactDetails from "@/components/Admins/SingleContact";
import Swal from "sweetalert2";
import Select from "@/components/Select";
// import { deleteSupport } from './../../../utils/deleteSupport';

interface ApiResponse {
  data: Support[];
}

const durations = [
  {
    id: "0",
    title: "Last 30 days",
  },
  {
    id: "1",
    title: "Last 20 days",
  },
  {
    id: "2",
    title: "Last 10 days",
  },
];

// Fake data
const fakeSupportData: Support[] = [
  {
    _id: "1",
    userId: {
      _id: "u1",
      email: "john.doe@example.com",
      profile: "https://i.pravatar.cc/150?u=john",
    },
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    subject: "Issue with Login",
    message: "I'm unable to log in to my account. Please assist.",
    createdAt: "2025-04-10T10:30:00Z",
    updatedAt: "2025-04-10T10:30:00Z",
    __v: 0,
  },
  {
    _id: "2",
    userId: null,
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@example.com",
    subject: "Feature Request",
    message: "Would love to see dark mode added to the app!",
    createdAt: "2025-04-09T14:20:00Z",
    updatedAt: "2025-04-09T14:20:00Z",
    __v: 0,
  },
  {
    _id: "3",
    userId: {
      _id: "u3",
      email: "alice.wong@example.com",
      profile: "https://i.pravatar.cc/150?u=alice",
    },
    firstName: "Alice",
    lastName: "Wong",
    email: "alice.wong@example.com",
    subject: "Billing Query",
    message: "I was charged twice this month. Can you look into it?",
    createdAt: "2025-04-08T09:15:00Z",
    updatedAt: "2025-04-08T09:15:00Z",
    __v: 0,
  },
  {
    _id: "4",
    userId: {
      _id: "u4",
      email: "mark.jones@example.com",
      profile: "https://i.pravatar.cc/150?u=mark",
    },
    firstName: "Mark",
    lastName: "Jones",
    email: "mark.jones@example.com",
    subject: "App Crash",
    message: "The app keeps crashing when I try to upload a photo.",
    createdAt: "2025-04-07T17:45:00Z",
    updatedAt: "2025-04-07T17:45:00Z",
    __v: 0,
  },
  {
    _id: "5",
    userId: null,
    firstName: "Emily",
    lastName: "Brown",
    email: "emily.brown@example.com",
    subject: "Password Reset Not Working",
    message: "I tried resetting my password but never received the email.",
    createdAt: "2025-04-06T11:00:00Z",
    updatedAt: "2025-04-06T11:00:00Z",
    __v: 0,
  },
  {
    _id: "6",
    userId: {
      _id: "u6",
      email: "michael.lee@example.com",
      profile: "https://i.pravatar.cc/150?u=michael",
    },
    firstName: "Michael",
    lastName: "Lee",
    email: "michael.lee@example.com",
    subject: "Account Deletion Request",
    message: "Please delete my account and all associated data.",
    createdAt: "2025-04-05T08:30:00Z",
    updatedAt: "2025-04-05T08:30:00Z",
    __v: 0,
  },
  {
    _id: "7",
    userId: {
      _id: "u7",
      email: "sara.miller@example.com",
      profile: "https://i.pravatar.cc/150?u=sara",
    },
    firstName: "Sara",
    lastName: "Miller",
    email: "sara.miller@example.com",
    subject: "Suggestion",
    message: "It would be great to have calendar integration.",
    createdAt: "2025-04-04T13:10:00Z",
    updatedAt: "2025-04-04T13:10:00Z",
    __v: 0,
  },
  {
    _id: "8",
    userId: null,
    firstName: "Tom",
    lastName: "Wilson",
    email: "tom.wilson@example.com",
    subject: "Subscription Confusion",
    message: "I subscribed but I’m still seeing ads. Please fix.",
    createdAt: "2025-04-03T19:55:00Z",
    updatedAt: "2025-04-03T19:55:00Z",
    __v: 0,
  },
];


const SupportPage: React.FC = () => {
  const [supportData, setSupportData] = useState<Support[]>(fakeSupportData);
  // const [supportData, setSupportData] = useState<Support[]>([]);
  const [singleContact, setSingleContact] = useState<Support | null>(null);
  const [visibleSettings, setVisibleSettings] = useState<boolean>(false);
  const [duration, setDuration] = useState<any>(durations[0]);

  // useEffect(() => {
  //   axios
  //     .get<ApiResponse>("https://insocloud.com/api/v1/contact")
  //     .then((response) => {
  //       setSupportData(response?.data?.data);
  //     })
  //     .catch((error) => {
  //       console.error("Error fetching support data:", error);
  //     });
  // }, []);

  const sortedSupport =
    supportData?.sort(
      (a, b) =>
        new Date(b?.createdAt).getTime() - new Date(a?.createdAt).getTime()
    ) || [];

  // const fetchSingleContact = (contactId: string) => {
  //   axios
  //     .get<{ data: Support }>(
  //       `https://insocloud.com/api/v1/contact/${contactId}`
  //     )
  //     .then((response) => {
  //       setSingleContact(response.data.data);
  //       setVisibleSettings(true);
  //     })
  //     .catch((error) => {
  //       console.error("Error fetching single contact:", error);
  //     });
  // };

  const fetchSingleContact = (contactId: string) => {
    try {
      const contact = fakeSupportData.find((c) => c._id === contactId);
      if (contact) {
        setSingleContact(contact);
        setVisibleSettings(true);
      } else {
        console.error("Contact not found");
      }
    } catch (error) {
      console.error("Error fetching single contact:", error);
    }
  };

  const handleDeleteContact = async (userId: string) => {
    if (!userId) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Missing user!!",
      });
      return;
    }

    try {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: `You want to delete this contact!!`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#181B1F",
        cancelButtonColor: "#d33",
        confirmButtonText: "Confirm deletion",
      });

      // if (result.isConfirmed) {
      //    const contact =  await deleteSupport(userId);
      //   const remaining = supportData.filter((d) => d?._id !== userId);
      //   setSupportData(remaining);
      // }
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <AdminLayout>
      <div className="flex w-full justify-between items-center mb-12 md:block md:-mx-5 md:mb-5 md:px-5 md:pb-5 md:border-b md:border-n-3 dark:md:border-n-5">
        <div className="text-h3 2xl:mb-4 md:text-h6">Support</div>
        <div className="flex flex-wrap gap-3 items-center">
          <Select
            className="min-w-fit mr-3"
            items={durations}
            value={duration}
            onChange={setDuration}
          />
          <button className="btn-stroke shrink-0 dark:hover:text-n-2">
            Download Report
          </button>
        </div>
      </div>
      <AppTable
        colSpan={[2, 1, 1, 1, 1, 1]}
        headings={["Users", "Email", "Date", "Time", "Action"]}
        row={sortedSupport.map((support) => [
          <User
            key={support?._id}
            name={`${support?.firstName} ${support?.lastName}`}
          />,
          `${support?.email}`,
          `${new Date(support?.createdAt).toLocaleDateString()}`,
          `${new Date(support?.createdAt).toLocaleTimeString()}`,
          // <Chip key={support?._id} color="primary" variant="bordered">
          //   Pending
          // </Chip>,
          <ActionButton
            key={support?._id}
            options={[
              {
                children: "View Message",
                onClick: () => fetchSingleContact(support?._id),
              },
              {
                children: "Delete",
                color: "danger",
                onClick: () => handleDeleteContact(support?._id),
              },
            ]}
          >
            <BsThreeDotsVertical />
          </ActionButton>,
        ])}
      />

      {/* {totalDataLength > 0 && (
          <AppContainer className="w-full flex items-center py-16 justify-center mr-4">
            <Pagination
              initialPage={1}
              total={totalDataLength}
              variant="bordered"
              radius="full"
              size={"md"}
              loop
              onChange={(page) => handlePageChange(page)}
            />
          </AppContainer>
        )} */}

      {singleContact && (
        <Modal
          className="md:!p-0"
          classWrap="max-w-[60%] md:min-h-screen-ios md:pb-8 h-fill"
          classButtonClose="absolute top-6 right-6 w-10 h-10 rounded-full bg-n-2 md:right-5 dark:bg-n-4/25 dark:fill-n-4 dark:hover:fill-n-1"
          visible={visibleSettings}
          onClose={() => setVisibleSettings(false)}
        >
          <SingleContactDetails
            contact={singleContact}
            onClose={() => setVisibleSettings(false)}
          />
        </Modal>
      )}
    </AdminLayout>
  );
};

export default SupportPage;









// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import ActionButton from "@/components/Input/ActionButton";
// import { CustomSelect } from "@/components/Input/CustomSelect";
// import AdminLayout from "@/components/Layout/AdminLayout";
// import { AppTable } from "@/components/Layout/AppTable";
// import { User, Chip, Pagination } from "@nextui-org/react";
// import { BsThreeDotsVertical } from "react-icons/bs";
// import { useAppTheme } from "@/constants/admin";
// import Modal from "@/components/Modal";
// import { Support } from "@/hooks/admin/type";
// import SingleContactDetails from "@/components/Admins/SingleContact";
// import Swal from "sweetalert2";
// // import { deleteSupport } from './../../../utils/deleteSupport';

// interface ApiResponse {
//   data: Support[];
// }

// const SupportPage: React.FC = () => {
//   const [supportData, setSupportData] = useState<Support[]>([]);
//   const [singleContact, setSingleContact] = useState<Support | null>(null);
//   const { router } = useAppTheme();
//   const [visibleSettings, setVisibleSettings] = useState<boolean>(false);

//   useEffect(() => {
//     axios
//       .get<ApiResponse>("https://insocloud.com/api/v1/contact")
//       .then((response) => {
//         setSupportData(response?.data?.data);
//       })
//       .catch((error) => {
//         console.error("Error fetching support data:", error);
//       });
//   }, []);

//   const sortedSupport =
//     supportData?.sort(
//       (a, b) =>
//         new Date(b?.createdAt).getTime() - new Date(a?.createdAt).getTime()
//     ) || [];

//   const fetchSingleContact = (contactId: string) => {
//     axios
//       .get<{ data: Support }>(
//         `https://insocloud.com/api/v1/contact/${contactId}`
//       )
//       .then((response) => {
//         setSingleContact(response.data.data);
//         setVisibleSettings(true);
//       })
//       .catch((error) => {
//         console.error("Error fetching single contact:", error);
//       });
//   };

//   const handleDeleteContact = async (userId: string) => {
//     if (!userId) {
//       Swal.fire({
//         icon: "error",
//         title: "Oops...",
//         text: "Missing user!!",
//       });
//       return;
//     }

//     try {
//       const result = await Swal.fire({
//         title: "Are you sure?",
//         text: `You want to delete this contact!!`,
//         icon: "warning",
//         showCancelButton: true,
//         confirmButtonColor: "#3085d6",
//         cancelButtonColor: "#d33",
//         confirmButtonText: "Confirm deletion",
//       });

//       if (result.isConfirmed) {
//         //  const contact =  await deleteSupport(userId);
//         const remaining = supportData.filter((d) => d?._id !== userId);
//         setSupportData(remaining);
//       }
//     } catch (error) {
//       console.error("Error deleting user:", error);
//     }
//   };

//   return (
//     <AdminLayout>
//       <AppTable
//         colSpan={[2, 1, 1, 1, 1, 1]}
//         headings={["Users", "Email", "Date", "Time", "Action"]}
//         row={sortedSupport.map((support) => [
//           <User
//             key={support?._id}
//             name={`${support?.firstName} ${support?.lastName}`}
//           />,
//           `${support?.email}`,
//           `${new Date(support?.createdAt).toLocaleDateString()}`,
//           `${new Date(support?.createdAt).toLocaleTimeString()}`,
//           // <Chip key={support?._id} color="primary" variant="bordered">
//           //   Pending
//           // </Chip>,
//           <ActionButton
//             key={support?._id}
//             options={[
//               {
//                 children: "View Message",
//                 onClick: () => fetchSingleContact(support?._id),
//               },
//               {
//                 children: "Delete",
//                 color: "danger",
//                 onClick: () => handleDeleteContact(support?._id),
//               },
//             ]}
//           >
//             <BsThreeDotsVertical />
//           </ActionButton>,
//         ])}
//       />

//       {/* {totalDataLength > 0 && (
//           <AppContainer className="w-full flex items-center py-16 justify-center mr-4">
//             <Pagination
//               initialPage={1}
//               total={totalDataLength}
//               variant="bordered"
//               radius="full"
//               size={"md"}
//               loop
//               onChange={(page) => handlePageChange(page)}
//             />
//           </AppContainer>
//         )} */}

//       {singleContact && (
//         <Modal
//           className="md:!p-0"
//           classWrap="max-w-[60%] md:min-h-screen-ios md:pb-8 h-fill"
//           classButtonClose="absolute top-6 right-6 w-10 h-10 rounded-full bg-n-2 md:right-5 dark:bg-n-4/25 dark:fill-n-4 dark:hover:fill-n-1"
//           visible={visibleSettings}
//           onClose={() => setVisibleSettings(false)}
//         >
//           <SingleContactDetails
//             contact={singleContact}
//             onClose={() => setVisibleSettings(false)}
//           />
//         </Modal>
//       )}
//     </AdminLayout>
//   );
// };

// export default SupportPage;
