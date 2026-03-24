import React from 'react';
import { Matter } from '../types';

interface ProofOfServiceProps {
  matter: Matter;
  documentTitle: string;
}

export function ProofOfService({ matter, documentTitle }: ProofOfServiceProps) {
  return (
    <div className="font-serif text-[12pt] leading-[24pt] w-full mt-12 page-break-before-always">
      <div className="text-center font-bold uppercase mb-8 text-[14pt]">
        PROOF OF SERVICE
      </div>
      
      <div className="mb-4">
        <span className="font-bold">STATE OF CALIFORNIA, COUNTY OF LOS ANGELES</span>
      </div>
      
      <p className="mb-4 text-justify indent-8">
        I am employed in the County of Los Angeles, State of California. I am over the age of 18 and not a party to the within action. My business address is {matter.attorneys[0].address.split('\n').join(', ')}.
      </p>
      
      <p className="mb-4 text-justify indent-8">
        On May 1, 2026, I served the foregoing document described as: <strong>{documentTitle.toUpperCase()}</strong> on the interested parties in this action by placing a true copy thereof enclosed in sealed envelopes addressed as follows:
      </p>

      <div className="ml-8 mb-8">
        {matter.parties.filter(p => p.role === 'Defendant').map(p => (
          <div key={p.id} className="mb-4">
            <div className="font-bold">{p.name}</div>
            <div>c/o Opposing Counsel</div>
            <div>123 Defense Blvd, Suite 100</div>
            <div>Los Angeles, CA 90012</div>
          </div>
        ))}
      </div>

      <div className="mb-4">
        <span className="font-bold">[X] BY MAIL:</span> I am "readily familiar" with the firm's practice of collection and processing correspondence for mailing. Under that practice it would be deposited with the U.S. postal service on that same day with postage thereon fully prepaid at Los Angeles, California in the ordinary course of business.
      </div>

      <p className="mb-8 text-justify indent-8">
        I declare under penalty of perjury under the laws of the State of California that the above is true and correct.
      </p>

      <div className="flex justify-between items-end mt-12">
        <div>Executed on May 1, 2026, at Los Angeles, California.</div>
      </div>

      <div className="flex justify-end mt-12">
        <div className="w-1/2">
          <div className="border-t border-black pt-1">
            <span className="ml-4">/s/ Legal Assistant</span>
          </div>
          <div className="mt-2 text-center">
            Declarant
          </div>
        </div>
      </div>
    </div>
  );
}
