import React, { useState } from 'react';
import { Check, Copy, Landmark } from 'lucide-react';

export const RIB = 'BJ0610102800345997000753';
export const BANQUE = 'BOA (Bank of Africa)';
const RIB_AFFICHE = 'BJ061 01028 003459970007 53';

/** RIB de l'établissement, copiable en un clic. */
const RibCopy = ({ compact = false }: { compact?: boolean }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(RIB);
    } catch {
      // Navigateurs anciens : sélection manuelle via un champ temporaire
      const field = document.createElement('textarea');
      field.value = RIB;
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={compact ? '' : 'rounded-xl border border-gray-200 bg-white p-4'}>
      {!compact && (
        <p className="mb-2 flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Landmark size={16} className="text-sogem-orange" /> Virement bancaire · {BANQUE}
        </p>
      )}
      <div className="flex items-center gap-2 rounded-lg bg-gray-100 p-2 pl-3">
        <span className="min-w-0 flex-1 select-all break-words font-mono text-sm font-semibold tracking-wide text-gray-900">
          {RIB_AFFICHE}
        </span>
        <button
          type="button"
          onClick={copy}
          className={`flex flex-shrink-0 items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold text-white transition-colors ${
            copied ? 'bg-green-600' : 'bg-sogem-orange hover:bg-sogem-orange/90'
          }`}
          aria-label="Copier le RIB"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Copié' : 'Copier'}
        </button>
      </div>
      <span className="sr-only" aria-live="polite">{copied ? 'RIB copié' : ''}</span>
    </div>
  );
};

export default RibCopy;
