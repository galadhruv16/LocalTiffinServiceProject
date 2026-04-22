const Complaint = require('../models/Complaint');

// POST /api/complaints
const createComplaint = async (req, res, next) => {
  try {
    const { againstEntityType, againstEntityId, message } = req.body;

    const complaint = await Complaint.create({
      raisedBy: req.user._id,
      againstEntityType,
      againstEntityId,
      message
    });

    res.status(201).json({ message: 'Complaint submitted', complaint });
  } catch (error) {
    next(error);
  }
};

// GET /api/complaints — admin only
const getComplaints = async (req, res, next) => {
  try {
    const complaints = await Complaint.find()
      .populate('raisedBy', 'name email')
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    next(error);
  }
};

// PATCH /api/complaints/:id/resolve
const resolveComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status: 'resolved' },
      { new: true }
    );

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    res.json({ message: 'Complaint resolved', complaint });
  } catch (error) {
    next(error);
  }
};

module.exports = { createComplaint, getComplaints, resolveComplaint };
