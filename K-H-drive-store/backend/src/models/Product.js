
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    description: {
      type: String,
      default: ''
    },
    category: {
      type: String,
      enum: ['Motorcycle', 'Car', 'Tools & Equipment', 'Travel & Safety'],
      required: true
    },
    subcategory: {
      type: String,
      default: ''
    },
    vehicleType: {
      type: String,
      enum: ['Motorcycle', 'Car', 'Universal'],
      default: 'Universal'
    },
    compatibleBrands: {
      type: [String],
      default: []
    },
    compatibleModels: {
      type: [String],
      default: []
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    priceIsEstimate: {
      type: Boolean,
      default: false
    },
    discountPrice: {
      type: Number,
      min: 0
    },
    stock: {
      type: Number,
      default: 0,
      min: 0
    },
    images: {
      type: [String],
      default: []
    },
    imageIsIllustrative: {
      type: Boolean,
      default: false
    },
    specifications: {
      type: Map,
      of: String,
      default: {}
    },
    warranty: {
      type: String,
      default: 'No warranty'
    },
    isActive: {
      type: Boolean,
      default: true
    },
    featured: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

const Product =
  mongoose.models.Product ||
  mongoose.model('Product', productSchema);

export default Product;
