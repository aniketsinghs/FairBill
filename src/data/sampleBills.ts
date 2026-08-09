import { SampleBill } from '../types';

export const SAMPLE_BILLS: SampleBill[] = [
  {
    id: 'att-mobile-clean',
    title: 'AT&T Mobile',
    category: 'Mobile & Utility',
    tagline: 'Verified fair bill with no overcharges',
    badge: 'Verified Fair',
    imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
    mockData: {
      vendorName: 'AT&T Mobile',
      billType: 'Wireless Utility',
      currency: '$',
      totalBilled: 124.50,
      totalExpected: 124.50,
      savingsPotential: 0.00,
      confidence: 'high',
      summary: 'Audit complete! No overcharges detected. You\'re paying exactly what you should.',
      disputeMessage: 'No dispute needed. This bill has been verified fair.',
      items: [
        {
          description: 'Unlimited Wireless Plan',
          quantity: 1,
          unitPrice: 95.00,
          lineTotal: 95.00,
          flagged: false,
          flagReason: null,
        },
        {
          description: 'Device Protection Plan',
          quantity: 1,
          unitPrice: 15.00,
          lineTotal: 15.00,
          flagged: false,
          flagReason: null,
        },
        {
          description: 'Regulatory Fees & Surcharges',
          quantity: 1,
          unitPrice: 14.50,
          lineTotal: 14.50,
          flagged: false,
          flagReason: null,
        },
      ],
    },
  },
  {
    id: 'hospital-discrepancies',
    title: 'Recent Hospital Bill',
    category: 'Medical & Healthcare',
    tagline: 'Emergency Room surcharge charged twice & high tax rate',
    badge: 'Save $12.50',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80',
    mockData: {
      vendorName: 'General Hospital Center',
      billType: 'Medical Statement',
      currency: '$',
      totalBilled: 497.50,
      totalExpected: 485.00,
      savingsPotential: 12.50,
      confidence: 'high',
      summary: 'We analyzed your recent hospital bill and identified 2 potential discrepancies including a duplicate Emergency Room surcharge and an inflated local tax assessment.',
      disputeMessage: `Subject: Inquiry Regarding Recent Hospital Invoice Discrepancies - Acct #9041

Dear Billing Department,

I hope this message finds you well. I am writing to respectfully request a review of the recent invoice dated August 2026 for Account #9041.

Upon reviewing the itemized charges, I noticed a few entries that seem unclear or may have been applied in error:
- "Emergency Room Surcharge" ($250.00) - Charged twice on line items.
- "Local Tax Assessment" ($12.50) - Tax rate looks too high (7% applied, expected 5%).

Could you please provide clarification on these items or assist in adjusting the balance if they were charged in error? I value our continued relationship and want to ensure my account remains in good standing.

Thank you for your time and assistance in resolving this matter.

Best regards,
[Your Name]
[Your Contact Information]`,
      items: [
        {
          description: 'Emergency Room Surcharge',
          quantity: 1,
          unitPrice: 250.00,
          lineTotal: 250.00,
          flagged: true,
          flagReason: 'Charged twice on invoice statement',
        },
        {
          description: 'Local Tax Assessment',
          quantity: 1,
          unitPrice: 12.50,
          lineTotal: 12.50,
          flagged: true,
          flagReason: 'Tax rate looks too high (7% applied, expected 5%)',
        },
        {
          description: 'Standard Consultation',
          quantity: 1,
          unitPrice: 150.00,
          lineTotal: 150.00,
          flagged: false,
          flagReason: null,
        },
        {
          description: 'Blood Work Panel',
          quantity: 1,
          unitPrice: 85.00,
          lineTotal: 85.00,
          flagged: false,
          flagReason: null,
        },
      ],
    },
  },
  {
    id: 'vendor-invoice-dispute',
    title: 'Service Vendor Acct #48291',
    category: 'Commercial Invoice',
    tagline: 'Incorrect plan tier & invalid late fee',
    badge: 'Save $60.00',
    imageUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80',
    mockData: {
      vendorName: 'Service Vendor',
      billType: 'Invoice Statement',
      currency: '$',
      totalBilled: 210.00,
      totalExpected: 150.00,
      savingsPotential: 60.00,
      confidence: 'high',
      summary: 'Found 2 invalid charges totaling $60.00: Premium Service Tier Fee billed while on standard plan ($45.00) and Late Payment Penalty ($15.00) despite timely payment.',
      disputeMessage: `Subject: Inquiry Regarding Recent Invoice Discrepancies - Acct #48291

Dear Billing Department,

I hope this message finds you well. I am writing to respectfully request a review of the recent invoice dated August 2026 for Account #48291.

Upon reviewing the itemized charges, I noticed a few entries that seem unclear or may have been applied in error:
- "Premium Service Tier Fee" ($45.00) - I am currently on the standard plan.
- "Late Payment Penalty" ($15.00) - My previous payment was processed on time on August 1st.

Could you please provide clarification on these items or assist in adjusting the balance if they were charged in error? I value our continued relationship and want to ensure my account remains in good standing.

Thank you for your time and assistance in resolving this matter.

Best regards,
[Your Name]
[Your Contact Information]`,
      items: [
        {
          description: 'Premium Service Tier Fee',
          quantity: 1,
          unitPrice: 45.00,
          lineTotal: 45.00,
          flagged: true,
          flagReason: 'Incorrect Plan: Account is currently subscribed to Standard tier',
        },
        {
          description: 'Late Payment Penalty',
          quantity: 1,
          unitPrice: 15.00,
          lineTotal: 15.00,
          flagged: true,
          flagReason: 'Paid on time: Previous cycle payment received before due date',
        },
        {
          description: 'Base Monthly Subscription',
          quantity: 1,
          unitPrice: 150.00,
          lineTotal: 150.00,
          flagged: false,
          flagReason: null,
        },
      ],
    },
  },
  {
    id: 'coffee-cove-receipt',
    title: 'The Coffee Cove',
    category: 'Restaurant & Cafe',
    tagline: 'Morning coffee & sandwich itemized receipt',
    badge: 'Save $2.10',
    imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
    mockData: {
      vendorName: 'The Coffee Cove',
      billType: 'Receipt',
      currency: '$',
      totalBilled: 13.23,
      totalExpected: 11.13,
      savingsPotential: 2.10,
      confidence: 'high',
      summary: 'Receipt arithmetic check found $2.10 mismatch between line items subtotal and total billed.',
      disputeMessage: 'Hi The Coffee Cove, my receipt on 12 Oct 2023 showed items totaling $11.13, but total billed was $13.23. Please check and credit the $2.10 overcharge.',
      items: [
        {
          description: 'Specialty Latte',
          quantity: 1,
          unitPrice: 4.75,
          lineTotal: 4.75,
          flagged: false,
          flagReason: null,
        },
        {
          description: 'Artisan Sandwich',
          quantity: 1,
          unitPrice: 7.50,
          lineTotal: 7.50,
          flagged: false,
          flagReason: null,
        },
        {
          description: 'Unexplained Service Fee',
          quantity: 1,
          unitPrice: 2.10,
          lineTotal: 2.10,
          flagged: true,
          flagReason: 'Subtotal calculation error: $2.10 added above list price sum',
        },
      ],
    },
  },
];
