/**
 * API integration layer.
 * All calls to external/custom backend go through here.
 * Replace the stub implementations with real fetch() calls when your backend is ready.
 */

export interface SendNotificationPayload {
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  message: string;
  recipients: string[];
}

export interface SendNotificationResult {
  success: boolean;
  sent: number;
  error?: string;
}

// Stub: replace with POST /api/notify when backend is ready
export async function sendEventNotification(
  payload: SendNotificationPayload
): Promise<SendNotificationResult> {
  console.info('[api] sendEventNotification stub called', payload);
  return { success: false, sent: 0, error: 'Backend not yet connected.' };
}
