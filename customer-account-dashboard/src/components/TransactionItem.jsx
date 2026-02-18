import React from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

export const TransactionItem = ({ transaction }) => {
  const isCredit = transaction.type === "credit";

  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-full 
          ${isCredit ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}
        >
          {isCredit ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
        </div>

        {/* Description + Date */}
        <div>
          <p className="font-medium text-gray-900">{transaction.description}</p>
          <p className="text-sm text-gray-500">{transaction.date}</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="text-right">
        <p
          className={`font-semibold ${
            isCredit ? "text-green-600" : "text-red-600"
          }`}
        >
          {isCredit ? "+" : "-"}{" "}
          {transaction.amount.toLocaleString(undefined, {
            minimumFractionDigits: 2,
          })}{" "}
          GHS
        </p>

        <span
          className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-medium
          ${
            isCredit ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
        >
          {transaction.type.toUpperCase()}
        </span>
      </div>
    </div>
  );
};
