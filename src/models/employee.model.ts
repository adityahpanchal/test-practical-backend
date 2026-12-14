import { Schema, model, type InferSchemaType } from "mongoose";

const employeeSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, trim: true, unique: true, index: true },
    designation: { type: String, required: true },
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

export type EmployeeDoc = InferSchemaType<typeof employeeSchema>;
export const Employee = model("Employee", employeeSchema);
