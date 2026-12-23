import { IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon';
import React from 'react';

interface StarsProps {
  count?: number;
  color?: string;
  size?: string;
}

const Stars: React.FC<StarsProps> = ({ count = 5, color = "#F9AFB0", size = "text-xl" }) => {
  return (
    <div className="flex">
      {Array.from({ length: count }).map((_, index) => (
        <IcoMoonIcon
          key={index}
          name="star"
          className={`${size} px-[2px] transition-transform duration-200 ease-out hover:scale-125 hover:drop-shadow-lg`}
          style={{ color }}
        />
      ))}
    </div>
  );
};

export default Stars;
