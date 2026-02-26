import mongoose from "mongoose";

const ChildActionSchema = new mongoose.Schema(
    {
        action: { type: String, required: true },
        actionSlug: { type: String, required: true },
    },
    { _id: false }
);

const PermissionComponentSchema = new mongoose.Schema(
    {
        groupName: { type: String, required: true },
        groupSlug: { type: String, required: true },

        permissionComponentName: { type: String, required: true },
        permissionComponentSlug: { type: String, required: true },

        childActions: [ChildActionSchema],

        isMainAction: { type: Boolean, default: false },
        active: { type: Boolean, default: true },
        isDeleted: { type: Boolean, default: false },
    },
    { timestamps: true }
);

export default mongoose.model(
    "permissionComponent",
    PermissionComponentSchema,
    "permissionComponent",

);
 