"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const STATUS_OPTIONS = [
  { value: "new", label: "Not Contacted" },
  { value: "contacted", label: "Contacted" },
  { value: "joined", label: "Joined" },
  { value: "declined", label: "Declined" },
];

export const OUTREACH_FILTERS = [
  { value: "", label: "All" },
  { value: "ready", label: "Ready to Contact" },
  ...STATUS_OPTIONS,
];

export const OutreachBadge = ({
  status = "new",
  ready,
}: {
  status?: string;
  ready?: boolean;
}) => (
  <span
    className={cn(
      "shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium",
      ready
        ? "border-gold/60 bg-gold/15 text-gold"
        : status === "joined"
          ? "border-success/50 bg-success/10 text-success"
          : "border-border text-muted-foreground",
    )}
  >
    {ready
      ? "Ready to Contact"
      : STATUS_OPTIONS.find((option) => option.value === status)?.label ||
        "Not Contacted"}
  </span>
);

const OutreachPanel = ({
  placeId,
  status = "new",
  notes,
  contactedAt,
  onSave,
}: {
  placeId: string;
  status?: string;
  notes?: string | null;
  contactedAt?: string | null;
  onSave: (payload: { placeId: string; status: string; notes: string }) => Promise<void>;
}) => {
  const [nextStatus, setNextStatus] = useState(status);
  const [nextNotes, setNextNotes] = useState(notes || "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNextStatus(status);
    setNextNotes(notes || "");
  }, [status, notes]);

  const save = async () => {
    setSaving(true);
    try {
      await onSave({ placeId, status: nextStatus, notes: nextNotes });
    } catch {
      // The service already reported the problem to the admin.
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-3 rounded-lg border p-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <Label htmlFor={`status-${placeId}`}>Follow-Up Status</Label>
          <select
            id={`status-${placeId}`}
            value={nextStatus}
            onChange={(event) => setNextStatus(event.target.value)}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <Button onClick={save} disabled={saving}>
          {saving ? "Saving..." : "Save Follow-Up"}
        </Button>
        {contactedAt ? (
          <p className="text-xs text-muted-foreground">
            First contacted {new Date(contactedAt).toLocaleDateString()}
          </p>
        ) : null}
      </div>
      <div className="space-y-1">
        <Label htmlFor={`notes-${placeId}`}>Notes</Label>
        <Textarea
          id={`notes-${placeId}`}
          value={nextNotes}
          maxLength={2000}
          onChange={(event) => setNextNotes(event.target.value)}
          placeholder="Who was contacted, when, and what they said."
        />
      </div>
    </div>
  );
};

export default OutreachPanel;
