import Link from "next/link";

const PaymentSuccess = () => {
  return (
    <div className="bg-gray-100 h-screen flex items-center justify-center min-w-6/12">
      <div className="bg-white rounded-xl py-8 px-12 md:mx-auto shadow-lg">
        <svg
          viewBox="0 0 24 24"
          className="text-green-600 w-16 h-16 mx-auto my-6"
        >
          <path
            fill="currentColor"
            d="M12,0A12,12,0,1,0,24,12,12.014,12.014,0,0,0,12,0Zm6.927,8.2-6.845,9.289a1.011,1.011,0,0,1-1.43.188L5.764,13.769a1,1,0,1,1,1.25-1.562l4.076,3.261,6.227-8.451A1,1,0,1,1,18.927,8.2Z"
          />
        </svg>
        <div className="text-center">
          <h3 className="md:text-2xl text-lg text-gray-900 font-semibold">
            Payment Done!
          </h3>
          <p className="text-gray-600 my-2 max-w-md">
          Thank you for your purchase! Your payment has been successfully processed. Enjoy enhanced AI capabilities and a seamless experience. If you have any questions, feel free to reach out to our support team. Happy chatting!
          </p>
          <p>Have a great day!</p>
          <div className="py-10">
            <Link href="/">
              <span className="px-12 bg-black hover:bg-[#2B2B2B] text-white font-semibold py-3 rounded-md cursor-pointer">
                GO BACK
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;