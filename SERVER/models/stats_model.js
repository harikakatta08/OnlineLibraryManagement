// // models/stats_model.js
// import mongoose from 'mongoose';

// const statsSchema = new mongoose.Schema({
//   totalBooks: { type: Number, default: 0 },
//   totalVisitors: { type: Number, default: 0 }
// }, { timestamps: true });

// const Stats = mongoose.model('Stats', statsSchema);
// export default Stats;

// models/stats_model.js
import mongoose from 'mongoose';

const monthlyVisitorSchema = new mongoose.Schema({
  month: String, // e.g., "2025-06"
  count: { type: Number, default: 0 }
});

const statsSchema = new mongoose.Schema({
  totalBooks: { type: Number, default: 0 },
  totalVisitors: { type: Number, default: 0 },
  monthlyVisitors: [monthlyVisitorSchema],
  visitedUsers: [String] // store user IDs who visited
}, { timestamps: true });

const Stats = mongoose.model('Stats', statsSchema);
export default Stats;
