"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const fmt = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: site.timeZone,
});

/** Local time where Firat is. Rendered after mount so server HTML never disagrees. */
export function LocalTime() {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const d = new Date();
      setNow(fmt.format(d));
      // Re-align to the next minute boundary so the clock never lags.
      timer = setTimeout(tick, 60_000 - (d.getSeconds() * 1000 + d.getMilliseconds()));
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  return (
    <span className="nums inline-block min-w-[4.5em] transition-opacity duration-300" style={{ opacity: now ? 1 : 0 }}>
      {now ?? "0:00 AM"}
    </span>
  );
}
