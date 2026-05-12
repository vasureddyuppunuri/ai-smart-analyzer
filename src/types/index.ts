export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  category: string;
  status: 'completed' | 'pending' | 'failed';
  account: string;
  counterparty: string;
  reference: string;
  reconciled: boolean;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  client: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue' | 'draft';
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Account {
  id: string;
  name: string;
  institution: string;
  balance: number;
  currency: string;
  type: 'checking' | 'savings' | 'credit' | 'investment';
  lastSync: string;
}

export interface CashFlowData {
  month: string;
  inflow: number;
  outflow: number;
  net: number;
}

export interface ForecastData {
  month: string;
  actual?: number;
  predicted: number;
  lowerBound: number;
  upperBound: number;
}

export interface ComplianceCheck {
  id: string;
  name: string;
  category: 'KYC' | 'AML' | 'PCI-DSS' | 'SOX' | 'GDPR';
  status: 'passed' | 'warning' | 'failed' | 'pending';
  lastChecked: string;
  description: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
}

export interface RiskAlert {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  category: string;
  acknowledged: boolean;
}

export interface KPICard {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
}
