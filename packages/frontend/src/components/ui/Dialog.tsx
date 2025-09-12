import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

type DialogProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
};

function Dialog({ isOpen, onClose, title, children }: DialogProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md lg:max-w-xl p-6 relative" data-aos="fade-up">
        {/* Bouton fermer */}
        <Button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
          icon={<X className="size-5" />}
        />

        {/* Titre optionnel */}
        {title && (
          <h2 className="text-2xl text-center font-semibold text-gray-800 mb-4">{title}</h2>
        )}

        {/* Contenu dynamique */}
        <div>{children}</div>
      </div>
    </div>
  );
}

export { Dialog, type DialogProps };
