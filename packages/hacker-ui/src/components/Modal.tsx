import React, { useEffect } from 'react';

export type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

export function Modal({ isOpen, onClose, title, children, className = '' }: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={onClose}>
      <div className={`w-full max-w-lg rounded-md border border-neon/20 bg-base-200 p-4 shadow-xl`} onClick={e => e.stopPropagation()}>
        {title && <div className="mb-2 font-mono text-neon/80">{title}</div>}
        <div className={className}>{children}</div>
      </div>
    </div>
  );
}
