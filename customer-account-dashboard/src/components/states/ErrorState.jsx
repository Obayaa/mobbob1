export const ErrorState = ({ message = "Something went wrong.", onRetry }) => {
  return (
    <div className="max-w-md rounded-lg border border-red-200 bg-red-50 p-4">
      <p className="mb-3 text-sm text-red-700">{message}</p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
        >
          Retry
        </button>
      )}
    </div>
  );
};
