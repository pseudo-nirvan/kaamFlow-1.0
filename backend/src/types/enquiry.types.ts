/**
 * src/types/enquiry.types.ts
 *
 * Types for customer voice/text enquiries.
 * Enquiries are the entry point: a customer describes a problem,
 * the system extracts structured info, then creates a Job.
 */

// ---- Service categories -------------------------------------------------

export type ServiceCategory =
  | 'Plumbing'
  | 'Electrical'
  | 'Carpentry'
  | 'AC servicing'
  | 'Appliance repair'
  | 'General maintenance';

// ---- Raw enquiry --------------------------------------------------------

/**
 * A raw inbound enquiry submitted by a customer.
 * May be a voice transcript or typed text.
 */
export interface CustomerEnquiry {
  id: string;
  customerId: string;
  rawText: string;
  /** Audio file URL if submitted as a voice note */
  audioUrl?: string;
  createdAt: string; // ISO 8601
}

// ---- Extracted / structured enquiry ------------------------------------

/**
 * Structured information extracted from the raw enquiry
 * (by LLM processing in a future task).
 */
export interface ExtractedEnquiry {
  enquiryId: string;
  serviceCategory: ServiceCategory;
  problemDescription: string;
  /** Customer's preferred appointment window, if mentioned */
  preferredTime?: string;
  /** Location extracted from the transcript */
  locality?: string;
  /** Confidence score from the extraction model, 0–1 */
  confidence: number;
  extractedAt: string; // ISO 8601
}
