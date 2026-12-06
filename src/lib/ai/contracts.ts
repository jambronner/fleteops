export type ExtractedFactCandidate = {
  factType: string;
  valueText?: string;
  valueNumber?: number;
  valueDate?: string;
  confidence: number;
  reasoning?: string;
};
