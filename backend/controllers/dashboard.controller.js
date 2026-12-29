import Item from '../models/Item.js';

// GET /api/dashboard
export const getDashboardStats = async (req, res) => {
  try {
    const [
      totalReports,
      lostItems,
      foundItems,
      openReports,
      claimedItems,
      returnedItems,
    ] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: 'Lost' }),
      Item.countDocuments({ reportType: 'Found' }),
      Item.countDocuments({ status: 'Open' }),
      Item.countDocuments({ status: 'Claimed' }),
      Item.countDocuments({ status: 'Returned' }),
    ]);

    return res.status(200).json({
      totalReports,
      lostItems,
      foundItems,
      openReports,
      claimedItems,
      returnedItems,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch dashboard statistics',
      error: error.message,
    });
  }
};
