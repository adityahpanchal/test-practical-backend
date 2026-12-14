import { Schema, model, type InferSchemaType } from "mongoose";

enum taskStatus {
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
}

const taskSchema = new Schema(
  {
    employeeId: { type: Schema.Types.ObjectId, required: true, index: true, ref: "Employee" },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    status: { type: String, enum: taskStatus, default: taskStatus.PENDING },
    completedAt: { type: Date, default: null, index: true },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_doc, ret: Record<string, unknown>) => {
        delete ret._id;
        return ret;
      },
    },
  },
);

export type TaskDoc = InferSchemaType<typeof taskSchema>;
export const Task = model("Task", taskSchema);
