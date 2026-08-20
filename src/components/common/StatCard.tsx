import { StatCardProps } from '../../types';

const StatCard = ({ label, amount, variant, className = '' }: StatCardProps) => {
  const getGradient = () => {
    switch (variant) {
      case 'income':
        return 'from-emerald-500 to-green-600';
      case 'expense':
        return 'from-red-500 to-pink-600';
      case 'remaining':
        return 'from-cyan-500 to-blue-600';
      default:
        return 'from-purple-500 to-pink-600';
    }
  };

  return (
    <div
      className={`
        card-modern
        relative overflow-hidden
        p-6 w-1/2
        animate-scale-in
        group
        ${className}
      `}
    >
      {/* Neon border effect */}
      <div className={`absolute inset-0 bg-gradient-to-br ${getGradient()} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
      
      {/* Content */}
      <div className="relative z-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">
          {label}
        </p>
        <p className={`text-3xl font-bold bg-gradient-to-r ${getGradient()} bg-clip-text text-transparent`}>
          Rs.{(amount || 0).toLocaleString()}
        </p>
      </div>

      {/* Glow effect on hover */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${getGradient()} rounded-3xl blur opacity-0 group-hover:opacity-20 transition duration-500`}></div>
    </div>
  );
};

export default StatCard;
