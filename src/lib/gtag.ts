export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type GTagEvent = {
  action: string;
  category?: string;
  label?: string;
  value?: number;
};

export function sendGAEvent({ action, category, label, value }: GTagEvent) {
  if (typeof window === "undefined" || !GA_ID) return;

  const gtag = (window as any).gtag;
  if (!gtag) return;

  gtag("event", action, {
    event_category: category,
    event_label: label,
    value,
  });
}
