/**
 * DigitGold - Scheme Types API Service
 * Endpoint: GET /scheme-types
 */

import { transport } from '../../../core/api/transport';
import { ENDPOINTS } from '../../../core/api/endpoints';

export interface SchemeTypeItem {
  id: number;
  name: string;
}

export interface SchemeTypesApiResponse {
  success: boolean;
  message?: string;
  data: SchemeTypeItem[];
}

export const schemesApi = {
  /**
   * Fetch active scheme types
   * GET {BASE_URL}/scheme-types
   */
  async getSchemeTypes(): Promise<SchemeTypesApiResponse> {
    const response = await transport.get<SchemeTypesApiResponse>(
      ENDPOINTS.SCHEMES.LIST
    );
    return response.data;
  },

  /**
   * Fetch scheme details by ID
   * GET {BASE_URL}/schemes/:id
   */
  async getSchemeDetails(id: string | number): Promise<any> {
    const response = await transport.get(ENDPOINTS.SCHEMES.DETAILS(id));
    return response.data;
  },
};

export default schemesApi;
