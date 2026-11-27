/**
 * Unit tests for Invoice & Payment Feature
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { InvoicePaymentScreen } from '../src/features/buyGold';

jest.mock('../src/hooks/useGoldRates', () => ({
  useGoldRates: () => ({
    rates: {
      rows: [
        {
          goldRate24k: 7850,
          goldRate22k: 7200,
          change: 12,
          isPositive: true,
          timestamp: '2026-11-20T10:00:00Z',
        },
      ],
    },
    loading: false,
    refreshing: false,
    error: null,
    refresh: jest.fn(),
  }),
}));

jest.mock('../src/shared/hooks/useGoldRates', () => ({
  useGoldRates: () => ({
    rates: {
      rows: [
        {
          goldRate24k: 7850,
          goldRate22k: 7200,
          change: 12,
          isPositive: true,
          timestamp: '2026-11-20T10:00:00Z',
        },
      ],
    },
    loading: false,
    refreshing: false,
    error: null,
    refresh: jest.fn(),
  }),
}));

describe('Invoice & Payment Screen', () => {
  it('renders all elements matching reference design', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <InvoicePaymentScreen
          onBack={jest.fn()}
          onPaySuccess={jest.fn()}
          orderDetails={{
            amount: 5000,
            grams: 0.6485,
            goldValue: 4854.37,
            gst: 145.63,
            orderRef: '#GLD-92841',
          }}
        />
      );
    });

    const treeStr = JSON.stringify(renderer.toJSON());

    // Header
    expect(treeStr).toContain('Invoice & Payment');

    // Card 1: Invoice & Breakdown
    expect(treeStr).toContain('Invoice & Breakdown');
    expect(treeStr).toContain('#GLD-92841');
    expect(treeStr).toContain('Verified 24K 999');
    expect(treeStr).toContain('Gold Purity & Type');
    expect(treeStr).toContain('24K (99.9% Pure Gold)');
    expect(treeStr).toContain('0.6485 grams');
    expect(treeStr).toContain('4,854.37');
    expect(treeStr).toContain('145.63');
    expect(treeStr).toContain('FREE (Zero Fee)');
    expect(treeStr).toContain('TOTAL PAYABLE');
    expect(treeStr).toContain('5,000.00');
    expect(treeStr).toContain('Free Vault Storage by Brinks India');

    // Card 2: Payment Methods
    expect(treeStr).toContain('Select Payment Method');
    expect(treeStr).toContain('Fast & Auto-Verified');
    expect(treeStr).toContain('UPI (Instant & 0% Fee)');
    expect(treeStr).toContain('RECOMMENDED');
    expect(treeStr).toContain('GPay');
    expect(treeStr).toContain('PhonePe');
    expect(treeStr).toContain('Paytm');
    expect(treeStr).toContain('BHIM');
    expect(treeStr).toContain('Debit / Credit Card');
    expect(treeStr).toContain('Net Banking');

    // Security & CTA
    expect(treeStr).toContain('256-Bit Bank-Grade SSL Secured Transaction');
    expect(treeStr).toContain('Pay ₹5,000.00 Securely');
  });

  it('renders correctly with default fallback values when orderDetails omitted', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <InvoicePaymentScreen onBack={jest.fn()} onPaySuccess={jest.fn()} />
      );
    });

    const treeStr = JSON.stringify(renderer.toJSON());
    expect(treeStr).toContain('Invoice & Payment');
    expect(treeStr).toContain('#GLD-92841');
    expect(treeStr).toContain('Pay ₹5,000.00 Securely');
  });

  it('renders dynamic plan details for Savings Schemes and SIP', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <InvoicePaymentScreen
          onBack={jest.fn()}
          onPaySuccess={jest.fn()}
          orderDetails={{
            amount: 3620,
            grams: 0.4695,
            goldValue: 3514.56,
            gst: 105.44,
            orderRef: '#SCH-84291',
            purityText: '24K (99.9% Pure Gold)',
            planName: 'Plan 1 - Gold Ornaments',
            planType: 'scheme',
            duration: '2 Months',
            frequency: 'Monthly Auto-Pay (₹3,620/mo)',
            installmentsText: '1st of 2 Months',
            totalTargetValue: '₹7,240',
          }}
        />
      );
    });

    const treeStr = JSON.stringify(renderer.toJSON());
    expect(treeStr).toContain('Plan 1 - Gold Ornaments');
    expect(treeStr).toContain('2 Months');
    expect(treeStr).toContain('Monthly Auto-Pay (₹3,620/mo)');
    expect(treeStr).toContain('1st of 2 Months');
    expect(treeStr).toContain('₹7,240');
    expect(treeStr).toContain('#SCH-84291');
    expect(treeStr).toContain('3,620.00');
    expect(treeStr).toContain('Pay ₹3,620.00 Securely');
  });
});
