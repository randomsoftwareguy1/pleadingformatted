import React from 'react';

export function TableOfContents() {
  return (
    <div className="font-serif leading-[24pt] text-[12pt] w-full mt-12 page-break-before-always">
      <div className="text-center font-bold uppercase mb-8 text-[14pt]">
        TABLE OF CONTENTS
      </div>

      <div className="flex justify-between font-bold mb-4 border-b border-black pb-1">
        <span></span>
        <span>PAGE</span>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex justify-between">
          <div className="w-5/6 uppercase">
            I. INTRODUCTION
          </div>
          <div className="w-1/6 text-right">
            1
          </div>
        </div>

        <div className="flex justify-between">
          <div className="w-5/6 uppercase">
            II. STATEMENT OF UNDISPUTED MATERIAL FACTS
          </div>
          <div className="w-1/6 text-right">
            2
          </div>
        </div>
        
        <div className="flex justify-between">
          <div className="w-5/6 uppercase">
            III. LEGAL STANDARD
          </div>
          <div className="w-1/6 text-right">
            4
          </div>
        </div>

        <div className="flex justify-between">
          <div className="w-5/6 uppercase">
            IV. ARGUMENT
          </div>
          <div className="w-1/6 text-right">
            5
          </div>
        </div>

        <div className="flex justify-between">
          <div className="w-5/6 pl-8">
            A. Plaintiff is Entitled to Summary Judgment Because There is No Triable Issue of Material Fact.
          </div>
          <div className="w-1/6 text-right">
            5
          </div>
        </div>

        <div className="flex justify-between">
          <div className="w-5/6 pl-8">
            B. Defendant Cannot Establish an Affirmative Defense.
          </div>
          <div className="w-1/6 text-right">
            8
          </div>
        </div>

        <div className="flex justify-between">
          <div className="w-5/6 uppercase">
            V. CONCLUSION
          </div>
          <div className="w-1/6 text-right">
            10
          </div>
        </div>
      </div>
    </div>
  );
}
