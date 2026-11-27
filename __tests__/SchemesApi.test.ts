/**
 * Unit tests for Schemes API Service and Schema Mapping
 */

import { schemesApi } from '../src/features/schemes/services/schemesApi';
import { transport } from '../src/core/api/transport';
import { ENDPOINTS } from '../src/core/api/endpoints';
import {
  mapSchemeTypeToPlan,
  mapSchemeTypesToPlans,
  DEFAULT_SCHEME_TYPES,
} from '../src/features/schemes/models/schemes.model';

jest.mock('../src/core/api/transport');

describe('Schemes API Service & Schema Mapping', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls GET /scheme-types on schemesApi.getSchemeTypes', async () => {
    const mockApiResponse = {
      success: true,
      message: 'Active scheme types loaded.',
      data: [
        { id: 6, name: 'kavin' },
        { id: 5, name: 'kavingold' },
        { id: 1, name: 'Monthly Gold Ornaments' },
        { id: 3, name: 'Old Gold Advance' },
        { id: 2, name: 'One-Time Lump-Sum' },
        { id: 4, name: 'Wedding Jewellery Advance' },
      ],
    };

    (transport.get as jest.Mock).mockResolvedValueOnce({
      data: mockApiResponse,
    });

    const result = await schemesApi.getSchemeTypes();

    expect(transport.get).toHaveBeenCalledWith(ENDPOINTS.SCHEMES.LIST);
    expect(result.success).toBe(true);
    expect(result.data.length).toBe(6);
    expect(result.data[0].name).toBe('kavin');
  });

  it('correctly maps API scheme types into GoldSavingsPlan objects', () => {
    const plans = mapSchemeTypesToPlans(DEFAULT_SCHEME_TYPES);

    expect(plans.length).toBe(6);

    // 1. kavin
    expect(plans[0].title).toBe('kavin');
    expect(plans[0].id).toBe('6');
    expect(plans[0].duration).toBe('6 Months');
    expect(plans[0].monthlyAmount).toBe(2500);

    // 2. kavingold
    expect(plans[1].title).toBe('kavingold');
    expect(plans[1].id).toBe('5');
    expect(plans[1].duration).toBe('11 Months');
    expect(plans[1].monthlyAmount).toBe(5000);

    // 3. Monthly Gold Ornaments
    expect(plans[2].title).toBe('Monthly Gold Ornaments');
    expect(plans[2].id).toBe('1');
    expect(plans[2].duration).toBe('2 Months');
    expect(plans[2].monthlyAmount).toBe(3620);

    // 4. Old Gold Advance
    expect(plans[3].title).toBe('Old Gold Advance');
    expect(plans[3].id).toBe('3');

    // 5. One-Time Lump-Sum
    expect(plans[4].title).toBe('One-Time Lump-Sum');
    expect(plans[4].id).toBe('2');

    // 6. Wedding Jewellery Advance
    expect(plans[5].title).toBe('Wedding Jewellery Advance');
    expect(plans[5].id).toBe('4');
  });

  it('maps arbitrary new scheme types dynamically', () => {
    const customItem = { id: 99, name: 'Festival Gold Bonanza' };
    const plan = mapSchemeTypeToPlan(customItem, 0);

    expect(plan.id).toBe('99');
    expect(plan.title).toBe('Festival Gold Bonanza');
    expect(plan.highlights?.length).toBeGreaterThan(0);
    expect(plan.image).toBeDefined();
  });
});
