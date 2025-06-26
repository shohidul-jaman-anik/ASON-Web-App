import { IconType } from "react-icons";

export type StatisticsItemProps = {
    title: string;
    subtitle?: string;
    value: number;
    icon: IconType;
    percentage?: number;
    color: string;
    bg: string;
}

// User tableData:-
export type User = {
  id: number;
  name: string;
  role: string;
  createdAt: string;
  email: string;
  status: string;
  avatar: string;
}

// types.ts
export type Support = {
  _id: string;
  userId: {
    _id: string;
    email: string;
    profile: string;
  } | null;
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}
  