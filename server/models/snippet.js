import mongoose from 'mongoose';

const snippetSchema = new mongoose.Schema({
  title: { type: String },
  html: { type: String },
  css: { type: String },
  js: { type: String },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now },
likes: { type: Number, default: 0 },
views: { type: Number, default: 0 },

});

export default mongoose.model('Snippet', snippetSchema);
