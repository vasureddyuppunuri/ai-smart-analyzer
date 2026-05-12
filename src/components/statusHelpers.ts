type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export function getTransactionStatusVariant(status: string): BadgeVariant {
  switch (status) {
    case 'completed': return 'success';
    case 'pending': return 'warning';
    case 'failed': return 'danger';
    default: return 'neutral';
  }
}

export function getInvoiceStatusVariant(status: string): BadgeVariant {
  switch (status) {
    case 'paid': return 'success';
    case 'pending': return 'warning';
    case 'overdue': return 'danger';
    case 'draft': return 'neutral';
    default: return 'neutral';
  }
}

export function getComplianceStatusVariant(status: string): BadgeVariant {
  switch (status) {
    case 'passed': return 'success';
    case 'warning': return 'warning';
    case 'failed': return 'danger';
    case 'pending': return 'info';
    default: return 'neutral';
  }
}

export function getRiskSeverityVariant(severity: string): BadgeVariant {
  switch (severity) {
    case 'low': return 'info';
    case 'medium': return 'warning';
    case 'high': return 'danger';
    case 'critical': return 'danger';
    default: return 'neutral';
  }
}
