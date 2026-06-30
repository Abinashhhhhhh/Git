import mongoose, { Document, Model, Schema } from 'mongoose';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface IOrderItem {
  productId?: mongoose.Types.ObjectId;
  quantity: number;
  unitPrice: number;
}

export interface IOrder extends Document {
  userId?: mongoose.Types.ObjectId;
  status: OrderStatus;
  total: number;
  currency: string;
  items: IOrderItem[];
  shippingAddress?: string;
  shippingName?: string;
  shippingPhone?: string;
  shippingEmail?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>(
  {
    productId: { type: Schema.Types.ObjectId, ref: 'Product' },
    quantity: { type: Number, required: true, default: 1 },
    unitPrice: { type: Number, required: true, default: 0 },
  },
  {
    _id: false,
  }
);

const OrderSchema = new Schema<IOrder>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    status: {
      type: String,
      enum: [
        'pending',
        'confirmed',
        'processing',
        'packed',
        'shipped',
        'out_for_delivery',
        'delivered',
        'cancelled',
      ],
      default: 'pending',
      index: true,
    },
    total: { type: Number, required: true, default: 0 },
    currency: { type: String, required: true, default: 'USD' },
    items: { type: [OrderItemSchema], default: [] },
    shippingAddress: { type: String, default: '' },
    shippingName: { type: String, default: '' },
    shippingPhone: { type: String, default: '' },
    shippingEmail: { type: String, default: '' },
    notes: { type: String, default: '' },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Order: Model<IOrder> =
  mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
