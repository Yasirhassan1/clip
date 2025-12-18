import { Schema, model } from "mongoose";

interface Text {
    text: string;
}

const TextSchema = new Schema<Text>(
  {
    text: { type: String, required: true },
  },
  { timestamps: true }
);


export default model<Text>("Text", TextSchema);