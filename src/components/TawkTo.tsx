import { useEffect } from "react";

const TawkTo = () => {
  useEffect(() => {
    const propertyId = "YOUR_PROPERTY_ID";
    const widgetId = "YOUR_WIDGET_ID";

    if (propertyId === "YOUR_PROPERTY_ID" || widgetId === "YOUR_WIDGET_ID") {
      // eslint-disable-next-line no-console
      console.warn("Tawk.to: please set your propertyId and widgetId in src/components/TawkTo.tsx");
      return;
    }

    const existing = document.getElementById("tawkto-script");
    if (existing) return;

    const s1 = document.createElement("script");
    s1.id = "tawkto-script";
    s1.async = true;
    s1.src = `https://embed.tawk.to/${propertyId}/${widgetId}`;
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");

    const s0 = document.getElementsByTagName("script")[0];
    if (s0 && s0.parentNode) {
      s0.parentNode.insertBefore(s1, s0);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).Tawk_API = (window as any).Tawk_API || {};
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).Tawk_LoadStart = new Date();
  }, []);

  return null;
};

export default TawkTo;
