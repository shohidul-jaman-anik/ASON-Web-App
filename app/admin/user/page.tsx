// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Swal from "sweetalert2";
// import AdminLayout from "@/components/Layout/AdminLayout";
// import { CustomSelect } from "@/components/Input/CustomSelect";
// import { User, Chip, Input, Pagination } from "@nextui-org/react";
// import Loading from "@/components/Loading";
// import { BsThreeDotsVertical } from "react-icons/bs";
// import { MdSearch, MdArrowOutward } from "react-icons/md";
// import toast from "react-hot-toast";
// import ActionButton from "@/components/Extended/ActionButton";
// // import { AppTable } from "@/components/Layout/AppTable";
// import PageLayout from "@/components/Layout/PageLayout";
// import { AppContainer } from "@/components/Layout/container";
// import { deleteUser } from "@/utils/deleteUser";
// import { updateUserRole } from "@/utils/updateUserRole";


// interface User {
//   _id: string;
//   email: string;
//   role: string;
//   profile: string;
//   createdAt: string;
//   updatedAt: string;
// }

// interface Meta {
//   page: number;
//   limit: number;
//   total: number;
//   totalUser: number;
//   totalPaidUser: number;
//   unverifyUsers: number;
// }

// type UserData = {
//   _id: string;
//   email: string;
// };

// const UserPage = () => {
//   const [users, setUsers] = useState<User[]>([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortBy, setSortBy] = useState<"email" | "createdAt">("email");
//   const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
//   const [meta, setMeta] = useState<Meta>({
//     page: 1,
//     limit: 10,
//     total: 0,
//     totalUser: 0,
//     totalPaidUser: 0,
//     unverifyUsers: 0,
//   });
//   const [error, setError] = useState<string | null>(null);
  
//   const fetchData = async (page: number, limit: number) => {
//     try {
//       const response = await axios.get(
//         "https://insocloud.com/api/v1/admin/activity/allUsers",
//         {
//           params: {
//             searchTerm,
//             sortBy,
//             sortOrder,
//             page,
//             limit,
//           },
//           headers: {
//             authorization: `Bearer ${localStorage.getItem("token")}`,
//           },
//         }
//       );
//       setUsers(response?.data?.data);
//       setMeta(response?.data?.meta);
//     } catch (error) {
//       console.error("Error fetching data", error);
//     }
//   };

//   useEffect(() => {
//     fetchData(meta.page, meta.limit);
//   }, [searchTerm, sortBy, sortOrder, meta.page, meta.limit]);

//   const handleSearch = (term: string) => {
//     setSearchTerm(term);
//     setMeta({ ...meta, page: 1 });
//   };

//   const handleSort = (sortField: "email" | "createdAt") => {
//     console.log(`Sorting by ${sortField}`);
//     const newSortOrder = sortOrder === "asc" ? "desc" : "asc";
//     setSortBy(sortField);
//     setSortOrder(newSortOrder);
//   };

//   const handlePageChange = (page: number) => {
//     setMeta(prevMeta => ({ ...prevMeta, page }));
//   };

//   const handleAllDeleteClick = async (user: UserData) => {
//     if (!user?._id) {
//       toast("Missing userId")
//       return;
//     }

//     try {
//       const result = await Swal.fire({
//         title: "Are you sure?",
//         text: `You want to delete ${user?.email}`,
//         icon: "warning",
//         showCancelButton: true,
//         confirmButtonColor: "#3085d6",
//         cancelButtonColor: "#d33",
//         confirmButtonText: "Confirm deletion",
//       });

//       if (result.isConfirmed) {
//         await deleteUser(user?._id);
//       }
//     } catch (error) {
//       console.error("Error deleting user:", error);
//       // Optionally, handle error state or UI updates
//     }
//   };

//   const totalDataLength = Math.ceil(meta?.total / meta?.limit);

//   const handleUpdateUserRole = async (userId: string, newRole: string) => {
//     try {
//       const result = await Swal.fire({
//         title: "Are you sure?",
//         text: `You want to make Admin this user !!`,
//         icon: "warning",
//         showCancelButton: true,
//         confirmButtonColor: "#3085d6",
//         cancelButtonColor: "#d33",
//         confirmButtonText: "Confirm Admin",
//       });

//       if (result.isConfirmed) {
//         await updateUserRole(userId, newRole);
//       }
//     } catch (err) {
//       // setError(err.message);
//     }
//   };

//   return (
//     <AdminLayout>
//       <PageLayout
//         header={{
//           title: "Users",
//           subTitle: "We are glad to see you again!",
//           action: (
//             <div className="flex items-center gap-3 flex-1 justify-end">
//               <Input
//                 variant="faded"
//                 radius="md"
//                 placeholder="Search By email"
//                 startContent={<MdSearch className="text-2xl mr-2" />}
//                 size="lg"
//                 className="max-w-72"
//                 classNames={{
//                   inputWrapper: "bg-white",
//                 }}
//                 value={searchTerm}
//                 onChange={(e) => handleSearch(e.target.value)}
//               />
//               {/* <CustomSelect
//                 defaultSelect={0}
//                 inputProps={{
//                   className: "max-w-[150px]",
//                   children: <></>,
//                 }}
//                 options={[
//                   {
//                     text: "Sorting By Email",
//                     value: 0,
//                     onChange: () => handleSort("email"),
//                   },
//                   {
//                     text: "Newest User",
//                     value: 1,
//                     onChange: () => handleSort("createdAt"),
//                   },
//                 ]}
//               /> */}
//             </div>
//           ),
//         }}
//       >
//         {/* <button onClick={() => handleSort("email")}>Sort by Email</button>
//         <button onClick={() => handleSort("createdAt")}>
//           Sort by Created Date
//         </button> */}

//         {/* <AppTable
//           colSpan={[2, 1, 1, 1, 1, 1]}
//           headings={["Users", "Email", "Role", "Action"]}
//           row={users.map((e) => [
//             <User
//               key={0}
//               name={`Junior Garcia`}
//               // description={"example@gmail.com"}
//             />,
//             `${e?.email}`,
//             // "+123456789",
//             <Chip key={2} color="primary" variant="bordered">
//               {e?.role}
//             </Chip>,
//             <ActionButton
//               key={3}
//               options={[
//                 {
//                   children: "Change Role",
//                   onClick: () => handleUpdateUserRole(e?._id, "admin"),
//                 },
//                 {
//                   children: "Delete",
//                   color: "danger",
//                   onClick: () => handleAllDeleteClick(e),
//                 },
//               ]}
//             >
//               <BsThreeDotsVertical />
//             </ActionButton>,
//           ])}
//         /> */}
        
//         {totalDataLength > 0 && (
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
//         )}
//       </PageLayout>
//     </AdminLayout>
//   );
// };

// export default UserPage;










// pages/index.tsx

"use client"
import React from 'react';
import TableHeader from '@/components/Admins/UsersTable/TableHeader';
import DataTable from '@/components/Admins/UsersTable';
import Pagination from '@/components/Admins/UsersTable/Pagination';
import { User} from "@/hooks/admin/type";
import AdminLayout from "@/components/Layout/AdminLayout";

const sampleData: User[] = [
  {
    id: 1,
    name: 'Vera Carpenter',
    role: 'Admin',
    createdAt: 'Jan 21, 2020',
    email: "vera@gmail.com",
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.2&w=160&h=160&q=80'
  },
  {
    id: 2,
    name: 'Blake Bowman',
    role: 'User',
    createdAt: 'Jan 01, 2020',
    email: "blake@gmail.com",
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.2&w=160&h=160&q=80'
  },
  {
    id: 3,
    name: 'Dana Moore',
    role: 'User',
    createdAt: 'Jan 10, 2020',
    email: "dana@gmail.com",
    status: 'Suspended',
    avatar: 'https://images.unsplash.com/photo-1540845511934-7721dd7adec3?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.2&w=160&h=160&q=80'
  },
  {
    id: 4,
    name: 'Alonzo Cox',
    role: 'Admin',
    createdAt: 'Jan 18, 2020',
    email: "alonzo@gmail.com",
    status: 'Inactive',
    avatar: 'https://images.unsplash.com/photo-1522609925277-66fea332c575?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.2&h=160&w=160&q=80'
  }
];

const handleRoleChange = (userId: string, newRole: string) => {
  console.log(`Change role of ${userId} to ${newRole}`);
};


const UserPage: React.FC = () => {
  return (
    <AdminLayout>
          <TableHeader />
    <div className="overflow-auto mx-auto shadow-xl border rounded-2xl bg-white">
          <DataTable users={sampleData} onChangeRole={handleRoleChange} />
          <Pagination />
    </div>
    </AdminLayout>
  );
};

export default UserPage;