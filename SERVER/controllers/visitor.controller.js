import Stats from "../models/stats_model.js";

export const recordVisitor = async (req, res) => {
  try {
    const userId = req.user?.id; // assumes authenticateToken is used
    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const now = new Date();
    const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    let stats = await Stats.findOne();
    if (!stats) {
      stats = new Stats();
    }

    // ✅ Only count new visitor
    if (!stats.visitedUsers.includes(userId)) {
      stats.totalVisitors += 1;
      stats.visitedUsers.push(userId);

      // ✅ Monthly visitor logic
      const monthEntry = stats.monthlyVisitors.find(entry => entry.month === monthKey);
      if (monthEntry) {
        monthEntry.count += 1;
      } else {
        stats.monthlyVisitors.push({ month: monthKey, count: 1 });
      }

      await stats.save();
      return res.status(200).json({ message: 'New visitor counted', totalVisitors: stats.totalVisitors });
    }

    return res.status(200).json({ message: 'User already counted', totalVisitors: stats.totalVisitors });
  } catch (err) {
    console.error('Error recording visitor:', err);
    res.status(500).json({ message: 'Error updating visitor count' });
  }
};


export const getMonthlyVisitors = async (req, res) => {
  try {
    const stats = await Stats.findOne();
    if (!stats) {
      return res.status(404).json({ message: 'Stats not initialized' });
    }

    res.status(200).json({ monthlyVisitors: stats.monthlyVisitors });
  } catch (err) {
    console.error('Error fetching monthly visitors:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
