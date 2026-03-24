import React from 'react';

export function TableOfAuthorities() {
  return (
    <div className="font-serif text-[12pt] leading-[24pt] w-full mt-12 page-break-before-always">
      <div className="text-center font-bold uppercase mb-8 text-[14pt]">
        TABLE OF AUTHORITIES
      </div>

      <div className="flex justify-between font-bold mb-4 border-b border-black pb-1">
        <span>CASES</span>
        <span>PAGE(S)</span>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex justify-between">
          <div className="w-5/6">
            <span className="italic">Anderson v. Liberty Lobby, Inc.</span>,
            <br />
            <span className="ml-8">477 U.S. 242 (1986)</span>
          </div>
          <div className="w-1/6 text-right">
            4, 5, 7
          </div>
        </div>

        <div className="flex justify-between">
          <div className="w-5/6">
            <span className="italic">Celotex Corp. v. Catrett</span>,
            <br />
            <span className="ml-8">477 U.S. 317 (1986)</span>
          </div>
          <div className="w-1/6 text-right">
            4, 6
          </div>
        </div>
        
        <div className="flex justify-between">
          <div className="w-5/6">
            <span className="italic">Matsushita Elec. Indus. Co. v. Zenith Radio Corp.</span>,
            <br />
            <span className="ml-8">475 U.S. 574 (1986)</span>
          </div>
          <div className="w-1/6 text-right">
            5
          </div>
        </div>
      </div>

      <div className="flex justify-between font-bold mb-4 border-b border-black pb-1 mt-8">
        <span>STATUTES & RULES</span>
        <span>PAGE(S)</span>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex justify-between">
          <div className="w-5/6">
            Fed. R. Civ. P. 56
          </div>
          <div className="w-1/6 text-right">
            4, 8
          </div>
        </div>
        <div className="flex justify-between">
          <div className="w-5/6">
            28 U.S.C. § 1332
          </div>
          <div className="w-1/6 text-right">
            2
          </div>
        </div>
      </div>
    </div>
  );
}
