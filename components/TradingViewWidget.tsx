"use client";

import { memo } from "react";
import useTradingViewWidget from "@/hooks/useTradingViewWidget";
import { cn } from "@/lib/utils";

interface TradingViewWidgetProps {
  title?: string;
  subtitle?: string;
  scriptUrl: string;
  config: Record<string, unknown>;
  height?: number;
  className?: string;
  innerClassName?: string;
  badge?: string;
}

const TradingViewWidget = ({
  title,
  subtitle,
  scriptUrl,
  config,
  height = 600,
  className,
  innerClassName,
  badge,
}: TradingViewWidgetProps) => {
  const widgetConfig =
    "height" in config ? { ...config, height } : config;
  const containerRef = useTradingViewWidget(scriptUrl, widgetConfig, height);

  return (
    <section className={cn("card flex flex-col overflow-hidden", className)}>
      {(title || subtitle) && (
        <div className="card-head">
          <div>
            {title && <h3 className="card-title">{title}</h3>}
            {subtitle && <p className="card-subtitle">{subtitle}</p>}
          </div>
          {badge ? (
            <span className="stat-chip">{badge}</span>
          ) : (
            <span className="stat-chip">
              <span className="live-dot" />
              Live
            </span>
          )}
        </div>
      )}
      <div className="flex-1 p-2 md:p-3">
        <div
          className={cn(
            "tradingview-widget-container tv-frame",
            innerClassName
          )}
          ref={containerRef}
        />
      </div>
    </section>
  );
};

export default memo(TradingViewWidget);
