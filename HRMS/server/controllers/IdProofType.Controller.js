import { idProofType } from "../models/IdProofType.model.js";

export const HandleCreateIdProofType = async (req, res) => {
  try {
    const { IdProofType, status } = req.body;

    if (!IdProofType || !status) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const trimmedTitle = IdProofType.toString().trim();
    const active = status === "inactive" ? false : true;

    const result = await idProofType.findOneAndUpdate(
      {
        IdProofType: RegExp(`${trimmedTitle}$`, "i"),
      },
      {
        $set: {
          IdProofType: trimmedTitle,
          active,
          isDeleted: false,
          updatedAt: new Date().toISOString(),
        },
        $setOnInsert: {
          createdAt: new Date().toISOString(),
        },
      },
      {
        upsert: true,
        new: true,
      }
    );

    return res.status(201).json({
      success: true,
      message: "ID Proof Type created successfully",
      data: result,
      type: "CreateIdProofType",
    });

  } catch (error) {
    console.error("Create ID Proof Type Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


export const HandleGetIdProofType = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = "",
      sortBy = "createdAt",
      sortOrder = "desc",
    } = req.query;

    let filter = { isDeleted: false };

    if (search) {
      filter.$or = [
        { IdProofType: { $regex: search, $options: "i" } },
      ];
    }

    const totalRecords = await idProofType.countDocuments(filter);
    const totalPages = Math.ceil(totalRecords / limit);

    let safePage = Number(page);
    if (safePage > totalPages) safePage = totalPages || 1;
    if (safePage < 1) safePage = 1;

    const skip = (safePage - 1) * limit;

    const sort = {
      [sortBy]: sortOrder === "asc" ? 1 : -1,
    };

    const data = await idProofType.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(Number(limit));

    return res.status(200).json({
      success: true,
      data,
      pagination: {
        totalRecords,
        totalPages,
        currentPage: safePage,
        limit: Number(limit),
      },
      type: "GetIdProofTypes",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const HandleDeleteIdProofType = async (req, res) => {
  try {
    const { ID } = req.params;

    const proof = await idProofType.findOne({
      _id: ID,
      isDeleted: false,
    });

    if (!proof) {
      return res.status(404).json({
        success: false,
        message: "ID Proof Type not found",
      });
    }

    proof.isDeleted = true;
    proof.updatedAt = new Date().toISOString();
    await proof.save();

    return res.status(200).json({
      success: true,
      message: "ID Proof Type deleted successfully",
      type: "DeleteIdProofType",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

  export const HandleUpdateIdProofType = async (req, res) => {
  try {
    const { ID } = req.params;
    const { IdProofType, status } = req.body;

    if (!IdProofType || !status) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const proof = await idProofType.findOne({
      _id: ID,
      isDeleted: false,
    });

    if (!proof) {
      return res.status(404).json({
        success: false,
        message: "ID Proof Type not found",
      });
    }

    proof.IdProofType = IdProofType;
    proof.active = status === "inactive" ? false : true;
    proof.updatedAt = new Date().toISOString();

    await proof.save();

    return res.status(200).json({
      success: true,
      message: "ID Proof Type updated successfully",
      data: proof,
      type: "UpdateIdProofType",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
