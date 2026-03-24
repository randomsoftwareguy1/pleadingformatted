import React, { useState } from 'react';
import { Attorney, Matter, Party } from '../types';

interface CaptionBlockProps {
  matter: Matter;
  documentTitle: string;
  onChange?: (data: any) => void;
}

export function CaptionBlock({ matter, documentTitle, onChange }: CaptionBlockProps) {
  const [attorney, setAttorney] = useState<Attorney>(matter.attorneys[0]);
  const [parties, setParties] = useState<Party[]>(matter.parties);

  return (
    <div className="font-serif text-[12pt] leading-[24pt] w-full">
      {/* Attorney Info */}
      <div className="mb-8">
        <div className="font-bold uppercase">{attorney.name}</div>
        <div>{attorney.barNumber}</div>
        <div className="whitespace-pre-wrap">{attorney.firmName}</div>
        <div className="whitespace-pre-wrap">{attorney.address}</div>
        <div>Telephone: {attorney.phone}</div>
        <div>Email: {attorney.email}</div>
        <div className="mt-2">
          Attorneys for {parties.find(p => attorney.representing.includes(p.id))?.role}
          {' '}
          {parties.find(p => attorney.representing.includes(p.id))?.name}
        </div>
      </div>

      {/* Court Name */}
      <div className="text-center font-bold uppercase mb-8 text-[14pt]">
        {matter.court.name}
      </div>

      {/* Caption Table */}
      <div className="flex w-full border-t-2 border-b-2 border-black" style={{ minHeight: '3in' }}>
        {/* Left Side: Parties */}
        <div className="w-[55%] border-r-2 border-black pr-4 py-4 flex flex-col justify-between">
          <div>
            {parties.filter(p => p.role === 'Plaintiff').map((p, i) => (
              <div key={p.id} className="mb-2">
                <span className="uppercase">{p.name}</span>,
                {i === parties.filter(p => p.role === 'Plaintiff').length - 1 && (
                  <div className="mt-4 text-right">Plaintiff,</div>
                )}
              </div>
            ))}
            
            <div className="my-4 text-center">v.</div>
            
            {parties.filter(p => p.role === 'Defendant').map((p, i) => (
              <div key={p.id} className="mb-2">
                <span className="uppercase">{p.name}</span>,
                {i === parties.filter(p => p.role === 'Defendant').length - 1 && (
                  <div className="mt-4 text-right">Defendant.</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Case Info & Title */}
        <div className="w-[45%] pl-4 py-4 flex flex-col">
          <div className="mb-4">
            <span className="font-bold">Case No.: </span>
            {matter.caseNumber}
          </div>
          
          <div className="font-bold uppercase mb-6 text-center">
            {documentTitle}
          </div>
          
          <div className="mt-auto space-y-1">
            <div className="flex justify-between">
              <span>Judge:</span>
              <span>{matter.judge}</span>
            </div>
            <div className="flex justify-between">
              <span>Dept:</span>
              <span>{matter.department}</span>
            </div>
            <div className="flex justify-between">
              <span>Hearing Date:</span>
              <span>May 1, 2026</span>
            </div>
            <div className="flex justify-between">
              <span>Time:</span>
              <span>9:00 a.m.</span>
            </div>
            <div className="flex justify-between">
              <span>Action Filed:</span>
              <span>Jan 15, 2024</span>
            </div>
            <div className="flex justify-between">
              <span>Trial Date:</span>
              <span>None Set</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
