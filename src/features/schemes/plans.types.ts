export interface SchemeTypeItem {
  id: number;
  name: string;
}

export interface SchemeTypesApiResponse {
  success: boolean;
  message?: string;
  data: SchemeTypeItem[];
}
