import { Holiday } from "../models/Holiday.model.js";
import mongoose from "mongoose";


export const HandleCreateHoliday = async (req, res) => {
    try {
        const { holidayName, date, stateId, status, countryId } = req.body;

        if (!holidayName || !date || !stateId || !status || !countryId) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const existingDate = await Holiday.findOne({ date: date })

        if (existingDate) {
            return res.status(400).json({
                success: false,
                message: "Date already available",
            });
        }


        const trimmedHoliday = holidayName.trim();
        const active = status === "inactive" ? false : true;

        const result = await Holiday.findOneAndUpdate(
            {
                holidayName: RegExp(`${trimmedHoliday}$`, "i"),
                stateId,
                countryId
            },
            {
                $set: {
                    holidayName: trimmedHoliday,
                    date,
                    stateId,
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
            message: "Holiday created successfully",
            data: result,
            type: "CreateHoliday",
        });

    } catch (error) {
        console.error("Create Holiday Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const HandleGetHoliday = async (req, res) => {
    try {
        let {
            page = 1,
            limit = 10,
            search = "",
            countryId,
            stateId,
            sortBy = "createdAt",
            sortOrder = "desc",
        } = req.query;

        page = Number(page);
        limit = Number(limit);

        const pipeline = [
            { $match: { isDeleted: false } },

            //  STATE LOOKUP
            {
                $lookup: {
                    from: "statemaster",
                    localField: "stateId",
                    foreignField: "_id",
                    as: "state",
                },
            },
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
                        { holidayName: { $regex: search, $options: "i" } },
                        // { "state.stateName": { $regex: search, $options: "i" } },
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

        if (stateId && mongoose.Types.ObjectId.isValid(stateId)) {
            pipeline.push({
                $match: {
                    stateId: new mongoose.Types.ObjectId(stateId),
                },
            });
        }

        const countPipeline = [...pipeline, { $count: "totalRecords" }];
        const countResult = await Holiday.aggregate(countPipeline);
        const totalRecords = countResult[0]?.totalRecords || 0;
        const totalPages = Math.ceil(totalRecords / limit);

        let safePage = page;
        if (safePage > totalPages) safePage = totalPages || 1;
        if (safePage < 1) safePage = 1;

        const skip = (safePage - 1) * limit;

        pipeline.push(
            {
                $addFields: {
                    stateId: { $arrayElemAt: ["$state", 0] },
                    countryId: { $arrayElemAt: ["$country", 0] }
                }
            },
            {
                $project: {
                    state: 0,
                    country: 0,
                },

            })


        if (sortBy === "stateName") {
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


        const cities = await Holiday.aggregate(pipeline);

        return res.status(200).json({
            success: true,
            data: cities,
            pagination: {
                totalRecords,
                totalPages,
                currentPage: safePage,
                limit,
            },
            type: "GetHolidays",
        });

    } catch (error) {
        console.error("Get Holiday Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const HandleGetCurrentYearHolidays = async (req, res) => {
    try {
        const { countryId, stateId } = req.query;
        const currentYear = new Date().getFullYear();

        const startDate = new Date(currentYear, 0, 1);      // Jan 1
        const endDate = new Date(currentYear + 1, 0, 1);    // Jan 1 next year

        // Build filter object
        const filter = {
            date: {
                $gte: startDate,
                $lt: endDate
            },
            isDeleted: false,
            active: true
        };

        // Add country filter if provided
        if (countryId && mongoose.Types.ObjectId.isValid(countryId)) {
            filter.countryId = new mongoose.Types.ObjectId(countryId);
        }

        // Add state filter if provided
        if (stateId && mongoose.Types.ObjectId.isValid(stateId)) {
            filter.stateId = new mongoose.Types.ObjectId(stateId);
        }

        const holidays = await Holiday.find(filter)
            .populate('countryId', 'countryName')
            .populate('stateId', 'stateName')
            .sort({ date: 1 });

        return res.status(200).json({
            success: true,
            data: holidays,
            type: "GetCurrentYearHolidays",
        });

    } catch (error) {
        console.error("Get Current Year Holidays Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const HandleUpdateHoliday = async (req, res) => {
    try {
        const { ID } = req.params;
        const { holidayName, date, stateId, status, countryId } = req.body;

        if (!holidayName || !date || !stateId || !status || !countryId) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const holiday = await Holiday.findOne({
            _id: ID,
            isDeleted: false
        });

        if (!holiday) {
            return res.status(404).json({
                success: false,
                message: "Holiday not found",
            });
        }

        if (holidayName) holiday.holidayName = holidayName.trim();
        if (date) holiday.date = date;
        if (stateId) holiday.stateId = stateId;
        if (countryId) holiday.stateId = countryId;
        if (status) holiday.active = status === "inactive" ? false : true;

        holiday.updatedAt = new Date().toISOString();
        await holiday.save();

        return res.status(200).json({
            success: true,
            message: "Holiday updated successfully",
            data: holiday,
            type: "UpdateHoliday",
        });

    } catch (error) {
        console.error("Update Holiday Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const HandleDeleteHoliday = async (req, res) => {
    try {
        const { ID } = req.params;

        const holiday = await Holiday.findOne({
            _id: ID,
            isDeleted: false
        });

        if (!holiday) {
            return res.status(404).json({
                success: false,
                message: "Holiday not found",
            });
        }

        holiday.isDeleted = true;
        holiday.updatedAt = new Date().toISOString();
        await holiday.save();

        return res.status(200).json({
            success: true,
            message: "Holiday deleted successfully",
            type: "DeleteHoliday",
        });

    } catch (error) {
        console.error("Delete Holiday Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

