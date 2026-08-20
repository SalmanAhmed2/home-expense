import { EmptyStateProps } from '../../types';
import { InboxOutlined } from '@ant-design/icons';

const EmptyState = ({ message, icon }: EmptyStateProps) => {
  return (
    <div className="flex justify-center items-center w-full py-16 animate-scale-in">
      <div className="card-modern px-12 py-16 text-center max-w-md">
        <div className="mb-6 text-7xl opacity-30 animate-float">
          {icon || <InboxOutlined />}
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">
          No Data Available
        </h3>
        <p className="text-slate-400">
          {message}
        </p>
      </div>
    </div>
  );
};

export default EmptyState;
