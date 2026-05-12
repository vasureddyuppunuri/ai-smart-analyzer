import { useState } from 'react';
import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';
import { getInvoiceStatusVariant } from '../components/statusHelpers';
import {
  Plus,
  Search,
  FileText,
  Send,
  Eye,
  ChevronDown,
} from 'lucide-react';
import { invoices } from '../data/mockData';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

const statusFilters = ['All', 'Paid', 'Pending', 'Overdue', 'Draft'];

export default function Invoices() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [expandedInvoice, setExpandedInvoice] = useState<string | null>(null);

  const filtered = invoices.filter((inv) => {
    const matchesSearch =
      inv.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.client.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      selectedStatus === 'All' || inv.status === selectedStatus.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const totalPaid = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.amount, 0);
  const totalPending = invoices.filter(i => i.status === 'pending').reduce((s, i) => s + i.amount, 0);
  const totalOverdue = invoices.filter(i => i.status === 'overdue').reduce((s, i) => s + i.amount, 0);
  const totalDraft = invoices.filter(i => i.status === 'draft').reduce((s, i) => s + i.amount, 0);

  return (
    <div>
      <Header title="Invoices" subtitle="Create, track, and manage invoices" />

      <div className="p-6 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Paid</p>
              <StatusBadge label="Paid" variant="success" />
            </div>
            <p className="text-2xl font-bold text-slate-900 mt-2">{formatCurrency(totalPaid)}</p>
            <p className="text-xs text-slate-400 mt-1">{invoices.filter(i => i.status === 'paid').length} invoices</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Pending</p>
              <StatusBadge label="Pending" variant="warning" />
            </div>
            <p className="text-2xl font-bold text-slate-900 mt-2">{formatCurrency(totalPending)}</p>
            <p className="text-xs text-slate-400 mt-1">{invoices.filter(i => i.status === 'pending').length} invoices</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Overdue</p>
              <StatusBadge label="Overdue" variant="danger" />
            </div>
            <p className="text-2xl font-bold text-slate-900 mt-2">{formatCurrency(totalOverdue)}</p>
            <p className="text-xs text-slate-400 mt-1">{invoices.filter(i => i.status === 'overdue').length} invoices</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Draft</p>
              <StatusBadge label="Draft" variant="neutral" />
            </div>
            <p className="text-2xl font-bold text-slate-900 mt-2">{formatCurrency(totalDraft)}</p>
            <p className="text-xs text-slate-400 mt-1">{invoices.filter(i => i.status === 'draft').length} invoices</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[250px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search by invoice number or client..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg p-1">
              {statusFilters.map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    selectedStatus === status
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
              <Plus className="w-4 h-4" />
              New Invoice
            </button>
          </div>
        </div>

        {/* Invoice List */}
        <div className="space-y-4">
          {filtered.map((invoice) => (
            <div
              key={invoice.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div
                className="flex items-center justify-between p-6 cursor-pointer"
                onClick={() =>
                  setExpandedInvoice(
                    expandedInvoice === invoice.id ? null : invoice.id
                  )
                }
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <p className="text-sm font-semibold text-slate-900">
                        {invoice.invoiceNumber}
                      </p>
                      <StatusBadge
                        label={invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                        variant={getInvoiceStatusVariant(invoice.status)}
                      />
                    </div>
                    <p className="text-sm text-slate-500 mt-0.5">{invoice.client}</p>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <p className="text-lg font-bold text-slate-900">
                      {formatCurrency(invoice.amount)}
                    </p>
                    <p className="text-xs text-slate-400">
                      Due: {invoice.dueDate}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Send className="w-4 h-4" />
                    </button>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 transition-transform ${
                        expandedInvoice === invoice.id ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </div>
              </div>

              {expandedInvoice === invoice.id && (
                <div className="px-6 pb-6 border-t border-slate-100">
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm font-medium text-slate-700">Line Items</p>
                      <p className="text-xs text-slate-400">
                        Issued: {invoice.issueDate}
                      </p>
                    </div>
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-100">
                          <th className="text-left py-2 text-xs font-medium text-slate-500">
                            Description
                          </th>
                          <th className="text-right py-2 text-xs font-medium text-slate-500">
                            Qty
                          </th>
                          <th className="text-right py-2 text-xs font-medium text-slate-500">
                            Unit Price
                          </th>
                          <th className="text-right py-2 text-xs font-medium text-slate-500">
                            Total
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {invoice.items.map((item, idx) => (
                          <tr key={idx} className="border-b border-slate-50">
                            <td className="py-2.5 text-sm text-slate-700">
                              {item.description}
                            </td>
                            <td className="py-2.5 text-sm text-slate-600 text-right">
                              {item.quantity}
                            </td>
                            <td className="py-2.5 text-sm text-slate-600 text-right">
                              {formatCurrency(item.unitPrice)}
                            </td>
                            <td className="py-2.5 text-sm font-medium text-slate-900 text-right">
                              {formatCurrency(item.total)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr>
                          <td colSpan={3} className="py-3 text-sm font-semibold text-slate-900 text-right">
                            Total
                          </td>
                          <td className="py-3 text-sm font-bold text-slate-900 text-right">
                            {formatCurrency(invoice.amount)}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
              <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">No invoices match your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
