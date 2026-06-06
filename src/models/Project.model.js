import mongoose from "mongoose";

const attachmentSchema = new mongoose.Schema(
  {
    publicId: {
      type: String,
      required: true,
      trim: true,
    },

    url: {
      type: String,
      required: true,
      trim: true,
    },

    fileName: {
      type: String,
      default: "",
      trim: true,
    },

    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    _id: false,
  },
);

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 150,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
      validate: {
        validator: function (value) {
          return value >= this.startDate;
        },
        message: "End date must be greater than or equal to start date.",
      },
    },

    status: {
      type: String,
      enum: ["Pending", "In-Progress", "Completed"],
      default: "Pending",
    },

    assignedUsers: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "user",
        },

        status: {
          type: String,
          enum: ["Pending", "In-Progress", "Completed"],
          default: "Pending",
        },

        progress: Number,

        adminRemark: String,

        userRemark: String,

        history: [
          {
            status: String,
            remark: String,
            updatedBy: {
              type: mongoose.Schema.Types.ObjectId,
              ref: "user",
            },
            updatedAt: {
              type: Date,
              default: Date.now,
            },
          },
        ],
      },
    ],

    attachments: {
      type: [attachmentSchema],
      validate: {
        validator: function (files) {
          return files.length <= 3;
        },
        message: "Maximum 3 attachments are allowed.",
      },
      default: [],
    },

    progress: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
projectSchema.index({ title: "text", description: "text" });
projectSchema.index({ status: 1 });
projectSchema.index({ endDate: 1 });
projectSchema.index({ assignedUsers: 1 });

const Project = mongoose.model("Project", projectSchema);

export default Project;
