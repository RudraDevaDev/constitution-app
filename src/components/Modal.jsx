import { useEffect } from 'react';

export default function Modal({ isOpen, onClose, children }) {
  // Close modal when pressing the Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal open" aria-hidden="false">
      <div className="modal-backdrop" onClick={onClose} />
      <article className="modal-content">
        <button className="modal-close" onClick={onClose}>×</button>
        <div>{children}</div>
      </article>
    </div>
  );
}