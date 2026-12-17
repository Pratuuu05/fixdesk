import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true, maxlength: 100 },
    description: { type: String, required: [true, "Description is required"], trim: true },
    category: {
      type: String,
      enum: ["Electrical", "Plumbing", "Internet", "Cleaning", "Other"],
      default: "Other",
    },
    priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
    status: { type: String, enum: ["Open", "In Progress", "Resolved"], default: "Open" },
  },
  { timestamps: true }
);

export default mongoose.model("Ticket", ticketSchema);