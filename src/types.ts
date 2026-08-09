export interface LineItem {
  description: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  flagged: boolean;
  flagReason: string | null;
}

export type ConfidenceLevel = 'high' | 'medium' | 'low';

export interface BillAnalysis {
  vendorName: string;
  billType: string;
  currency: string;
  items: LineItem[];
  totalBilled: number;
  totalExpected: number;
  savingsPotential: number;
  confidence: ConfidenceLevel;
  summary: string;
  disputeMessage: string;
  isUnreadable?: boolean;
  unreadableReason?: string | null;
  originalLanguage?: string;
}

export interface SampleBill {
  id: string;
  title: string;
  category: string;
  tagline: string;
  badge: string;
  imageUrl: string;
  mockData: BillAnalysis;
}
