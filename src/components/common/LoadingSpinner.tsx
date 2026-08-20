import { Spin } from 'antd';
import { LoadingSpinnerProps } from '../../types';

const LoadingSpinner = ({ size = 'large', fullScreen = false }: LoadingSpinnerProps) => {
  if (fullScreen) {
    return (
      <div className="flex justify-center items-center w-full h-full animate-fade-in">
        <div className="relative">
          {/* Neon ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 opacity-20 blur-xl animate-pulse"></div>
          <div className="card-modern p-12 rounded-full relative">
            <Spin size={size} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in flex justify-center p-8">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 opacity-20 blur-lg animate-pulse"></div>
        <div className="relative">
          <Spin size={size} />
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
