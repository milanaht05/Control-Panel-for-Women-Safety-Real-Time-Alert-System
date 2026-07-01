export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-96">
      <div className="space-y-4">
        <div className="flex items-center justify-center space-x-2">
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
        <p className="text-slate-600 dark:text-slate-400 text-center">Loading data...</p>
      </div>
    </div>
  );
}
