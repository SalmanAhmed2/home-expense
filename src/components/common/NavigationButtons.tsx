import { Button } from 'antd';
import { NavigationButtonsProps } from '../../types';

const NavigationButtons = ({ buttons }: NavigationButtonsProps) => {
  const getGradientClass = (index: number) => {
    const gradients = [
      'btn-gradient-cyan',
      'btn-gradient-purple',
      'btn-gradient-green',
      'btn-gradient-orange',
    ];
    return gradients[index % gradients.length];
  };

  return (
    <div className="w-full gap-4 flex justify-center my-6">
      {buttons.map((button, index) => (
        <button
          key={index}
          className={`
            btn-pill
            flex items-center justify-center gap-2
            w-auto min-w-[160px]
            animate-slide-up stagger-${index + 1}
            ${getGradientClass(index)}
            ${button.className || ''}
          `}
          onClick={button.onClick}
          style={{
            animationFillMode: 'both',
            opacity: 0,
          }}
        >
          <span className="text-lg">{button.icon}</span>
          <span>{button.label}</span>
        </button>
      ))}
    </div>
  );
};

export default NavigationButtons;
