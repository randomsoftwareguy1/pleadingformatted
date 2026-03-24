import { CourtProfile, Matter, LegalDocument } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const mockCourtProfiles: CourtProfile[] = [
  {
    id: 'ca-superior-28',
    name: 'California Superior Court (28-Line)',
    jurisdiction: 'California',
    lineCount: 28,
    lineSpacing: 2,
    fontFamily: 'Times New Roman, serif',
    fontSize: 12,
    margins: { top: 1, bottom: 1, left: 1, right: 1 },
    hasVerticalLines: true,
    footerStyle: 'short-title-and-page',
  },
  {
    id: 'fed-district-ca',
    name: 'U.S. District Court, C.D. Cal.',
    jurisdiction: 'Federal',
    lineCount: 28,
    lineSpacing: 2,
    fontFamily: 'Times New Roman, serif',
    fontSize: 12,
    margins: { top: 1, bottom: 1, left: 1, right: 1 },
    hasVerticalLines: true,
    footerStyle: 'short-title-and-page',
  }
];

export const mockMatter: Matter = {
  id: 'matter-1',
  caseNumber: '24-CV-01234',
  caseName: 'Smith v. Jones Corp.',
  court: mockCourtProfiles[0],
  judge: 'Hon. Jane Doe',
  department: 'Dept. 45',
  footerText: 'MOTION FOR SUMMARY JUDGMENT',
  parties: [
    { id: 'p1', name: 'John Smith', role: 'Plaintiff' },
    { id: 'd1', name: 'Jones Corp.', role: 'Defendant' }
  ],
  attorneys: [
    {
      id: 'a1',
      name: 'Jane Lawyer',
      barNumber: 'SBN 123456',
      firmName: 'Lawyer & Associates LLP',
      address: '123 Legal Way, Suite 400\nLos Angeles, CA 90001',
      phone: '(555) 123-4567',
      email: 'jane@lawyer.com',
      representing: ['p1']
    }
  ]
};

export const mockDocuments: LegalDocument[] = [
  {
    id: 'doc-1',
    matterId: 'matter-1',
    title: 'Notice of Motion and Motion for Summary Judgment',
    type: 'Motion',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    sections: [
      { id: uuidv4(), type: 'caption', content: '' },
      { id: uuidv4(), type: 'title', content: 'NOTICE OF MOTION AND MOTION FOR SUMMARY JUDGMENT' },
      { id: uuidv4(), type: 'toc', content: '' },
      { id: uuidv4(), type: 'toa', content: '' },
      { id: uuidv4(), type: 'body', content: '<p>TO ALL PARTIES AND THEIR ATTORNEYS OF RECORD:</p><p>PLEASE TAKE NOTICE that on May 1, 2026, at 9:00 a.m., or as soon thereafter as the matter may be heard in Department 45 of the above-entitled Court, located at 111 North Hill Street, Los Angeles, California 90012, Plaintiff John Smith will, and hereby does, move this Court for an order granting summary judgment in his favor and against Defendant Jones Corp.</p>' },
      { id: uuidv4(), type: 'signature', content: '' },
      { id: uuidv4(), type: 'proof-of-service', content: '' }
    ]
  }
];
