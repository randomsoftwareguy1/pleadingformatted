import React from 'react';
import { Attorney, Matter } from '../types';

interface SignatureBlockProps {
  matter: Matter;
  date?: string;
}

export function SignatureBlock({ matter, date = 'May 1, 2026' }: SignatureBlockProps) {
  const attorney = matter.attorneys[0];
  const party = matter.parties.find(p => attorney.representing.includes(p.id));

  return (
    <div className="font-serif text-[12pt] leading-[24pt] w-full mt-12">
      <div className="flex justify-between items-end mb-8">
        <div>DATED: {date}</div>
        <div className="text-right font-bold uppercase">
          {attorney.firmName}
        </div>
      </div>

      <div className="flex justify-end mt-16">
        <div className="w-1/2">
          <div className="border-t border-black pt-1">
            By: <span className="ml-4">/s/ {attorney.name}</span>
          </div>
          <div className="mt-2 text-center">
            {attorney.name}
            <br />
            Attorneys for {party?.role} {party?.name}
          </div>
        </div>
      </div>
    </div>
  );
}
