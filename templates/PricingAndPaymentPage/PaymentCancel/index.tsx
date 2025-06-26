import Link from "next/link";

const PaymentCancel = () => {
  return (
    <div className="bg-gray-100 h-screen flex items-center justify-center min-w-6/12">
      <div className="bg-white rounded-xl py-8 px-12 md:mx-auto shadow-lg">
        <svg
          viewBox="0 0 24 24"
          className="text-red-600 w-16 h-16 mx-auto my-6"
        >
          <path
            fill="currentColor"
            d="M12 0C5.37 0 0 5.373 0 12s5.37 12 12 12 12-5.373 12-12S18.63 0 12 0zm5.657 16.97a1 1 0 0 1-1.414 0L12 12.727l-4.243 4.243a1 1 0 1 1-1.414-1.414L10.586 12 6.343 7.757a1 1 0 1 1 1.414-1.414L12 10.586l4.243-4.243a1 1 0 0 1 1.414 1.414L13.414 12l4.243 4.243a1 1 0 0 1 0 1.414z"
          />
        </svg>
        <div className="text-center">
          <h3 className="md:text-2xl text-lg text-gray-900 font-semibold">
            Payment Canceled
          </h3>
          <p className="text-gray-600 my-2 max-w-md">
            Your payment has been canceled. No charges have been made. If this was unintentional, you can try again or contact our support team for assistance.
          </p>
          <p>We’re here to help!</p>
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

export default PaymentCancel;