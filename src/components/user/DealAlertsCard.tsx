"use client";
import { useEffect, useState } from "react";
import { BellRing } from "lucide-react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import HeaderLocationSearch from "@/components/shared/HeaderLocationSearch";
import {
  type DealAlertSettings,
  getDealAlerts,
  saveDealAlerts,
} from "@/services/dealAlertService";

interface SavedLocation {
  city?: string | null;
  state?: string | null;
  state_code?: string | null;
  country?: string | null;
}

const readLocation = (): SavedLocation | null => {
  try {
    return JSON.parse(window.localStorage.getItem("userLocation") || "null");
  } catch {
    return null;
  }
};

const cityLabel = (city?: string | null, stateCode?: string | null) =>
  [city, stateCode].filter(Boolean).join(", ");

// Opt-in email alerts for new deals in one city.
const DealAlertsCard = () => {
  const [settings, setSettings] = useState<DealAlertSettings | null>(null);
  const [location, setLocation] = useState<SavedLocation | null>(null);
  const [loading, setLoading] = useState(true);
  const [available, setAvailable] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const update = () => setLocation(readLocation());
    update();
    window.addEventListener("locationChanged", update);
    getDealAlerts()
      .then(setSettings)
      .catch(() => setAvailable(false))
      .finally(() => setLoading(false));
    return () => window.removeEventListener("locationChanged", update);
  }, []);

  const save = async (enabled: boolean) => {
    setSaving(true);
    try {
      const next = await saveDealAlerts(
        enabled
          ? {
              enabled: true,
              city: location?.city || "",
              stateCode: location?.state_code,
              stateName: location?.state,
              countryCode: location?.country === "United States" ? "US" : null,
            }
          : { enabled: false },
      );
      setSettings(next);
      toast.success(enabled ? "Deal alerts are on" : "Deal alerts are off");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save deal alerts");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !available) return null;

  const on = Boolean(settings?.enabled);
  const alertCity = cityLabel(settings?.city, settings?.stateCode);
  const headerCity = cityLabel(location?.city, location?.state_code);
  const differentCity = on && headerCity && headerCity !== alertCity;

  return (
    <section
      aria-labelledby="deal-alerts-title"
      className="hd-panel mb-8 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="space-y-1">
        <h2 id="deal-alerts-title" className="flex items-center gap-2 text-lg text-foreground">
          <BellRing className="h-5 w-5 text-gold" />
          Deal Alerts
        </h2>
        <p className="text-sm text-foreground/80">
          {on
            ? `We email you when new deals start in ${alertCity}.`
            : location?.city
              ? `Get an email when new deals start in ${headerCity}.`
              : "Choose a city to get an email when new deals start there."}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {!location?.city && !on ? (
          <HeaderLocationSearch triggerLabel="Choose a City" align="center" />
        ) : null}
        {differentCity ? (
          <Button onClick={() => save(true)} disabled={saving}>
            Switch to {headerCity}
          </Button>
        ) : null}
        {on ? (
          <Button variant="outline" onClick={() => save(false)} disabled={saving}>
            Turn Off Alerts
          </Button>
        ) : location?.city ? (
          <Button onClick={() => save(true)} disabled={saving}>
            Turn On Alerts
          </Button>
        ) : null}
      </div>
    </section>
  );
};

export default DealAlertsCard;
