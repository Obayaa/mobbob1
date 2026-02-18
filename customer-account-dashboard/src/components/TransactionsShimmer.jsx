import React from "react";
import { ShimmerText } from "react-shimmer-effects";
// import { ShimmerLine } from "react-shimmer-effects";

export const TransactionsShimmer = ({ items = 5 }) => {
  return (
    <div style={{ maxWidth: "500px" }}>
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} style={{ marginBottom: "16px" }}>
          <ShimmerText width="60%" />
          <ShimmerText width="40%" />
        </div>
      ))}
    </div>
  );
};
