import { Schema, model } from "mongoose";

const internshipSchema = new Schema(
  {
    company: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    applicants: [
      {
        userId: String,
        name: String,
        email: String,
      },
    ],
  },
  { timestamps: true }
);

export const Internship = model("Internship", internshipSchema);
