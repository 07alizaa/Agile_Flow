export const PageContainer = ({ children, className }) => {
  return (
    <main className={`min-h-screen pt-20 pb-10 px-6 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </main>
  );
};
