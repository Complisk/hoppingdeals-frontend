"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppDispatch } from "@/hooks/use-redux";
import { usePromotionService } from "@/services/promotionService";
import { useSubscriptionService } from "@/services/subscriptionService";
import { useBusinessPromotionTemplateService } from "@/services/businessPromotionTemplateService";
import {
  TemplateSelector,
  type TemplateSelection,
} from "@/components/business/TemplateSelector";
import { TextCustomizer } from "@/components/business/TextCustomizer";
import { LocationTargeter } from "@/components/business/LocationTargeter";
import { ScheduleAndPricing } from "@/components/business/ScheduleAndPricing";
import {
  LaunchReviewDialog,
  type LaunchReview,
} from "@/components/business/LaunchReviewDialog";
import { useCampaignPlans } from "@/hooks/use-campaign-plans";
import {
  STATE_UPGRADE_PRICE,
  getDurationDays,
  pluralize,
} from "@/constants/plans";
import {
  combineDateAndTime,
  formatLocalDateOnly,
  getBrowserTimeZone,
  getScheduleError,
} from "@/lib/campaignSchedule";
import { createTextItem } from "@/lib/promotionText";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { toast } from "react-toastify";
import Spinner from "@/components/shared/Spinner";
import { cn } from "@/lib/utils";
import { normalizeWebsiteUrl } from "@/utils/websiteUrl";
import type { PromotionImageAsset } from "@/utils/promotionImageUpload";

interface LocationItem {
  id?: string | number;
  placeId?: string | number;
  name: string;
  type: "city" | "state";
  state_name?: string;
  state_code?: string;
  country_code?: string;
  country_name?: string;
}

interface ScheduleConflictState {
  message: string;
  conflictPromotionId: string | null;
}

interface ConflictPromotionSchedule {
  id: string;
  runDate: string;
  runTime: string;
  stopDate: string;
  stopTime: string;
}

const CreatePromotion = ({
  isVisitor = false,
  theme = "light",
}: {
  isVisitor?: boolean;
  theme?: "light" | "dark";
}) => {
  const dark = theme === "dark";
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeSubscriptionLoading, setActiveSubscriptionLoading] =
    useState(!isVisitor);
  const [loading, setLoading] = useState(false);
  const { createPromotion, getPromotionById } = usePromotionService();
  const { getActive, getCachedActive } = useSubscriptionService();
  const { getTemplateById } = useBusinessPromotionTemplateService();
  const [activeSubscription, setActiveSubscription] = useState<any>(null);
  const [selectedBusinessTemplateId, setSelectedBusinessTemplateId] = useState<
    string | null
  >(null);
  const [loadingBusinessTemplate, setLoadingBusinessTemplate] = useState(false);
  const [shouldScrollToCustomization, setShouldScrollToCustomization] =
    useState(false);
  const customizationSectionRef = useRef<HTMLElement | null>(null);
  const businessTemplateIdFromQuery = String(
    searchParams.get("businessTemplateId") || "",
  ).trim();
  useEffect(() => {
    const load = async () => {
      if (isVisitor) return;
      setActiveSubscriptionLoading(true);
      const cachedSubscription = getCachedActive();
      if (cachedSubscription) {
        setActiveSubscription(cachedSubscription);
        setActiveSubscriptionLoading(false);
      }
      try {
        const sub = await getActive();
        setActiveSubscription(sub);
        setActiveSubscriptionLoading(false);
      } catch (err) {
        console.debug("No active subscription", err);
        setActiveSubscriptionLoading(false);
      }
    };
    load();
  }, []);

  const hasActiveSubscription = Boolean(activeSubscription);

  useEffect(() => {
    if (!hasActiveSubscription) {
      setScheduleEnabled(false);
    }
  }, [hasActiveSubscription]);

  useEffect(() => {
    if (isVisitor) return;
    if (!businessTemplateIdFromQuery) {
      setSelectedBusinessTemplateId(null);
      setShouldScrollToCustomization(false);
      return;
    }
    if (activeSubscriptionLoading) return;

    if (!activeSubscription) {
      toast.info(
        "An active campaign plan is required before using a promotion template.",
      );
      router.push("/business/subscription");
      return;
    }

    let cancelled = false;
    const loadBusinessTemplate = async () => {
      try {
        setLoadingBusinessTemplate(true);
        const template = await getTemplateById(businessTemplateIdFromQuery);
        if (!template || cancelled) return;

        setSelectedBusinessTemplateId(template.id);
        setCustomImage(template.imageUrl || null);
        setSelectedTemplate(template.templateId || null);
        setSelectedTemplateId(template.templateId || null);
        setPromotionText(
          Array.isArray(template.text) && template.text.length
            ? template.text
            : [createTextItem()],
        );
        setBackgroundColor(template.backgroundColor ?? null);
        setTemplateColors(
          Array.isArray(template?.metadata?.templateColors)
            ? template.metadata.templateColors
            : null,
        );
        setPromotionDescription(
          String(template?.metadata?.promotionDescription || ""),
        );
        setWebsiteUrl(String(template?.metadata?.websiteUrl || ""));
        setShouldScrollToCustomization(true);
      } catch (error: any) {
        toast.error(error?.message || "Failed to load promotion template");
        router.push("/business/promotion-templates");
      } finally {
        if (!cancelled) {
          setLoadingBusinessTemplate(false);
        }
      }
    };

    loadBusinessTemplate();
    return () => {
      cancelled = true;
    };
  }, [
    isVisitor,
    businessTemplateIdFromQuery,
    activeSubscriptionLoading,
    activeSubscription,
    router,
  ]);

  useEffect(() => {
    if (!shouldScrollToCustomization || loadingBusinessTemplate) return;

    const timeoutId = window.setTimeout(() => {
      customizationSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setShouldScrollToCustomization(false);
    }, 150);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [shouldScrollToCustomization, loadingBusinessTemplate]);

  // The plan that sets limits: the active one, or the one being previewed.
  const campaignPlans = useCampaignPlans();
  const [selectedPlanId, setSelectedPlanId] = useState<string>("");
  const previewPlan =
    campaignPlans.find((plan) => plan.id === selectedPlanId) ||
    campaignPlans.find((plan) => plan.recommended) ||
    campaignPlans[0];
  const planName: string = hasActiveSubscription
    ? activeSubscription?.template?.name || "Active"
    : previewPlan.name;
  const planPrice = hasActiveSubscription
    ? Number(activeSubscription?.template?.price || 0)
    : previewPlan.price;
  const durationDays = hasActiveSubscription
    ? getDurationDays(activeSubscription?.template?.durationMonths)
    : previewPlan.durationDays;
  const maxAllowedCities = hasActiveSubscription
    ? Math.max(
        0,
        Number(
          activeSubscription?.template?.freeCities ??
            activeSubscription?.freeCities ??
            0,
        ),
      )
    : previewPlan.cities;
  const freeStatesInPlan = Math.max(
    0,
    Number(
      hasActiveSubscription
        ? (activeSubscription?.template?.freeStates ??
            activeSubscription?.freeStates ??
            0)
        : previewPlan.states,
    ),
  );
  const [review, setReview] = useState<LaunchReview | null>(null);

  // Template & Text State
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(
    null,
  );
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [imageAsset, setImageAsset] = useState<PromotionImageAsset | null>(null);
  const [templateColors, setTemplateColors] = useState<string[] | null>(null);
  const [promotionText, setPromotionText] = useState<any[]>(() => [
    createTextItem(),
  ]);
  const [backgroundColor, setBackgroundColor] = useState(null);
  const [promotionDescription, setPromotionDescription] = useState<string>("");
  const [websiteUrl, setWebsiteUrl] = useState<string>("");

  // Location State
  const [selectedCities, setSelectedCities] = useState<LocationItem[]>([]);
  const [selectedStates, setSelectedStates] = useState<LocationItem[]>([]);
  const [months, setMonths] = useState(1);

  const normalizeLocationId = (location: any): string =>
    String(location?.placeId || location?.id || "").trim();

  const cityKey = (location: any): string =>
    [
      String(location?.name || "")
        .trim()
        .toLowerCase(),
      String(location?.state_code || "")
        .trim()
        .toUpperCase(),
      String(location?.country_code || "")
        .trim()
        .toUpperCase(),
    ].join("|") || normalizeLocationId(location);

  const stateKey = (location: any): string =>
    [
      String(location?.state_code || location?.name || "")
        .trim()
        .toUpperCase(),
      String(location?.country_code || "")
        .trim()
        .toUpperCase(),
    ].join("|") || normalizeLocationId(location);

  const dedupeBy = (items: any[], getKey: (item: any) => string) => {
    const seen = new Set<string>();
    const result: any[] = [];
    for (const item of items || []) {
      const key = getKey(item);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      result.push(item);
    }
    return result;
  };

  useEffect(() => {
    if (activeSubscriptionLoading) return;
    if (selectedCities.length <= maxAllowedCities) return;
    setSelectedCities((prev) => prev.slice(0, maxAllowedCities));
    toast.info(
      `The ${planName} plan includes ${pluralize(maxAllowedCities, "city", "cities")}. Extra cities were removed.`,
    );
  }, [maxAllowedCities, activeSubscriptionLoading]);

  // Schedule State
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");
  const [scheduleEnabled, setScheduleEnabled] = useState(false);
  const [scheduleConflict, setScheduleConflict] =
    useState<ScheduleConflictState | null>(null);
  const [conflictPromotionSchedule, setConflictPromotionSchedule] =
    useState<ConflictPromotionSchedule | null>(null);
  const handleStartDateChange = (date: Date) => {
    setStartDate(date);
  };

  const handleEndDateChange = (date: Date) => {
    setEndDate(date);
  };

  // Template & Image handlers
  const handleTemplateSelect = (template: TemplateSelection) => {
    setSelectedTemplate(template.id);
    setCustomImage(template.imageUrl);
    setImageAsset(null);
    const resolvedTemplateId =
      template.templateId === undefined ? template.id : template.templateId;
    setSelectedTemplateId(resolvedTemplateId);
    setTemplateColors(template.colors ?? null);
    setSelectedBusinessTemplateId(null);
  };

  const handleImageUpload = (image: PromotionImageAsset) => {
    setCustomImage(image.url);
    setImageAsset(image);
    setSelectedTemplate(null);
    setSelectedTemplateId(null);
    setTemplateColors(null);
    setSelectedBusinessTemplateId(null);
  };

  // Location handlers
  const handleAddCity = (location: LocationItem) => {
    if (maxAllowedCities <= 0) {
      toast.error("Your campaign plan does not include city targeting.");
      return;
    }

    if (selectedCities.length >= maxAllowedCities) {
      toast.error(
        `The ${planName} plan includes up to ${pluralize(maxAllowedCities, "city", "cities")}.`,
      );
      return;
    }

    const normalizedLocation = {
      ...location,
      id: normalizeLocationId(location),
      placeId: normalizeLocationId(location),
    };

    setSelectedCities((prev) =>
      dedupeBy([...prev, normalizedLocation], cityKey).slice(
        0,
        maxAllowedCities,
      ),
    );
  };

  const handleRemoveCity = (id: string) =>
    setSelectedCities((prev) =>
      prev.filter((c) => normalizeLocationId(c) !== String(id)),
    );

  const handleAddState = (location: LocationItem) => {
    const normalizedLocation = {
      ...location,
      id: normalizeLocationId(location),
      placeId: normalizeLocationId(location),
    };

    setSelectedStates((prev) =>
      dedupeBy([...prev, normalizedLocation], stateKey),
    );
  };

  const handleRemoveState = (id: string) =>
    setSelectedStates((prev) =>
      prev.filter((s) => normalizeLocationId(s) !== String(id)),
    );

  useEffect(() => {
    setScheduleConflict(null);
    setConflictPromotionSchedule(null);
  }, [startDate, endDate, startTime, endTime, scheduleEnabled]);

  const loadConflictPromotionSchedule = async (conflictPromotionId: string) => {
    const { response } = await getPromotionById(conflictPromotionId);
    if (!response) {
      setConflictPromotionSchedule(null);
      return;
    }

    setConflictPromotionSchedule({
      id: String(response.id),
      runDate: String(response.runDate || ""),
      runTime: String(response.runTime || "").slice(0, 5),
      stopDate: String(response.stopDate || ""),
      stopTime: String(response.stopTime || "").slice(0, 5),
    });
  };

  /** Checks the form and returns the schedule, or explains what is missing. */
  const readSchedule = () => {
    if (!selectedTemplate && !customImage) {
      toast.error("Please select a design or upload an image.");
      return null;
    }

    if (selectedCities.length === 0 && selectedStates.length === 0) {
      toast.error("Please add at least one city or state.");
      return null;
    }

    if (!startDate || !endDate || !startTime || !endTime) {
      toast.error("Please select the start and end dates and times.");
      return null;
    }

    if (websiteUrl.trim() && !normalizeWebsiteUrl(websiteUrl)) {
      toast.error("Please enter a valid website URL.");
      return null;
    }

    const scheduleError = getScheduleError({
      startDate,
      startTime,
      endDate,
      endTime,
      durationDays,
      planEndDate: activeSubscription?.endDate,
    });
    if (scheduleError) {
      toast.error(scheduleError);
      return null;
    }

    const startAt = combineDateAndTime(startDate, startTime);
    const endAt = combineDateAndTime(endDate, endTime);
    if (!startAt || !endAt) {
      toast.error("Invalid start or end time.");
      return null;
    }

    return { startAt, endAt };
  };

  const handleReviewPromotion = () => {
    if (activeSubscriptionLoading) return;
    const schedule = readSchedule();
    if (!schedule) return;

    const extraStates = Math.max(0, selectedStates.length - freeStatesInPlan);
    setReview({
      imageUrl: customImage || "",
      backgroundColor,
      text: promotionText,
      cities: selectedCities.map((city) =>
        [city.name, city.state_code].filter(Boolean).join(", "),
      ),
      states: selectedStates.map((state) => state.name),
      startAt: schedule.startAt,
      endAt: schedule.endAt,
      scheduleEnabled: isVisitor || hasActiveSubscription ? scheduleEnabled : false,
      planName,
      planPrice,
      planPaid: hasActiveSubscription,
      extraStates,
      stateCost: extraStates * STATE_UPGRADE_PRICE,
    });
  };

  // Launch Promotion handler
  const handleRunPromotion = async () => {
    if (isVisitor) {
      router.push("/business/register");
      return;
    }
    if (!activeSubscription) {
      router.push("/business/subscription");
      return;
    }
    const schedule = readSchedule();
    if (!schedule) {
      setReview(null);
      return;
    }

    const normalizedWebsiteUrl = normalizeWebsiteUrl(websiteUrl);
    const browserTimezone = getBrowserTimeZone();
    const startLocalDateTime = schedule.startAt;
    const endLocalDateTime = schedule.endAt;

    setLoading(true);
    setScheduleConflict(null);
    setConflictPromotionSchedule(null);
    const payload: any = {
      templateId: selectedTemplateId || undefined,
      businessTemplateId: selectedBusinessTemplateId || undefined,
      imageUrl: customImage || selectedTemplateId || "",
      text: promotionText.filter((item) => String(item?.content || "").trim()),
      backgroundColor,
      cities: dedupeBy(selectedCities, cityKey),
      states: dedupeBy(selectedStates, stateKey),
      runDate: formatLocalDateOnly(startLocalDateTime),
      stopDate: formatLocalDateOnly(endLocalDateTime),
      runTime: startTime,
      stopTime: endTime,
      scheduleEnabled: hasActiveSubscription ? scheduleEnabled : false,
      scheduleTimezone: browserTimezone,
      metadata: {
        promotionDescription,
        ...(imageAsset ? { image: imageAsset } : {}),
        ...(normalizedWebsiteUrl ? { websiteUrl: normalizedWebsiteUrl } : {}),
        ...(templateColors?.length ? { templateColors } : {}),
      },
    };

    try {
      const { error } = await createPromotion(dispatch, payload);
      if (error) {
        const err: any = error;
        const conflictPromotionId = String(
          err?.conflictPromotionId ||
            err?.raw?.conflictPromotionId ||
            err?.response?.data?.conflictPromotionId ||
            "",
        ).trim();
        const conflictCode = String(
          err?.code || err?.raw?.code || err?.response?.data?.code || "",
        ).trim();
        const backendMessage = String(
          err?.message || err?.raw?.message || "Schedule conflict detected.",
        ).trim();
        const selectedStartIsToday =
          startDate &&
          formatLocalDateOnly(startDate) === formatLocalDateOnly(new Date());
        const isScheduleConflict =
          conflictCode === "SCHEDULE_CONFLICT" ||
          Boolean(conflictPromotionId) ||
          /schedule conflict|overlaps this request/i.test(backendMessage);

        if (isScheduleConflict) {
          toast.error("You already have a scheduled promotion at this time.");
          const userMessage = selectedStartIsToday
            ? "You already have a scheduled promotion for today in this selected time. Please update that promotion first."
            : backendMessage;
          setScheduleConflict({
            message: userMessage,
            conflictPromotionId: conflictPromotionId || null,
          });
          if (conflictPromotionId) {
            await loadConflictPromotionSchedule(conflictPromotionId);
          }
        }
        return;
      }
    } catch (err: any) {
      toast.error(err?.message || "Failed to create promotion");
    } finally {
      setLoading(false);
      setReview(null);
    }
  };

  return (
    <div className="w-full space-y-8 sm:space-y-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1
            className={cn(
              "text-2xl font-bold sm:text-3xl",
              dark ? "text-white" : "text-foreground",
            )}
          >
            Create Promotion
          </h1>
          <p
            className={cn(
              dark ? "text-muted-foreground" : "text-muted-foreground",
            )}
          >
            Design, customize, and launch your promotion.
          </p>
        </div>

        {!isVisitor &&
          (activeSubscriptionLoading ? (
            <div className="flex items-center gap-2">
              <Spinner className="animate-spin h-5 w-5 text-foreground" />
              <span className="text-sm text-foreground">
                Loading your plan...
              </span>
            </div>
          ) : (
            <div className="w-full sm:w-auto">
              {/* Subscription status label */}
              {activeSubscription && activeSubscription.endDate ? (
                (() => {
                  const end = new Date(activeSubscription.endDate);
                  const today = new Date();
                  if (end >= today) {
                    return (
                      <div className="rounded-lg bg-success/10 px-3 py-2 text-sm text-success">
                        Campaign plan active until{" "}
                        {new Date(
                          activeSubscription.endDate,
                        ).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long", // This shows the full month name, e.g., January
                          day: "numeric",
                        })}
                      </div>
                    );
                  }
                  return (
                    <a
                      href="/business/subscription"
                      className="block rounded-lg bg-warning/10 px-3 py-2 text-sm text-warning"
                    >
                      Campaign plan expired. Choose a new plan.
                    </a>
                  );
                })()
              ) : (
                <a
                  href="/business/subscription"
                  className="block rounded-lg bg-primary/10 px-3 py-2 text-sm text-primary-light"
                >
                  No active campaign plan. Choose a plan.
                </a>
              )}
            </div>
          ))}
      </div>

      {loadingBusinessTemplate && (
        <div
          className={cn(
            "rounded-lg border px-3 py-2 text-sm",
            dark
              ? "border-white/10 bg-white/[0.04] text-muted-foreground"
              : "border-border bg-muted/30 text-muted-foreground",
          )}
        >
          Loading your promotion template...
        </div>
      )}

      {/* Step 1: Template */}
      <section
        className={cn(
          "rounded-2xl p-4 sm:p-6",
          dark
            ? "bv-card border-white/10 bg-[#0B1220]/70"
            : "hd-panel",
        )}
      >
        <TemplateSelector
          selectedTemplate={selectedTemplate}
          customImage={customImage}
          onTemplateSelect={handleTemplateSelect}
          onImageUpload={handleImageUpload}
          usePromotionUpload
          theme={theme}
        />
      </section>

      {/* Step 2: Text Customizer */}
      <section
        ref={customizationSectionRef}
        className={cn(
          "rounded-2xl p-4 sm:p-6",
          dark
            ? "bv-card border-white/10 bg-[#0B1220]/70"
            : "hd-panel",
        )}
      >
        <TextCustomizer
          selectedTemplate={selectedTemplate}
          customImage={customImage}
          promotionText={promotionText}
          backgroundColor={backgroundColor}
          onTextChange={(text) => {
            if (Array.isArray(text)) setPromotionText(text as any[]);
          }}
          promotionDescription={promotionDescription}
          websiteUrl={websiteUrl}
          onImageUpload={handleImageUpload}
          usePromotionUpload
          onPromotionDescriptionChange={(e) => setPromotionDescription(e)}
          onWebsiteUrlChange={setWebsiteUrl}
          onBackgroundColorChange={setBackgroundColor}
          theme={theme}
        />
      </section>

      {/* Step 3: Location */}
      <section
        className={cn(
          "rounded-2xl p-4 sm:p-6",
          dark
            ? "bv-card border-white/10 bg-[#0B1220]/70"
            : "hd-panel",
        )}
      >
        <LocationTargeter
          maxCities={maxAllowedCities}
          hasActiveSubscription={
            isVisitor || activeSubscriptionLoading || hasActiveSubscription
          }
          planName={planName}
          planOptions={
            hasActiveSubscription || activeSubscriptionLoading
              ? undefined
              : campaignPlans
          }
          selectedPlanId={previewPlan.id}
          onSelectPlan={setSelectedPlanId}
          selectedCities={selectedCities}
          selectedStates={selectedStates}
          onAddCity={handleAddCity}
          onRemoveCity={handleRemoveCity}
          onAddState={handleAddState}
          onRemoveState={handleRemoveState}
          theme={theme}
        />
      </section>

      {/* Step 4: Schedule & Pricing */}
      {scheduleConflict && (
        <section
          className={cn(
            "rounded-lg border px-4 py-4",
            dark
              ? "border-[#E31E24]/40 bg-[#E31E24]/10"
              : "border-primary/40 bg-primary/10",
          )}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-2">
              <AlertTriangle
                className={cn(
                  "mt-0.5 h-4 w-4",
                  dark ? "text-[#FF6B6F]" : "text-primary-light",
                )}
              />
              <div className="space-y-1">
                <p
                  className={cn(
                    "text-sm",
                    dark ? "text-red-200" : "text-primary-light",
                  )}
                >
                  {scheduleConflict.message}
                </p>
                {conflictPromotionSchedule && (
                  <p
                    className={cn(
                      "text-xs",
                      dark ? "text-red-300" : "text-primary-light",
                    )}
                  >
                    Existing schedule: Start {conflictPromotionSchedule.runDate}{" "}
                    {conflictPromotionSchedule.runTime} and End{" "}
                    {conflictPromotionSchedule.stopDate}{" "}
                    {conflictPromotionSchedule.stopTime}
                  </p>
                )}
              </div>
            </div>
            {scheduleConflict.conflictPromotionId && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className={
                  dark
                    ? "border-[#E31E24]/50 bg-transparent text-red-200 hover:bg-[#E31E24]/10 hover:text-white"
                    : "border-primary/40 bg-card text-primary-light hover:bg-primary/15"
                }
                onClick={() =>
                  router.push(
                    `/business/edit-promotion/${scheduleConflict.conflictPromotionId}`,
                  )
                }
              >
                Edit Conflicting Promotion
              </Button>
            )}
          </div>
        </section>
      )}
      <section
        className={cn(
          "rounded-2xl p-4 sm:p-6",
          dark
            ? "bv-card border-white/10 bg-[#0B1220]/70"
            : "hd-panel",
        )}
      >
        <ScheduleAndPricing
          selectedTemplate={selectedTemplate}
          customImage={customImage}
          selectedCitiesCount={selectedCities.length}
          selectedStatesCount={selectedStates.length}
          startDate={startDate}
          startTime={startTime}
          endDate={endDate}
          endTime={endTime}
          freeStatesIncluded={freeStatesInPlan}
          durationDays={durationDays}
          planName={planName}
          planPrice={planPrice}
          planPaid={hasActiveSubscription}
          cityLimit={maxAllowedCities}
          onStartDateChange={(date: Date) => handleStartDateChange(date)}
          onStartTimeChange={setStartTime}
          onEndDateChange={(date: Date) => handleEndDateChange(date)}
          onEndTimeChange={setEndTime}
          scheduleEnabled={scheduleEnabled}
          onScheduleEnabledChange={setScheduleEnabled}
          scheduleToggleDisabled={!isVisitor && !hasActiveSubscription}
          scheduleToggleHelpText={
            !isVisitor && !hasActiveSubscription
              ? "Automatic scheduling is available once you have an active campaign plan."
              : undefined
          }
          onRunPromotion={handleReviewPromotion}
          selectedEndDate={activeSubscription?.endDate}
          isLoading={loading}
          theme={theme}
        />
      </section>

      <LaunchReviewDialog
        review={review}
        isLoading={loading}
        confirmLabel={
          isVisitor
            ? "Create Your Free Business Page"
            : hasActiveSubscription
              ? "Launch Promotion"
              : "Choose a Campaign Plan"
        }
        note={
          isVisitor
            ? "Create your free business page to launch. This preview is not saved when you leave the page."
            : hasActiveSubscription
              ? undefined
              : "You need an active campaign plan to launch. This preview is not saved when you leave the page."
        }
        onConfirm={handleRunPromotion}
        onClose={() => setReview(null)}
      />
    </div>
  );
};

export default CreatePromotion;
