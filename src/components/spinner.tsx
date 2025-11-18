export const Spinner = ({ className }: { className?: string }) => {
  return (
    <div className={`flex justify-center items-center`}>
      <div
        className={`w-full h-full rounded-full border-t-transparent animate-spin ${
          className ? ` ${className}` : ""
        }`}
      ></div>
    </div>
  );
};
