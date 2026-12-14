export function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <img
      src="/images/royalens-logo.jpg"
      alt="The Royalens Suites & Service Apartments Logo"
      className={`${className} rounded-sm bg-white object-contain p-0.5 shadow-xs`}
    />
  );
}
