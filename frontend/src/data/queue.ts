import type { QueueStatus } from '../types/dashboard';

/** Mock queue status from the After Typhoon banner (Figma 413:568). */
export const QUEUE_STATUS: QueueStatus = {
  line: 'Line 1',
  priority: 'Urgent',
  nowServing: '2025-01-00245',
  upNext: '2025-01-40937',
};
