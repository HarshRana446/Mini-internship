import { Internship } from "../models/internship.model.js";

export const createInternship = async (req, res) => {
  try {
    const { company, title, description } = req.body;
    const internship = await Internship.create({ company, title, description });
    res.json(internship);
  } catch (err) {
    res.status(500).json({ error: "Failed to create internship" });
  }
};

export const getInternships = async (req, res) => {
  const internships = await Internship.find().sort({ createdAt: -1 });
  res.json(internships);
};

export const applyInternship = async (req, res) => {
  const { internshipId } = req.params;
  const { userId, name, email } = req.body;

  const internship = await Internship.findById(internshipId);
  if (!internship) return res.status(404).json({ error: "Internship not found" });

  internship.applicants.push({ userId, name, email });
  await internship.save();
  res.json({ message: "Applied successfully" });
};
