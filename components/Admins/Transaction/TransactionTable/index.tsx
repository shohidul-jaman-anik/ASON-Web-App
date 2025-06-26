// components/Admins/Transaction/TransactionTable.tsx
interface Transaction {
    id: string;
    user: string;
    amount: number;
    date: string;
    status: string;
  }
  
  interface Props {
    transactions: Transaction[];
  }
  
  const TransactionTable = ({ transactions }: Props) => {
    return (
      <div className="overflow-x-auto bg-white dark:bg-n-8 shadow-md rounded-xl mt-6">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-100 dark:bg-n-7 text-gray-700 dark:text-n-2">
            <tr>
              <th className="py-3 px-6 text-left uppercase">Transaction ID</th>
              <th className="py-3 px-6 text-left uppercase">Client</th>
              <th className="py-3 px-6 text-left uppercase">Amount</th>
              <th className="py-3 px-6 text-left uppercase">Date</th>
              <th className="py-3 px-6 text-left uppercase">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn) => (
              <tr
                key={txn.id}
                className=" hover:bg-gray-50 dark:hover:bg-n-2/50 dark:hover:text-n-7 transition-all"
              >
                <td className="py-3 px-6">{txn.id}</td>
                <td className="py-3 px-6">{txn.user}</td>
                <td className="py-3 px-6 font-medium">${txn.amount.toFixed(2)}</td>
                <td className="py-3 px-6">{txn.date}</td>
                <td className="py-3 px-6">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold
                      ${
                        txn.status === "success"
                          ? "text-green-600 bg-green-100"
                          : txn.status === "expired"
                          ? "text-red-600 bg-red-100"
                          : "text-yellow-600 bg-yellow-100"
                      }
                    `}
                  >
                    {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };
  
export default TransactionTable;  