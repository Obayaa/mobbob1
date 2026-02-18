import "./App.css";
import { AccountCard } from "./components/AccountCard";
import { AccountSkeleton, TxSkeleton } from "./components/Shimmers";
import { TransactionItem } from "./components/TransactionItem";
import { ErrorState } from "./components/states/ErrorState";
import { useAccount } from "./hook/useAccount";
import { useTransactions } from "./hook/useTransactions";

function App() {
  const {
    data: account,
    loading: accountLoading,
    error: accountError,
    reload: reloadAccount,
  } = useAccount();

  const {
    data: transactions,
    loading: txLoading,
    error: txError,
    reload: reloadTx,
  } = useTransactions();

  const lastFive = (transactions || [])
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  // Derive clear booleans so shimmer logic is unambiguous
  const showAccountShimmer = accountLoading && account == null;
  const showAccountError = !accountLoading && !!accountError && account == null;
  const showAccount = account != null;

  const showTxShimmer = txLoading && transactions == null;
  const showTxError = !txLoading && !!txError && transactions == null;
  const showEmpty = !txLoading && transactions != null && lastFive.length === 0;
  const showTxList = lastFive.length > 0;

  return (
    <div className="w-full min-h-screen bg-slate-50 p-8 sm:px-6">
      <div className="mx-auto max-w-4xl flex flex-col gap-8">
        {/* Header */}
        <div className="pb-1 border-b border-slate-200">
          <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase">
            Dashboard
          </p>
          <h1 className="mb-2 text-3xl font-bold text-slate-900">My Account</h1>
        </div>

        {/* Account Section */}
        <section>
          {showAccountShimmer && <AccountSkeleton />}
          {showAccountError && (
            <ErrorState message={accountError} onRetry={reloadAccount} />
          )}
          {showAccount && <AccountCard account={account} />}
        </section>

        {/* Transactions Section */}
        <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">
              Recent Transactions
            </h2>
            <span className="rounded-full bg-slate-100 p-3 text-xs font-medium text-slate-500">
              Last 5
            </span>
          </div>

          {txLoading ? (
            <TxSkeleton />
          ) : txError ? (
            <ErrorState message={txError} onRetry={reloadTx} />
          ) : lastFive.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-400">
              No transactions found.
            </p>
          ) : (
            <div className="divide-y flex flex-col gap-3 divide-slate-50">
              {lastFive.map((tx) => (
                <TransactionItem key={tx.id} transaction={tx} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
