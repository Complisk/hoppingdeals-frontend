"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PromotionVisualCard } from "@/components/shared/PromotionVisualCard";
import Spinner from "@/components/shared/Spinner";
import {
  formatCampaignLength,
  formatDisplayDate,
  formatDisplayTime,
  getTimeZoneLabel,
} from "@/lib/campaignSchedule";
import { formatPrice, pluralize } from "@/constants/plans";
import type { PromoTextItem } from "@/lib/promotionText";

export interface LaunchReview {
  imageUrl: string;
  backgroundColor: string | number | null;
  text: PromoTextItem[];
  cities: string[];
  states: string[];
  startAt: Date;
  endAt: Date;
  scheduleEnabled: boolean;
  planName: string;
  planPrice: number;
  planPaid: boolean;
  extraStates: number;
  stateCost: number;
}

interface LaunchReviewDialogProps {
  review: LaunchReview | null;
  isLoading?: boolean;
  confirmLabel: string;
  /** Shown above the buttons when launching needs another step first */
  note?: string;
  onConfirm: () => void;
  onClose: () => void;
}

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="grid gap-1 border-b border-border py-3 last:border-b-0 sm:grid-cols-[8rem_1fr]">
    <dt className="text-sm text-muted-foreground">{label}</dt>
    <dd className="text-sm text-foreground">{children}</dd>
  </div>
);

export const LaunchReviewDialog = ({
  review,
  isLoading = false,
  confirmLabel,
  note,
  onConfirm,
  onClose,
}: LaunchReviewDialogProps) => (
  <Dialog open={Boolean(review)} onOpenChange={(open) => !open && onClose()}>
    <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto">
      {review ? (
        <>
          <DialogHeader>
            <DialogTitle>Review Your Promotion</DialogTitle>
            <DialogDescription>
              Check the design, locations, dates and cost before you launch.
            </DialogDescription>
          </DialogHeader>

          <PromotionVisualCard
            imageUrl={review.imageUrl}
            backgroundColor={review.backgroundColor ?? undefined}
            text={review.text.filter((item) => item.content.trim())}
            className="aspect-[4/3] w-full rounded-xl border border-border"
          />

          <dl>
            <Row label="Locations">
              {review.cities.length ? (
                <span className="block">
                  {pluralize(review.cities.length, "city", "cities")}:{" "}
                  {review.cities.join(", ")}
                </span>
              ) : null}
              {review.states.length ? (
                <span className="block">
                  Statewide: {review.states.join(", ")}
                </span>
              ) : null}
            </Row>
            <Row label="Starts">
              {formatDisplayDate(review.startAt)} at {formatDisplayTime(review.startAt)}
            </Row>
            <Row label="Ends">
              {formatDisplayDate(review.endAt)} at {formatDisplayTime(review.endAt)}
            </Row>
            <Row label="Duration">
              {formatCampaignLength(review.startAt, review.endAt)}
            </Row>
            <Row label="Time Zone">{getTimeZoneLabel(review.startAt)}</Row>
            <Row label="Scheduling">
              {review.scheduleEnabled
                ? "Starts and ends automatically"
                : "Manual: you activate it from your dashboard"}
            </Row>
            <Row label="Total Cost">
              <span className="block">
                {review.planName} campaign plan:{" "}
                {review.planPaid ? "already paid" : formatPrice(review.planPrice)}
              </span>
              {review.extraStates > 0 ? (
                <span className="block">
                  Statewide upgrade ({pluralize(review.extraStates, "state", "states")}):{" "}
                  {formatPrice(review.stateCost)}
                </span>
              ) : null}
              <strong className="mt-1 block text-base text-gold">
                {review.planPaid ? "Due today: " : "Total: "}
                {formatPrice((review.planPaid ? 0 : review.planPrice) + review.stateCost)} USD
              </strong>
            </Row>
          </dl>

          {note ? (
            <p className="rounded-lg border border-gold/35 bg-gold/10 px-3 py-2 text-sm text-gold">
              {note}
            </p>
          ) : null}

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
              Back to Editing
            </Button>
            <Button type="button" variant="hero" onClick={onConfirm} disabled={isLoading}>
              {isLoading ? <Spinner className="h-5 w-5" color="currentColor" /> : confirmLabel}
            </Button>
          </DialogFooter>
        </>
      ) : null}
    </DialogContent>
  </Dialog>
);

export default LaunchReviewDialog;
