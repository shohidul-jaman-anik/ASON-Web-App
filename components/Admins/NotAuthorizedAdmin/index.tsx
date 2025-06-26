import { Button } from "@nextui-org/react";
import NextLink from "next/link";
import { FC } from "react";
import { FaLock } from "react-icons/fa";

const NotAuthorizedAdmin: FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 p-4">
      <div className="bg-white dark:bg-n-7 rounded-2xl shadow-2xl p-8 md:p-12 max-w-lg w-full text-center transform transition-all duration-500 hover:scale-105">
        <div className="flex justify-center mb-6">
          <FaLock className="text-6xl text-indigo-600 animate-bounce" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-4">
          Oops! Access Denied
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
          Looks like you don’t have the magic key to enter this super-secret admin zone. Don’t worry, we won’t tell anyone!
        </p>
        <Button
          as={NextLink}
          href="/"
          color="primary"
          size="lg"
          className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold px-6 py-3 rounded-full hover:from-indigo-600 hover:to-purple-700 transition-all duration-300"
        >
          Back to Safety
        </Button>
      </div>
    </div>
  );
};

export default NotAuthorizedAdmin;