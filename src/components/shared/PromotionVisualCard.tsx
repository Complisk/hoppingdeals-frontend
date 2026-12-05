"use client";
import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import OptimizeImage from "./OptimizeImage";
import { extractCloudinaryPublicId } from "@/utils/extractCloudinaryPublicId";
import { getPromoTextStyle, type PromoTextItem } from "@/lib/promotionText";

type TextItem = Omit<PromoTextItem, "id"> & { id?: string };

/** Lets the builder drag text around on its preview. */
export interface PromotionTextEditing {
  selectedIndex: number;
  onSelect: (index: number) => void;
  onMove: (index: number, x: number, y: number) => void;
}

interface ImageTransform {
  focalX: number;
  focalY: number;
  zoom: number;
}

interface PromotionVisualCardProps {
  imageUrl?: string | null;
  backgroundColor?: string | number;
  text?: TextItem | TextItem[];
  showOverlay?: boolean;
  imageTransform?: ImageTransform;
  modal?: boolean;
  className?: string;
  children?: React.ReactNode;
  textEditing?: PromotionTextEditing;
}

const clampPercent = (value: number) =>
  Math.round(Math.min(100, Math.max(0, value)));

export const PromotionVisualCard = ({
  imageUrl,
  backgroundColor,
  text = [],
  showOverlay = true,
  imageTransform,
  className,
  modal = false,
  textEditing,
  children,
}: PromotionVisualCardProps) => {
  const textLayerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    index: number;
    pointerX: number;
    pointerY: number;
    x: number;
    y: number;
  } | null>(null);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLSpanElement>,
    index: number,
    item: TextItem,
  ) => {
    if (!textEditing) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      index,
      pointerX: event.clientX,
      pointerY: event.clientY,
      x: Number(item.x),
      y: Number(item.y),
    };
    textEditing.onSelect(index);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    const drag = dragRef.current;
    const layer = textLayerRef.current?.getBoundingClientRect();
    if (!textEditing || !drag || !layer?.width || !layer.height) return;
    textEditing.onMove(
      drag.index,
      clampPercent(drag.x + ((event.clientX - drag.pointerX) / layer.width) * 100),
      clampPercent(drag.y + ((event.clientY - drag.pointerY) / layer.height) * 100),
    );
  };

  const handlePointerEnd = () => {
    dragRef.current = null;
  };
  const cloudinaryPublicId = imageUrl
    ? extractCloudinaryPublicId(imageUrl)
    : null;
  const textItems = Array.isArray(text) ? text : text ? [text] : [];
  const bgBrightness = Number(backgroundColor);

  return (
    <div
      className={cn("relative w-full overflow-hidden bg-muted  ", className)}
    >
      {/* Image layer: the complete image is always visible over its blurred backdrop. */}
      {imageUrl && (
        <div
          className="absolute inset-0"
          style={{
            filter:
              bgBrightness === 50
                ? "brightness(50%)"
                : bgBrightness === 70
                  ? "brightness(30%)"
                  : bgBrightness === 100
                    ? "brightness(0%)"
                    : "brightness(100%)",
          }}
        >
          <div className="absolute inset-0 scale-110 opacity-70 blur-2xl" aria-hidden="true">
            {cloudinaryPublicId ? (
              <OptimizeImage publicId={cloudinaryPublicId} className="h-full w-full object-cover" crop="fill" />
            ) : (
              <img src={imageUrl} alt="" className="h-full w-full object-cover" />
            )}
          </div>
          <div className="absolute inset-0 bg-black/10" aria-hidden="true" />
          <div className="relative z-10 h-full w-full">
            {cloudinaryPublicId ? (
              <OptimizeImage
                publicId={cloudinaryPublicId}
                alt="Promotion"
                className="h-full w-full object-contain"
                style={{ objectPosition: `${imageTransform?.focalX ?? 50}% ${imageTransform?.focalY ?? 50}%` }}
              />
            ) : (
              <img
                src={imageUrl}
                alt="Promotion"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
                style={{
                  objectPosition: `${imageTransform?.focalX ?? 50}% ${imageTransform?.focalY ?? 50}%`,
                  transform: `scale(${imageTransform?.zoom ?? 1})`,
                  transformOrigin: "center center",
                }}
              />
            )}
          </div>
        </div>
      )}
      {textItems.length > 0 && (
        <div
          ref={textLayerRef}
          className="absolute left-0 right-0 inset-0 z-30 pointer-events-none "
        >
          {textItems.map((textItem, index) => (
            <span
              key={textItem.id || index}
              style={{
                position: "absolute",
                left: `${textItem.x}%`,
                top: `${textItem.y}%`,
                transform: "translate(-50%, -50%)",
                // fontSize: `${textItem.fontSize}px`,
                fontSize: modal
                  ? `clamp(11px, ${Number(textItem.fontSize) / 6}vw, ${textItem.fontSize}px)`
                  : `clamp(11px, ${Number(textItem.fontSize) / 12}vw, ${textItem.fontSize}px)`,
                color: textItem.color,
                lineHeight: 1.3,
                whiteSpace: "pre-wrap", // ✅ this preserves line breaks
                wordBreak: "break-word",
                width: "100%",
                ...getPromoTextStyle(textItem),
              }}
            >
              {textEditing ? (
                <span
                  onPointerDown={(event) =>
                    handlePointerDown(event, index, textItem)
                  }
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerEnd}
                  onPointerCancel={handlePointerEnd}
                  className={cn(
                    "pointer-events-auto inline-block max-w-full cursor-move select-none rounded px-1",
                    textEditing.selectedIndex === index &&
                      "outline-dashed outline-1 outline-offset-2 outline-white/80",
                    !textItem.content && "opacity-60",
                  )}
                  style={{ touchAction: "none" }}
                >
                  {textItem.content || "New Text Element"}
                </span>
              ) : (
                textItem.content
              )}
            </span>
          ))}
        </div>
      )}

      {/* Custom Children (Badges etc) */}
      {children}
    </div>
  );
};
