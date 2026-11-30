/**
 * src/types/job.types.ts
 *
 * Types for jobs and technicians.
 * A Job is created from an ExtractedEnquiry and assigned to a Technician.
 */

import type { ServiceCategory } from './enquiry.types';

// ---- Job status ---------------------------------------------------------

/**
 * Full lifecycle of a repair job.
 * Order matters — do not reorder without updating all consumers.
 */
export type JobStatus =
  | 'New'
  | 'Scheduled'
  | 'On the way'
  | 'Arrived'
  | 'Inspection completed'
  | 'Awaiting approval'
  | 'In progress'
  | 'Completed';

export const JOB_STATUSES: JobStatus[] = [
  'New',
  'Scheduled',
  'On the way',
  'Arrived',
  'Inspection completed',
  'Awaiting approval',
  'In progress',
  'Completed',
];

// ---- Job ----------------------------------------------------------------

export interface Job {
  id: string;
  enquiryId: string;
  customerId: string;
  technicianId?: string;
  serviceCategory: ServiceCategory;
  description: string;
  status: JobStatus;
  scheduledAt?: string; // ISO 8601
  completedAt?: string; // ISO 8601
  createdAt: string;    // ISO 8601
  updatedAt: string;    // ISO 8601
}

// ---- Technician ---------------------------------------------------------

export type TechnicianStatus = 'available' | 'busy' | 'offline';

export interface Technician {
  id: string;
  name: string;
  phone: string; // 10-digit Indian mobile
  skills: ServiceCategory[];
  status: TechnicianStatus;
  /** Current city / area for dispatch matching */
  locality: string;
  createdAt: string; // ISO 8601
}
