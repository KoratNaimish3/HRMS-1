import { StateMaster } from "../models/StateMaster.model.js";
import mongoose from "mongoose";


export const HandleCreateState = async (req, res) => {
  try {
    const { stateName, stateCode, countryId, status } = req.body;

    if (!stateName || !countryId || !status) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const trimmedStateName = stateName.trim();
    const trimmedStateCode = stateCode?.trim();

    const active = status === "inactive" ? false : true;

    const result = await StateMaster.findOneAndUpdate(
      {
        stateName: RegExp(`${trimmedStateName}$`, "i"),
        countryId: countryId
      },
      {
        $set: {
          stateName: trimmedStateName,
          stateCode: trimmedStateCode,
          countryId,
          active,
          isDeleted: false,
          updatedAt: new Date().toISOString()
        },
        $setOnInsert: {
          createdAt: new Date().toISOString()
        }
      },
      {
        upsert: true,
        new: true
      }
    );

    return res.status(201).json({
      success: true,
      message: "State created successfully",
      data: result,
      type: "CreateState",
    });

  } catch (error) {
    console.error("Create State Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


// export const HandleGetState = async (req, res) => {
//     try {
//         // 1️⃣ Read query params from frontend
//         const {
//             page = 1,
//             limit = 10,
//             search = "",
//             countryId,
//             sortBy = "createdAt",
//             sortOrder = "desc",
//         } = req.query;

//         // 2️⃣ Create base filter
//         let filter = { isDeleted: false };

//         // 3️⃣ Search logic (State name + Country name)
//         if (search) {
//             filter.$or = [
//                 { stateName: { $regex: search, $options: "i" } },
//             ];
//         }

//         // 4️⃣ Country filter
//         if (countryId) {
//             filter.countryId = countryId;
//         }

//         const totalRecords = await StateMaster.countDocuments(filter);
//         const totalPages = Math.ceil(totalRecords / limit);

//         let safePage = Number(page);
//         if (safePage > totalPages) safePage = totalPages;
//         if (safePage < 1) safePage = 1;


//         // 6️⃣ Pagination logic
//         const skip = (safePage - 1) * limit;

//         // 5️⃣ Sorting logic
//         const sort = {
//             [sortBy]: sortOrder === "asc" ? 1 : -1,
//         };

//         // 7️⃣ Fetch data from MongoDB
//         const states = await StateMaster.find(filter)
//             .populate("countryId")
//             .sort(sort)
//             .skip(Number(skip))
//             .limit(Number(limit));

//         // 9️⃣ Send response
//         return res.status(200).json({
//             success: true,
//             data: states,
//             pagination: {
//                 totalRecords,
//                 totalPages: Math.ceil(totalRecords / limit),
//                 currentPage: safePage,
//                 limit: Number(limit),
//             },
//             type: "GetStates",
//         });

//     } catch (error) {
//         console.error(error);
//         return res.status(500).json({
//             success: false,
//             message: "Internal server error",
//         });
//     }
// };

export const HandleGetStateByCountry = async (req, res) => {
  try {

    const {
      countryId
    } = req.query

    const state = await StateMaster.find({ countryId: countryId }).populate("countryId")

    if (!state) {
      return res.status(400).json({
        success: false,
        message: "state not found"

      });
    }

    return res.status(201).json({
      success: true,
      stateByCountry: state,
      type: "GetStatesByCountry",
    });

  } catch (error) {
    console.log(error.message)
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}


export const HandleGetState = async (req, res) => {
  try {

    let {
      page = 1,
      limit = 10,
      search = "",
      countryId,
      sortBy = "createdAt",
      sortOrder = "desc",
    } = req.query;

    page = Number(page);
    limit = Number(limit);


    const pipeline = [
      { $match: { isDeleted: false } },

      {
        $lookup: {
          from: "countrymaster",
          localField: "countryId",
          foreignField: "_id",
          as: "country",
        },
      },


    ];


    if (search?.trim()) {
      pipeline.push({
        $match: {
          $or: [
            { stateName: { $regex: search, $options: "i" } },
            // { "country.countryName": { $regex: search, $options: "i" } },
          ],
        },
      });
    }

    if (countryId && mongoose.Types.ObjectId.isValid(countryId)) {
      pipeline.push({
        $match: {
          countryId: new mongoose.Types.ObjectId(countryId),
        },
      });
    }

    const countPipeline = [...pipeline, { $count: "totalRecords" }];
    const countResult = await StateMaster.aggregate(countPipeline);
    const totalRecords = countResult[0]?.totalRecords || 0;
    const totalPages = Math.ceil(totalRecords / limit);

    let safePage = page;
    if (safePage > totalPages) safePage = totalPages || 1;
    if (safePage < 1) safePage = 1;

    const skip = (safePage - 1) * limit;

    pipeline.push(
      {
        $addFields: {
          countryId: { $arrayElemAt: ["$country", 0] }
        }
      },

      {
        $project: { country: 0 }
      }
    )


    if (sortBy === "countryName") {
      pipeline.push({
        $sort: {
          "countryId.countryName": sortOrder === "asc" ? 1 : -1,
        },
      });
    } else {
      pipeline.push({
        $sort: {
          [sortBy]: sortOrder === "asc" ? 1 : -1,
        },
      });
    }


    // PAGINATION
    pipeline.push({ $skip: skip }, { $limit: limit });


    const states = await StateMaster.aggregate(pipeline);

    return res.status(200).json({
      success: true,
      data: states,
      pagination: {
        totalRecords,
        totalPages,
        currentPage: safePage,
        limit,
      },
      type: "GetStates",
    });

  } catch (error) {
    console.error("State fetch error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const HandleDeleteState = async (req, res) => {
  try {
    const { ID } = req.params;

    const state = await StateMaster.findOne({
      _id: ID,
      isDeleted: false,
    });

    if (!state) {
      return res.status(404).json({
        success: false,
        message: "State not found",
      });
    }

    state.isDeleted = true;
    state.updatedAt = new Date().toISOString();
    await state.save();

    return res.status(200).json({
      success: true,
      message: "State deleted successfully",
      type: "DeleteState",
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


export const HandleUpdateState = async (req, res) => {
  try {
    const { ID } = req.params;
    const { stateName, stateCode, countryId, status } = req.body;

    if (!stateName || !countryId || !status) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const state = await StateMaster.findOne({
      _id: ID,
      isDeleted: false,
    });

    if (!state) {
      return res.status(404).json({
        success: false,
        message: "State not found",
      });
    }

    if (stateName) state.stateName = stateName.trim();

    if (stateCode) {
      state.stateCode = stateCode
    }

    if (countryId) state.countryId = countryId;
    if (status) state.active = status === "inactive" ? false : true;

    state.updatedAt = new Date().toISOString();
    await state.save();

    return res.status(200).json({
      success: true,
      message: "State updated successfully",
      data: state,
      type: "UpdateState",
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
