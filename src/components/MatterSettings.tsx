import React from 'react';
import { Matter } from '../types';

interface MatterSettingsProps {
  matter: Matter;
  onChange: (matter: Matter) => void;
}

export function MatterSettings({ matter, onChange }: MatterSettingsProps) {
  const handleChange = (field: keyof Matter, value: any) => {
    onChange({ ...matter, [field]: value });
  };

  const handleCourtChange = (field: string, value: any) => {
    onChange({
      ...matter,
      court: { ...matter.court, [field]: value }
    });
  };

  const handleAttorneyChange = (index: number, field: string, value: any) => {
    const newAttorneys = [...matter.attorneys];
    newAttorneys[index] = { ...newAttorneys[index], [field]: value };
    onChange({ ...matter, attorneys: newAttorneys });
  };

  const handlePartyChange = (index: number, field: string, value: any) => {
    const newParties = [...matter.parties];
    newParties[index] = { ...newParties[index], [field]: value };
    onChange({ ...matter, parties: newParties });
  };

  return (
    <div className="p-4 space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Case Information</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Case Number</label>
            <input 
              type="text" 
              value={matter.caseNumber} 
              onChange={(e) => handleChange('caseNumber', e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Court</label>
            <input 
              type="text" 
              value={matter.court.name} 
              onChange={(e) => handleCourtChange('name', e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Judge</label>
              <input 
                type="text" 
                value={matter.judge} 
                onChange={(e) => handleChange('judge', e.target.value)}
                className="w-full text-sm border border-slate-200 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Department</label>
              <input 
                type="text" 
                value={matter.department} 
                onChange={(e) => handleChange('department', e.target.value)}
                className="w-full text-sm border border-slate-200 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-4">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Document Settings</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Font Family</label>
            <select 
              value={matter.court.fontFamily} 
              onChange={(e) => handleCourtChange('fontFamily', e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white" 
            >
              <option value="Times New Roman, serif">Times New Roman</option>
              <option value="Arial, sans-serif">Arial</option>
              <option value="Century Schoolbook, serif">Century Schoolbook</option>
              <option value="Garamond, serif">Garamond</option>
              <option value="Book Antiqua, serif">Book Antiqua</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Footer Text</label>
            <input 
              type="text" 
              value={matter.footerText || ''} 
              onChange={(e) => handleChange('footerText', e.target.value)}
              placeholder="e.g., MOTION FOR SUMMARY JUDGMENT"
              className="w-full text-sm border border-slate-200 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
            />
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-4">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Parties</h3>
        <div className="space-y-3">
          {matter.parties.map((party, index) => (
            <div key={party.id} className="bg-slate-50 p-3 rounded-md border border-slate-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-slate-600 uppercase">{party.role}</span>
              </div>
              <input 
                type="text" 
                value={party.name} 
                onChange={(e) => handlePartyChange(index, 'name', e.target.value)}
                className="w-full text-sm border border-slate-200 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
              />
            </div>
          ))}
          <button className="w-full py-2 border border-dashed border-slate-300 rounded-md text-sm text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors">
            + Add Party
          </button>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-4">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Lead Attorney</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Name</label>
            <input 
              type="text" 
              value={matter.attorneys[0].name} 
              onChange={(e) => handleAttorneyChange(0, 'name', e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Firm</label>
            <input 
              type="text" 
              value={matter.attorneys[0].firmName} 
              onChange={(e) => handleAttorneyChange(0, 'firmName', e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Bar Number</label>
            <input 
              type="text" 
              value={matter.attorneys[0].barNumber} 
              onChange={(e) => handleAttorneyChange(0, 'barNumber', e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
            />
          </div>
        </div>
      </div>
      
      <div className="pt-4">
        <button className="w-full py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
          Save Changes
        </button>
      </div>
    </div>
  );
}
