import { Schema, model, models, type Document, type Model } from "mongoose";

export type AlertDirection = "upper" | "lower";

export interface PriceAlertItem extends Document {
  userId: string;
  email: string;
  symbol: string;
  company: string;
  name: string;
  direction: AlertDirection;
  threshold: number;
  active: boolean;
  triggeredAt?: Date | null;
  createdAt: Date;
}

const PriceAlertSchema = new Schema<PriceAlertItem>(
  {
    userId: { type: String, required: true, index: true },
    email: { type: String, required: true },
    symbol: { type: String, required: true, uppercase: true, trim: true },
    company: { type: String, required: true, trim: true },
    name: { type: String, default: "Price alert", trim: true },
    direction: { type: String, enum: ["upper", "lower"], required: true },
    threshold: { type: Number, required: true, min: 0.01 },
    active: { type: Boolean, default: true },
    triggeredAt: { type: Date, default: null },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

PriceAlertSchema.index({ userId: 1, active: 1 });
PriceAlertSchema.index({ active: 1, symbol: 1 });

export const PriceAlert: Model<PriceAlertItem> =
  (models?.PriceAlert as Model<PriceAlertItem>) ||
  model<PriceAlertItem>("PriceAlert", PriceAlertSchema);
