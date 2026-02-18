export const AccountCard = ({ account, error }) => {
  if (!account) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-800 p-6 shadow-xl text-white">
        <p className="text-sm text-red-400 mb-2">Failed to load account</p>
        {error && <p className="text-xs text-slate-300">{error}</p>}
      </div>
    );
  }

  const masked = `*******${account.accountNumber?.slice(-4) ?? "XXXX"}`;
  const formattedBalance =
    account.balance != null
      ? `${account.currency ?? "GHS"} ${account.balance.toLocaleString()}`
      : "GHS 0";

  return (
    <div className="flex flex-col rounded-2xl bg-slate-800 to-slate-900 p-6 shadow-xl text-white relative">
      {/* Background accents */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-indigo-500/10 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-violet-500/10 blur-2xl" />

      {/* Label */}
      <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase">
        Current Balance
      </p>

      {/* Balance */}
      <h2 className="mt-3 text-5xl font-bold tracking-tight text-white">
        {formattedBalance}
      </h2>

      {/* Divider */}
      <div className="my-7 h-px bg-white/10" />

      {/* Bottom Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
        <div>
          <p className="text-xs font-semibold tracking-widest text-slate-500 uppercase mb-1">
            Account Name
          </p>
          <p className="font-medium text-slate-100">{account.accountName ?? "N/A"}</p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-widest text-slate-500 uppercase mb-1">
            Account Number
          </p>
          <p className="font-medium tracking-widest text-slate-100">{masked}</p>
        </div>
      </div>

      {error && (
        <p className="mt-4 text-center text-red-400 text-sm">
          Error: {error}
        </p>
      )}
    </div>
  );
};
