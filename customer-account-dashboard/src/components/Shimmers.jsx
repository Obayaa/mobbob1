export const Shimmer = ({ w = "100%", h = 16, r = 8 }) => (
  <>
    <style>
      {`
        @keyframes shimmer {
          0% { background-position: 100% 0; }
          100% { background-position: -100% 0; }
        }
      `}
    </style>
    <div
      style={{
        width: w,
        height: h,
        borderRadius: r,
        background:
          "linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 2s infinite linear",
      }}
    />
  </>
);

export const AccountSkeleton = () => (
  <div style={{ padding: "32px" }}>
    <Shimmer w="40%" h={12} />
    <div style={{ marginTop: 20 }}>
      <Shimmer w="60%" h={36} />
    </div>
    <div style={{ marginTop: 12 }}>
      <Shimmer w="30%" h={12} />
    </div>
  </div>
);

export const TxSkeleton = () => (
  <div
    style={{
      padding: "16px 0",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      display: "flex",
      gap: 16,
      alignItems: "center",
    }}
  >
    <Shimmer w={42} h={42} r={12} />
    <div style={{ flex: 1 }}>
      <Shimmer w="70%" h={12} />
      <div style={{ marginTop: 8 }}>
        <Shimmer w="30%" h={10} />
      </div>
    </div>
    <Shimmer w={80} h={14} />
  </div>
);
