import { LogoProps } from '../../types';

const Logo = ({ height = 40, width = 150, className = '' }: LogoProps) => {
  return (
    <div className={`h-1/5 ${className}`}>
      <img src="/logo.png" height={height} width={width} alt="Logo" />
    </div>
  );
};

export default Logo;
