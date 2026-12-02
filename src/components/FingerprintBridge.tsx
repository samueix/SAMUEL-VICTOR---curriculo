import { useEffect } from 'react';
import { useVisitorData } from '@fingerprint/react';
import { setFingerprintVisitor } from '../lib/track';

export default function FingerprintBridge() {
  const { data } = useVisitorData({ immediate: true });

  useEffect(() => {
    const visitorId = (data as any)?.visitor_id || (data as any)?.visitorId;
    const requestId =
      (data as any)?.event_id || (data as any)?.request_id || (data as any)?.requestId || '';
    if (visitorId) {
      setFingerprintVisitor(String(visitorId), String(requestId));
    }
  }, [data]);

  return null;
}
