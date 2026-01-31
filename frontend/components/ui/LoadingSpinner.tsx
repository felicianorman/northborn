export default function LoadingSpinner() {
  return (
    <div
      className="flex min-h-[50vh] w-full items-center justify-center"
      aria-label="Loading"
    >
      <div
        className="h-10 w-10 animate-spin rounded-full border-2 border-white border-t-transparent"
        role="status"
      />
    </div>
  );
}
