import { Pincode } from "../models/PincodeMaster.model.js";
import mongoose from "mongoose";

export const HandleCreatePincode = async (req, res) => {
    try {
        const { pincode, cityId, stateId, status, countryId } = req.body;

        if (!pincode || !cityId || !status || !stateId || !countryId) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const trimmedPincode = pincode.toString().trim();
        const active = status === "inactive" ? false : true;

        const result = await Pincode.findOneAndUpdate(
            {
                pincode: RegExp(`${trimmedPincode}$`, "i"),
                cityId,
                stateId,
                countryId,
            },
            {
                $set: {
                    pincode: trimmedPincode,
                    cityId,
                    stateId,
                    countryId,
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
            message: "Pincode created successfully",
            data: result,
            type: "CreatePincode",
        });

    } catch (error) {
        console.error("Create Pincode Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const HandleGetPincodebycity = async (req, res) => {
    try {

        const {
            cityId
        } = req.query

        console.log(cityId)

        const pincode = await Pincode.find({ cityId: cityId }).populate("cityId")

        if (!pincode) {
            return res.status(400).json({
                success: false,
                message: "pincode not found"

            });
        }

        return res.status(201).json({
            success: true,
            PincodeByCity: pincode,
            type: "GetPincodeByCity",
        });

    } catch (error) {
        console.log(error.message)
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}


export const HandleGetPincode = async (req, res) => {
    try {
        let {
            page = 1,
            limit = 10,
            search = "",
            cityId,
            countryId,
            stateId,
            sortBy = "createdAt",
            sortOrder = "desc",
        } = req.query;


        page = Number(page);
        limit = Number(limit);

        const pipeline = [
            { $match: { isDeleted: false } },


            //city Lookup 

            {
                $lookup: {
                    from: "citymaster",
                    localField: "cityId",
                    foreignField: "_id",
                    as: "city",
                },
            },

            //  STATE LOOKUP
            {
                $lookup: {
                    from: "statemaster",
                    localField: "stateId",
                    foreignField: "_id",
                    as: "state",
                },
            },

            // //  COUNTRY LOOKUP
            {
                $lookup: {
                    from: "countrymaster",
                    localField: "countryId",
                    foreignField: "_id",
                    as: "country",
                },
            }


        ];

        if (search?.trim()) {
            pipeline.push({
                $match: {
                    $or: [
                        {
                            $expr: {
                                $regexMatch: {
                                    input: { $toString: "$pincode" },
                                    regex: search,
                                    options: "i"
                                }
                            }
                        },
                        // { "cityId.city": { $regex: search, $options: "i" } },
                        // { "stateId.stateName": { $regex: search, $options: "i" } },
                        // { "countryId.countryName": { $regex: search, $options: "i" } },
                    ],
                },
            });
        }

        if (cityId && mongoose.Types.ObjectId.isValid(cityId)) {
            pipeline.push({
                $match: {
                    cityId: new mongoose.Types.ObjectId(cityId),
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

        if (stateId && mongoose.Types.ObjectId.isValid(stateId)) {
            pipeline.push({
                $match: {
                    stateId: new mongoose.Types.ObjectId(stateId),
                },
            });
        }


        const countPipeline = [...pipeline, { $count: "totalRecords" }];
        const countResult = await Pincode.aggregate(countPipeline);
        const totalRecords = countResult[0]?.totalRecords || 0;
        const totalPages = Math.ceil(totalRecords / limit);

        let safePage = page;
        if (safePage > totalPages) safePage = totalPages || 1;
        if (safePage < 1) safePage = 1;

        const skip = (safePage - 1) * limit;


        pipeline.push(
            {
                $addFields: {
                    cityId: { $arrayElemAt: ["$city", 0] },
                    stateId: { $arrayElemAt: ["$state", 0] },
                    countryId: { $arrayElemAt: ["$country", 0] }
                }
            },
            {
                $project: {
                    state: 0,
                    country: 0,
                    city:0
                    
                },
            }
        )

        if (sortBy === "city") {
            pipeline.push({
                $sort: {
                    "cityId.city": sortOrder === "asc" ? 1 : -1,
                },
            });
        }
        else if (sortBy === "stateName") {
            pipeline.push({
                $sort: {
                    "stateId.stateName": sortOrder === "asc" ? 1 : -1,
                },
            });
        }

        else if (sortBy === "countryName") (
            pipeline.push({
                $sort: {
                    "countryId.countryName": sortOrder === "asc" ? 1 : -1,
                },
            }))

        else {

            pipeline.push({
                $sort: {
                    [sortBy]: sortOrder === "asc" ? 1 : -1,
                },
            });
        }

        pipeline.push({ $skip: skip }, { $limit: limit });


        const pincode = await Pincode.aggregate(pipeline);

        return res.status(200).json({
            success: true,
            data: pincode,
            pagination: {
                totalRecords,
                totalPages,
                currentPage: safePage,
                limit,
            },
            type: "GetPincodes",
        });

    } catch (error) {
        console.error("Get Pincode Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const HandleDeletePincode = async (req, res) => {
    try {
        const { ID } = req.params;

        const pincode = await Pincode.findOne({
            _id: ID,
            isDeleted: false,
        });

        if (!pincode) {
            return res.status(404).json({
                success: false,
                message: "Pincode not found",
            });
        }

        pincode.isDeleted = true;
        pincode.updatedAt = new Date().toISOString();
        await pincode.save();

        return res.status(200).json({
            success: true,
            message: "Pincode deleted successfully",
            type: "DeletePincode",
        });

    } catch (error) {
        console.error("Delete Pincode Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const HandleUpdatePincode = async (req, res) => {
    try {
        const { ID } = req.params;
        const { pincode, status, cityId, stateId,
            countryId, } = req.body;

        if (!pincode || !cityId || !status || !stateId || !cityId) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const existing = await Pincode.findOne({
            _id: ID,
            isDeleted: false,
        });

        if (!existing) {
            return res.status(404).json({
                success: false,
                message: "Pincode not found",
            });
        }

        if (pincode) existing.pincode = pincode.trim();
        if (cityId) existing.cityId = cityId;
        if (stateId) cityData.stateId = stateId;
        if (countryId) cityData.countryId = countryId;
        if (status) existing.active = status === "inactive" ? false : true;

        existing.updatedAt = new Date().toISOString();
        await existing.save();

        return res.status(200).json({
            success: true,
            message: "Pincode updated successfully",
            data: existing,
            type: "UpdatePincode",
        });

    } catch (error) {
        console.error("Update Pincode Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};
