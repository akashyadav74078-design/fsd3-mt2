import mongoose from 'mongoose';
import Item from '../models/Item.js';

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// POST /api/items
export const createItem = async (req, res) => {
  try {
    const {
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
    } = req.body;

    // Initial status of every new report must be Open
    const newItem = await Item.create({
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate: reportDate || Date.now(),
      studentName,
      rollNumber,
      contactEmail,
      status: 'Open',
    });

    return res.status(201).json(newItem);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ message: messages.join('. '), errors: messages });
    }
    return res.status(500).json({ message: 'Failed to create item report', error: error.message });
  }
};

// GET /api/items
export const getItems = async (req, res) => {
  try {
    const { search, reportType, category, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      filter.itemName = { $regex: escapeRegex(search.trim()), $options: 'i' };
    }
    if (reportType && reportType !== 'All') {
      filter.reportType = reportType;
    }
    if (category && category !== 'All') {
      filter.category = category;
    }
    if (status && status !== 'All') {
      filter.status = status;
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(items);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch item reports', error: error.message });
  }
};

// GET /api/items/:id
export const getItemById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const item = await Item.findById(id);
    if (!item) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json(item);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch item report', error: error.message });
  }
};

// PUT /api/items/:id
export const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const allowedFields = [
      'itemName',
      'description',
      'reportType',
      'category',
      'location',
      'reportDate',
      'studentName',
      'rollNumber',
      'contactEmail',
      'status',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid fields provided for update' });
    }

    const updatedItem = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json(updatedItem);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ message: messages.join('. '), errors: messages });
    }
    return res.status(500).json({ message: 'Failed to update item report', error: error.message });
  }
};

// DELETE /api/items/:id
export const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const deletedItem = await Item.findByIdAndDelete(id);
    if (!deletedItem) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json({ message: 'Item report deleted successfully', id: deletedItem._id });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete item report', error: error.message });
  }
};
