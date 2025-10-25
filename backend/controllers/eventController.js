const Event = require("../models/Events");

const createEvent = async (req, res) => {
  try {
    const { title, description, date } = req.body;
    if(!title || !description || !date){
        return res.status(400).json({message: 'Missing fields'});
    }
    const event = await Event.create({
      title,
      description,
      date,
      user: req.user._id,
    });
    res.status(201).json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const getEvents = async (req, res) => {
  try {
    const events = await Event.find({ user: req.user._id }).sort({ date: 1 });
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const getEvent = async (req, res) => {
  try {
    const event = await Event.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    res.json(event); // <-- missing in your original code
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const updateEvent = async (req, res) => {
  try {
    const event = await Event.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json({ message: "Event removed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createEvent, getEvents, getEvent, updateEvent, deleteEvent };
