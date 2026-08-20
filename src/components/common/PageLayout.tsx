import { PageLayoutProps } from '../../types';
import Logo from './Logo';

const PageLayout = ({ children, className = '' }: PageLayoutProps) => {
  return (
    <div 
      className={`
        w-full h-full flex flex-col items-center relative overflow-hidden
        animate-fade-in
        ${className}
      `}
    >
      {/* Header with logo */}
      <div className="w-full flex justify-center items-center py-6 relative z-10 animate-slide-down">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2 tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Expense
            </span>{' '}
            <span className="text-white">Tracker</span>
          </h1>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full"></div>
        </div>
      </div>
      
      {/* Main content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center px-4 pb-6 overflow-auto">
        {children}
      </div>
    </div>
  );
};

export default PageLayout;
