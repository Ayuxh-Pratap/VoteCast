import React from 'react';
import { cn } from '@/lib/utils';

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

const Icon = ({ name, className, size = 24 }: IconProps) => {
  // This is a placeholder for icon mapping
  // In a real implementation, you'd import from lucide-react or your icon library
  const iconMap: Record<string, React.ComponentType<any>> = {
    // Add your icon mappings here
  };

  const IconComponent = iconMap[name];
  
  if (!IconComponent) {
    return <div className={cn('w-4 h-4', className)} />;
  }

  return <IconComponent className={cn('w-4 h-4', className)} size={size} />;
};

export { Icon };
