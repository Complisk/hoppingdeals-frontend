"use client";

import { useCallback, useState } from "react";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import HelpTooltipTrigger from "@/components/shared/HelpTooltipTrigger";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import DatePicker from "react-datepicker";
import { parseDateOnlyToLocal } from "@/utils/dateOnly";
import {
  formatCampaignLength,
  getLatestEndDate,
  getScheduleError,
  getTimeZoneLabel,
} from "@/lib/campaignSchedule";
import {
  CAMPAIGN_DAYS_PER_MONTH,
  STATE_UPGRADE_PRICE,
  formatPrice,
  pluralize,
} from "@/constants/plans";
import "react-datepicker/dist/react-datepicker.css";

interface ScheduleAndPricingProps {
  selectedTemplate: string | null;
  customImage: string | null;
  selectedCitiesCount: number;
  selectedStatesCount: number;
  startDate: Date | null;
  startTime: string;
  endDate: Date | null;
  endTime: string;
  selectedEndDate?: string;
  /** Longest campaign the plan allows, in days */
  durationDays?: number;
  planName?: string;
  planPrice?: number;
  /** True when an active plan already covers the campaign fee */
  planPaid?: boolean;
  cityLimit?: number;
  freeStatesIncluded?: number;
  stateUnitPrice?: number;
  isLoading?: boolean;
  scheduleEnabled: boolean;
  scheduleToggleDisabled?: boolean;
  scheduleToggleHelpText?: string;
  onScheduleEnabledChange: (enabled: boolean) => void;
  onStartDateChange: (date: Date) => void;
  onStartTimeChange: (time: string) => void;
  onEndDateChange: (date: Date) => void;
  onEndTimeChange: (time: string) => void;
  onRunPromotion: () => void;
  theme?: "light" | "dark";
}

export const ScheduleAndPricing = ({
  selectedCitiesCount,
  selectedStatesCount,
  durationDays = CAMPAIGN_DAYS_PER_MONTH,
  planName,
  planPrice = 0,
  planPaid = false,
  cityLimit = 0,
  startDate,
  startTime,
  endDate,
  endTime,
  selectedEndDate,
  freeStatesIncluded = 0,
  stateUnitPrice = STATE_UPGRADE_PRICE,
  isLoading = false,
  scheduleEnabled,
  scheduleToggleDisabled = false,
  scheduleToggleHelpText,
  onScheduleEnabledChange,
  onStartDateChange,
  onStartTimeChange,
  onEndDateChange,
  onEndTimeChange,
  onRunPromotion,
  theme = "light",
}: ScheduleAndPricingProps) => {
  const dark = theme === "dark";
  const includedStates = Math.max(0, Number(freeStatesIncluded || 0));
  const perStatePrice = Math.max(0, Number(stateUnitPrice || 0));
  const extraStates = Math.max(0, selectedStatesCount - includedStates);
  const stateCost = extraStates * perStatePrice;
  const planCost = planPaid ? 0 : planPrice;
  const totalCost = planCost + stateCost;
  const planEnd = parseDateOnlyToLocal(selectedEndDate) || undefined;
  const latestEndDate = getLatestEndDate(startDate, durationDays, selectedEndDate);
  const scheduleError = getScheduleError({
    startDate,
    startTime,
    endDate,
    endTime,
    durationDays,
    planEndDate: selectedEndDate,
  });
  const lineClass = "flex justify-between items-start gap-3 text-xs";
  const mutedClass = "text-muted-foreground";
  const valueClass = cn("shrink-0 font-medium", dark ? "text-white" : "text-foreground");
  const [isScheduleTooltipOpen, setIsScheduleTooltipOpen] = useState(false);
  const [isPricingTooltipOpen, setIsPricingTooltipOpen] = useState(false);

  const handleScheduleTooltipClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      setIsScheduleTooltipOpen((prev) => !prev);
    },
    [],
  );

  const handlePricingTooltipClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      setIsPricingTooltipOpen((prev) => !prev);
    },
    [],
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <span
          className={cn(
            "text-sm font-medium px-3 py-1 rounded-full",
            dark ? "bg-card/10 text-muted-foreground" : "bg-secondary text-muted-foreground",
          )}
        >
          Step 4
        </span>
        <h3
          className={cn(
            "text-lg font-semibold flex items-center gap-2",
            dark ? "text-white" : "text-foreground",
          )}
        >
          <Clock className={cn("h-5 w-5", dark ? "text-[#FF6B6F]" : "text-primary")} />
          Schedule & Review Pricing
          <TooltipProvider delayDuration={0} skipDelayDuration={0}>
            <Tooltip
              open={isScheduleTooltipOpen}
              onOpenChange={(nextOpen) => {
                if (!nextOpen) setIsScheduleTooltipOpen(false);
              }}
            >
              <HelpTooltipTrigger
                ariaLabel="Schedule and pricing help"
                onClick={handleScheduleTooltipClick}
                className="ml-1"
                iconSize={28}
              />
              <TooltipContent
                sideOffset={10}
                className="w-[calc(100vw-2rem)] max-w-sm text-left text-xs sm:text-base font-normal leading-relaxed bg-[rgb(2_4_10/0.90)] text-white border-white/20 backdrop-blur-[1px] animate-none data-[state=closed]:animate-none"
                onEscapeKeyDown={() => setIsScheduleTooltipOpen(false)}
              >
                We suggest starting your promotion a little before your offer
                begins. For a 1–5 PM offer, for example, start it well before
                1:00 PM that day.
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </h3>
      </div>

      <div
        className={cn(
          "rounded-lg border px-4 py-3",
          dark
            ? "border-white/10 bg-white/[0.03]"
            : "border-border bg-muted/30",
        )}
      >
        <label className="flex items-center justify-between gap-3">
          <span
            className={cn(
              "text-sm font-medium",
              dark ? "text-white" : undefined,
            )}
          >
            Enable Automatic Scheduling
          </span>
          <input
            type="checkbox"
            checked={scheduleEnabled}
            onChange={(e) => onScheduleEnabledChange(e.target.checked)}
            className={cn(
              "h-4 w-4",
              dark ? "accent-[#E31E24]" : undefined,
            )}
            disabled={scheduleToggleDisabled}
          />
        </label>
        <p
          className={cn(
            "mt-2 text-xs",
            dark ? "text-muted-foreground" : "text-muted-foreground",
          )}
        >
          {scheduleToggleHelpText ||
            "When enabled, your promotion automatically starts and ends at the selected dates and times."}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Times are in your time zone: <strong>{getTimeZoneLabel(startDate || undefined)}</strong>.
          Campaigns can run for up to {durationDays} days.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Start Date/Time */}
        <div
          className={cn(
            "rounded-2xl p-6 space-y-4",
            dark
              ? "border border-white/10 bg-[#0A1120]/60"
              : "bg-card border border-border",
          )}
        >
          <div className="space-y-2">
            <Label className={dark ? "text-white" : undefined}>
              Promotion Start Date
            </Label>
            <div className="relative">
              <DatePicker
                selected={startDate}
                onChange={(date: Date) => onStartDateChange(date)}
                selectsStart
                startDate={startDate}
                endDate={endDate}
                maxDate={planEnd}
                minDate={new Date()}
                className={cn(
                  "w-full rounded-lg p-2 focus:ring-2 focus:border-transparent transition-all",
                  dark
                    ? "border border-white/10 bg-[#0A1120] text-white placeholder:text-muted-foreground focus:ring-[#E31E24]"
                    : "border border-border bg-background text-foreground focus:ring-primary",
                )}
                placeholderText="Select start date"
                dateFormat="MMM dd, yyyy"
                calendarClassName={cn(
                  "!bg-card !border-border !text-foreground",
                  dark && "!bg-[#0A1120] !border-white/10 !text-white",
                )}
                wrapperClassName="w-full"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label className={dark ? "text-white" : undefined}>
              Start Time
            </Label>
            <Input
              type="time"
              aria-label="Start time"
              value={startTime}
              onChange={(e) => onStartTimeChange(e.target.value)}
              className={cn(
                "transition-all focus:ring-2",
                dark
                  ? "border-white/10 bg-[#0A1120] text-white focus:ring-[#E31E24]"
                  : "focus:ring-primary",
              )}
            />
          </div>
        </div>

        {/* End Date/Time */}
        <div
          className={cn(
            "rounded-2xl p-6 space-y-4",
            dark
              ? "border border-white/10 bg-[#0A1120]/60"
              : "bg-card border border-border",
          )}
        >
          <div className="space-y-2">
            <Label className={dark ? "text-white" : undefined}>
              Promotion End Date
            </Label>
            <div className="relative">
              <DatePicker
                selected={endDate}
                onChange={(date: Date) => onEndDateChange(date)}
                selectsEnd
                startDate={startDate}
                endDate={endDate}
                maxDate={latestEndDate}
                minDate={startDate || new Date()}
                className={cn(
                  "w-full rounded-lg p-2 focus:ring-2 focus:border-transparent transition-all",
                  dark
                    ? "border border-white/10 bg-[#0A1120] text-white placeholder:text-muted-foreground focus:ring-[#E31E24]"
                    : "border border-border bg-background text-foreground focus:ring-primary",
                )}
                placeholderText="Select end date"
                dateFormat="MMM dd, yyyy"
                calendarClassName={cn(
                  "!bg-card !border-border !text-foreground",
                  dark && "!bg-[#0A1120] !border-white/10 !text-white",
                )}
                wrapperClassName="w-full"
                highlightDates={startDate ? [startDate] : []}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label className={dark ? "text-white" : undefined}>
              End Time
            </Label>
            <Input
              type="time"
              aria-label="End time"
              value={endTime}
              onChange={(e) => onEndTimeChange(e.target.value)}
              className={cn(
                "transition-all focus:ring-2",
                dark
                  ? "border-white/10 bg-[#0A1120] text-white focus:ring-[#E31E24]"
                  : "focus:ring-primary",
              )}
            />
          </div>
        </div>

        {/* Pricing Summary */}
        <div
          className={cn(
            "rounded-2xl p-6 space-y-4",
            dark
              ? "relative overflow-hidden border border-[#E31E24]/30 bg-gradient-to-br from-[#E31E24]/15 via-[#0A1120]/70 to-[#7C3AED]/10 shadow-[0_0_50px_rgb(227_30_36/0.1)]"
              : "bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20",
          )}
        >
          {dark && (
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 left-1/2 h-32 w-64 -translate-x-1/2 rounded-full bg-[#E31E24]/20 blur-3xl"
            />
          )}
          <h4
            className={cn(
              "font-semibold flex items-center gap-2 relative",
              dark ? "text-white" : "text-foreground",
            )}
          >
            Pricing Breakdown
            <TooltipProvider delayDuration={0} skipDelayDuration={0}>
              <Tooltip
                open={isPricingTooltipOpen}
                onOpenChange={(nextOpen) => {
                  if (!nextOpen) setIsPricingTooltipOpen(false);
                }}
              >
                <HelpTooltipTrigger
                  ariaLabel="Pricing breakdown help"
                  onClick={handlePricingTooltipClick}
                  className="ml-0"
                  iconSize={24}
                />
                <TooltipContent
                  sideOffset={10}
                  className="w-[calc(100vw-2rem)] max-w-sm text-left text-xs sm:text-base font-normal leading-relaxed bg-[rgb(2_4_10/0.90)] text-white border-white/20 backdrop-blur-[1px] animate-none data-[state=closed]:animate-none"
                  onEscapeKeyDown={() => setIsPricingTooltipOpen(false)}
                >
                  Your campaign plan covers your cities. Each state you add is a
                  statewide upgrade, charged on top of the plan and running for
                  the same campaign. Select “Review & Launch Promotion” to check
                  everything before going live. Your first promotion takes about
                  an hour to be approved; later ones should be instant.
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </h4>

          <div className="space-y-3 text-sm relative">
            <div className={lineClass}>
              <span className={mutedClass}>
                {planName ? `${planName} campaign plan` : "Campaign plan"}
                <span className="block">
                  {pluralize(selectedCitiesCount, "city", "cities")} selected
                  {cityLimit ? ` of ${cityLimit} included` : ""}
                </span>
              </span>
              <span className={valueClass}>
                {planPaid ? "Already Paid" : formatPrice(planPrice)}
              </span>
            </div>

            <div className={lineClass}>
              <span className={mutedClass}>
                {extraStates > 0
                  ? `Statewide upgrade: ${pluralize(extraStates, "state", "states")} × ${formatPrice(perStatePrice)}`
                  : "Statewide upgrades"}
              </span>
              <span className={valueClass}>{formatPrice(stateCost)}</span>
            </div>

            {startDate && endDate && !scheduleError ? (
              <div className={lineClass}>
                <span className={mutedClass}>Campaign Length</span>
                <span className={valueClass}>
                  {formatCampaignLength(startDate, endDate)}
                </span>
              </div>
            ) : null}

            <div
              className={cn(
                "border-t pt-3 mt-3",
                dark ? "border-white/10" : "border-border",
              )}
            />

            <div className="flex justify-between items-center">
              <span
                className={cn(
                  "font-semibold",
                  dark ? "text-white" : "text-foreground",
                )}
              >
                {planPaid ? "Due Today" : "Total"}
              </span>
              <span
                className={cn(
                  "font-bold",
                  dark
                    ? "text-3xl font-black text-[#FF6B6F] drop-shadow-[0_0_14px_rgb(227_30_36/0.45)]"
                    : "text-lg text-primary",
                )}
              >
                {formatPrice(totalCost)}
              </span>
            </div>
            <p className="text-right text-xs text-muted-foreground">
              All prices in USD
            </p>
          </div>

          {scheduleError ? (
            <p role="alert" className="relative rounded-lg border border-warning/40 bg-warning/10 px-3 py-2 text-xs text-warning">
              {scheduleError}
            </p>
          ) : null}

          {/* Run Button */}
          <Button
            onClick={onRunPromotion}
            disabled={isLoading || Boolean(scheduleError)}
            className={cn(
              "h-auto w-full whitespace-normal mt-6",
              dark &&
                "bv-glow bg-[#E31E24] py-4 text-base font-black text-white hover:bg-[#b91621] transition-all duration-200 active:scale-95",
            )}
          >
            {isLoading ? "Creating..." : "Review & Launch Promotion"}
          </Button>
        </div>
      </div>
    </div>
  );
};
