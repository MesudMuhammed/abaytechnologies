import { useEffect } from "react";

const TawkTo = () => {
  useEffect(() => {
    const propertyId = "6a51289fa6558f1d451fe628";
    const widgetId = "1jt6gde17";

    const existing = document.getElementById("tawkto-script");
    if (existing) return;

    const loadChat = () => {
      if (document.getElementById("tawkto-script")) return;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).Tawk_API = (window as any).Tawk_API || {};
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).Tawk_LoadStart = new Date();

      const script = document.createElement("script");
      script.id = "tawkto-script";
      script.async = true;
      script.src = `https://embed.tawk.to/${propertyId}/${widgetId}`;
      script.charset = "UTF-8";
      script.setAttribute("crossorigin", "*");
      document.head.appendChild(script);
    };

    // Give the page's content priority over the third-party chat download.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const scheduleChat = () => {
      timer = setTimeout(loadChat, 3000);
    };
    if (document.readyState === "complete") scheduleChat();
    else window.addEventListener("load", scheduleChat, { once: true });

    return () => {
      window.removeEventListener("load", scheduleChat);
      if (timer !== undefined) clearTimeout(timer);
    };
  }, []);

  return null;
};

export default TawkTo;
