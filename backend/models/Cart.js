const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    size: {
      type: String,
      required: true,
      enum: ['S', 'M', 'L', 'XL'],
    },
    qty: {
      type: Number,
      required: true,
      default: 1,
    },
  }],
}, {
  timestamps: true,
});

module.exports = mongoose.model('Cart', cartSchema);
