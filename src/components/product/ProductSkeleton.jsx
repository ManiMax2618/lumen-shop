export default function ProductSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-sm border border-gray-100 dark:border-gray-800 flex flex-col overflow-hidden animate-pulse">
      <div className="aspect-square bg-gray-100 dark:bg-gray-800" />
      <div className="p-3 flex flex-col gap-2">
        <div className="h-2.5 w-16 bg-gray-100 dark:bg-gray-800 rounded" />
        <div className="h-3 w-full bg-gray-100 dark:bg-gray-800 rounded" />
        <div className="h-3 w-3/4 bg-gray-100 dark:bg-gray-800 rounded" />
        <div className="h-4 w-14 bg-gray-100 dark:bg-gray-800 rounded mt-1" />
        <div className="h-8 w-full bg-gray-100 dark:bg-gray-800 rounded" />
      </div>
    </div>
  );
}
