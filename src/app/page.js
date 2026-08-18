import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/constants/site";
import { CountdownTimer } from "@/features/timer/components/CountdownTimer";
import { TimerBackdrop } from "@/features/timer/components/TimerBackdrop";
import {
  TARGET_DATE_ISO,
  TARGET_DATE_LABEL,
  TARGET_TIMESTAMP,
} from "@/features/timer/constants/targetDate";
import { getTimeDiff } from "@/features/timer/utils/getTimeDiff";

export const metadata = {
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  keywords: ["countdown", "timer", "days hours minutes seconds", TARGET_DATE_LABEL],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  startDate: TARGET_DATE_ISO,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  location: {
    "@type": "VirtualLocation",
    url: SITE_URL,
  },
};

export default function Home() {
  const initialDiff = getTimeDiff(TARGET_TIMESTAMP);

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4 py-12 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      <TimerBackdrop />
      <CountdownTimer initialDiff={initialDiff} />
    </main>
  );
}
