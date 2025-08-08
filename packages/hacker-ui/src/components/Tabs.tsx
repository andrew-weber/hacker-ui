import React from 'react';

export type TabItem = { id: string; label: React.ReactNode; content: React.ReactNode };
export type TabsProps = {
  items: TabItem[];
  initialId?: string;
  className?: string;
};

export function Tabs({ items, initialId, className = '' }: TabsProps) {
  const [active, setActive] = React.useState<string>(initialId ?? items[0]?.id);
  const current = items.find(i => i.id === active) ?? items[0];
  return (
    <div className={className}>
      <div className="mb-2 flex gap-2">
        {items.map(i => (
          <button
            key={i.id}
            onClick={() => setActive(i.id)}
            className={`rounded-md border px-3 py-1 text-sm ${
              i.id === active ? 'border-primary text-primary bg-primary/10' : 'border-base-300 text-green-200/80 hover:bg-white/5'
            }`}
          >
            {i.label}
          </button>
        ))}
      </div>
      <div className="rounded-md border border-base-300 bg-black/30 p-3">
        {current?.content}
      </div>
    </div>
  );
}
