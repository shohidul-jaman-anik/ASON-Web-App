import { BsGraphUp } from "react-icons/bs";
import { FaBloggerB } from "react-icons/fa";
import { RiGroupFill, RiMoneyDollarCircleFill } from "react-icons/ri";
import { MdContactSupport, MdDashboard, MdPayments } from "react-icons/md";
import { RiChatSettingsFill } from "react-icons/ri";
import {
  useParams,
  usePathname,
  useRouter,
  // useSearchParams,
} from "next/navigation";
import { FaEye,FaChartLine } from 'react-icons/fa';

export const authActivitiesCardData = [
  {
    title: "All Users",
    subtitle: "Total registered users",
    value: 100,
    icon: BsGraphUp,
    percentage: 12.3, // optional
    color: "text-warning",
    bg: "bg-warning/20",
  },
  {
    title: "Free Users",
    subtitle: "Users with email verification",
    value: 40,
    icon: BsGraphUp,
    percentage: 8.5,
    color: "text-primary",
    bg: "bg-primary/20",
  },
  {
    title: "Paid Users",
    subtitle: "Users with active subscriptions",
    value: 40,
    icon: BsGraphUp,
    percentage: 5.2,
    color: "text-success",
    bg: "bg-success/20",
  },
  {
    title: "Unverified Users",
    subtitle: "Users yet to verify their email",
    value: 20,
    icon: BsGraphUp,
    percentage: -3.4,
    color: "text-danger",
    bg: "bg-danger/20",
  },
];


export const adminDrawerItems = [
    {
      title: "Dashboard",
      items: [
        {
          title: "Dashboard",
          link: "/admin/dashboard",
          icon: MdDashboard,
        },
        {
          title: "User",
          link: "/admin/user",
          icon: RiGroupFill,
        },
        // {
        //   title: "Corporation",
        //   link: "/admin/corporation",
        //   icon: FaUsers,
        // },
        {
          title: "Support",
          link: "/admin/support",
          icon: MdContactSupport,
        },
        // {
        //   title: "Pricing",
        //   link: "/admin/pricing",
        //   icon: RiMoneyDollarCircleFill,
        // },
        {
          title: "Transaction",
          link: "/admin/transaction",
          icon: MdPayments,
        },
        {
          title: "Model Management",
          link: "/admin/model",
          icon: RiChatSettingsFill,
        },
        {
          title: "Traffic Insights",
          link: "/admin/traffic",
          icon: FaChartLine,
        },
        // {
        //   title: "Blog",
        //   link: "/admin/blog",
        //   icon: FaBloggerB,
        // },
      ],
    },
];


export const useAppTheme = () => {
  const router = useRouter();
  const pathname = usePathname();
  // const searchParams = useSearchParams();
  const params = useParams();

  return { pathname, router, params };
};


export const sampleTransactions = [
  {
    id: "TXN005",
    user: "Emma Wilson",
    amount: 75.25,
    date: "2025-04-05",
    status: "success",
  },
  {
    id: "TXN006",
    user: "Michael Chen",
    amount: 150.0,
    date: "2025-04-06",
    status: "expired",
  },
  {
    id: "TXN007",
    user: "Sarah Davis",
    amount: 29.99,
    date: "2025-04-07",
    status: "expired",
  },
  {
    id: "TXN008",
    user: "David Lee",
    amount: 200.5,
    date: "2025-04-08",
    status: "success",
  },
  {
    id: "TXN009",
    user: "Olivia Martinez",
    amount: 65.75,
    date: "2025-04-09",
    status: "expired",
  },
  {
    id: "TXN010",
    user: "James Taylor",
    amount: 99.0,
    date: "2025-04-10",
    status: "success",
  },
  {
    id: "TXN011",
    user: "Sophia Anderson",
    amount: 45.3,
    date: "2025-04-11",
    status: "expired",
  },
  {
    id: "TXN012",
    user: "Liam Garcia",
    amount: 180.2,
    date: "2025-04-12",
    status: "success",
  },
  {
    id: "TXN013",
    user: "Isabella Rodriguez",
    amount: 50.0,
    date: "2025-04-13",
    status: "expired",
  },
  {
    id: "TXN014",
    user: "Ethan Walker",
    amount: 125.99,
    date: "2025-04-14",
    status: "success",
  },
];


export const trafficData = [
  { date: "Mon", visits: 120 },
  { date: "Tue", visits: 200 },
  { date: "Wed", visits: 180 },
  { date: "Thu", visits: 250 },
  { date: "Fri", visits: 300 },
  { date: "Sat", visits: 220 },
  { date: "Sun", visits: 260 },
];
