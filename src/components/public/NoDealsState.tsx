"use client";
import HeaderLocationSearch from "@/components/shared/HeaderLocationSearch";

interface NoDealsStateProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
}

// The one "nothing running here yet" message, with the city picker built in so
// shoppers don't have to scroll back up to the header.
export default function NoDealsState({
  title = "No deals available in your area yet.",
  description = "Explore deals in another city.",
  children,
}: NoDealsStateProps) {
  return (
    <div className="hd-empty">
      <p className="font-medium text-foreground">{title}</p>
      <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      <HeaderLocationSearch triggerLabel="Choose a City" align="center" />
      {children}
    </div>
  );
}
