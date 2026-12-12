const mongoose = require('mongoose');

const OfferSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    quantity: { type: String, default: '' },
    quantity_value: { type: Number, default: 0 },
    quantity_unit: { type: String, default: 'units' },
    min_order: { type: Number, default: 0 },
    min_order_unit: { type: String, default: 'units' },
    price_min: { type: Number, default: null },
    price_max: { type: Number, default: null },
    price_unit: { type: String, default: 'INR/unit' },
    price_range_label: { type: String, default: '' },
    regions: [{ type: String }],
    certifications: [{ type: String }],
    category_tags: [{ type: String }],
    is_spare_capacity: { type: Boolean, default: true }
  },
  { _id: false }
);

const NeedSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    quantity: { type: String, default: '' },
    quantity_value: { type: Number, default: 0 },
    quantity_unit: { type: String, default: 'units' },
    budget_min: { type: Number, default: null },
    budget_max: { type: Number, default: null },
    budget_unit: { type: String, default: 'INR/unit' },
    budget_range: { type: String, default: '' },
    required_certifications: [{ type: String }],
    delivery_region: { type: String, default: '' },
    delivery_regions: [{ type: String }],
    category_tags: [{ type: String }]
  },
  { _id: false }
);

const CompanySchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    state_code: { type: String, required: true },
    industry: { type: String, required: true },
    description: { type: String, default: '' },
    certifications: [{ type: String }],
    employees: { type: Number, default: 10 },
    years_active: { type: Number, default: 1 },
    verified: { type: Boolean, default: true },
    profile_completeness: { type: Number, default: 90 },
    website: { type: String, default: '' },
    contact_email: { type: String, default: '' },
    offers: [OfferSchema],
    needs: [NeedSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.models.Company || mongoose.model('Company', CompanySchema);
