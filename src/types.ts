export type CourtProfile = {
  id: string;
  name: string;
  jurisdiction: string;
  lineCount: number; // e.g., 28
  lineSpacing: number; // e.g., 2 (double spaced)
  fontFamily: string; // e.g., 'Times New Roman'
  fontSize: number; // e.g., 12
  margins: {
    top: number; // in inches
    bottom: number;
    left: number;
    right: number;
  };
  hasVerticalLines: boolean;
  footerStyle: 'page-number-only' | 'short-title-and-page';
};

export type Party = {
  id: string;
  name: string;
  role: string; // e.g., 'Plaintiff', 'Defendant'
};

export type Attorney = {
  id: string;
  name: string;
  barNumber: string;
  firmName: string;
  address: string;
  phone: string;
  email: string;
  representing: string[]; // Party IDs
};

export type Matter = {
  id: string;
  caseNumber: string;
  caseName: string;
  court: CourtProfile;
  judge: string;
  department: string;
  parties: Party[];
  attorneys: Attorney[];
  footerText?: string;
};

export type DocumentSectionType = 
  | 'caption'
  | 'title'
  | 'heading'
  | 'body'
  | 'signature'
  | 'proof-of-service'
  | 'toc'
  | 'toa';

export type DocumentSection = {
  id: string;
  type: DocumentSectionType;
  content: string; // HTML or JSON content for the editor
  metadata?: any;
};

export type LegalDocument = {
  id: string;
  matterId: string;
  title: string;
  type: string; // e.g., 'Motion', 'Declaration'
  sections: DocumentSection[];
  createdAt: string;
  updatedAt: string;
};
