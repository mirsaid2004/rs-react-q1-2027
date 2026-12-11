import React from 'react';
import Button from './Button';

type TabsProps = {
  list: { title: string; value: string }[];
  value: string;
  onChange: React.MouseEventHandler<HTMLButtonElement>;
} & React.ComponentProps<'div'>;

const isActive = (val1: string, val2: string) => val1.toLowerCase() === val2.toLowerCase();

function Tabs({ list, value, onChange, className, ...rest }: TabsProps) {
  return (
    <div {...rest} className={`tabs-component ${className}`}>
      {list.map((tab) => (
        <Button
          key={tab.value}
          size="small"
          className="tabs-component__tab"
          data-value={tab.value}
          data-active={isActive(tab.value, value)}
          onClick={onChange}
        >
          {tab.title}
        </Button>
      ))}
    </div>
  );
}

export default Tabs;
