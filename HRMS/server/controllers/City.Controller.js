import { City } from "../models/CityMaster.model.js";
import mongoose from "mongoose";



export const HandleCreateCity = async (req, res) => {
    try {
        const { city, stateId, status, countryId } = req.body;

        if (!city || !stateId || !status || !countryId) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const trimmedCity = city.toString().trim();
        const active = status === "inactive" ? false : true;

        const result = await City.findOneAndUpdate(
            {
                city: RegExp(`${trimmedCity}$`, "i"),
                stateId,
                countryId
            },
            {
                $set: {
                    city: trimmedCity,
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
            message: "City created successfully",
            data: result,
            type: "CreateCity",
        });

    } catch (error) {
        console.error("Create City Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const HandleGetCityByState = async (req, res) => {
    try {

        const {
            stateId
        } = req.query

        const city = await City.find({ stateId: stateId }).populate("stateId")

        if (!city) {
            return res.status(400).json({
                success: false,
                message: "city not found"

            });
        }

        return res.status(201).json({
            success: true,
            cityBystate: city,
            type: "GetCityBystate",
        });

    } catch (error) {
        console.log(error.message)
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

export const HandleGetCity = async (req, res) => {
    try {
        let {

            page = 1,
            limit = 10,
            sortBy = "createdAt",
            sortOrder = "asc",
            search = "",
            countryId,
            stateId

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
                        { city: { $regex: search, $options: "i" } },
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

        /* FILTER: STATE */
        if (stateId && mongoose.Types.ObjectId.isValid(stateId)) {
            pipeline.push({
                $match: {
                    stateId: new mongoose.Types.ObjectId(stateId),
                },
            });
        }

        const countPipeline = [...pipeline, { $count: "totalRecords" }];
        const countResult = await City.aggregate(countPipeline);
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
            }
        )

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


        const cities = await City.aggregate(pipeline);

        return res.status(200).json({
            success: true,
            data: cities,
            pagination: {
                totalRecords,
                totalPages,
                currentPage: safePage,
                limit,
            },
            type: "GetCities",
        });


    } catch (error) {
        console.error("Get City Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const HandleUpdateCity = async (req, res) => {
    try {
        const { ID } = req.params;
        const { city, stateId, status, countryId } = req.body;


        if (!city || !stateId || !status || !countryId) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const cityData = await City.findOne({
            _id: ID,
            isDeleted: false
        });

        if (!cityData) {
            return res.status(404).json({
                success: false,
                message: "City not found",
            });
        }

        if (city) cityData.city = city.trim();
        if (stateId) cityData.stateId = stateId;
        if (countryId) cityData.countryId = countryId;
        if (status) cityData.active = status === "inactive" ? false : true;

        cityData.updatedAt = new Date().toISOString();
        await cityData.save();

        return res.status(200).json({
            success: true,
            message: "City updated successfully",
            data: cityData,
            type: "UpdateCity",
        });

    } catch (error) {
        console.error("Update City Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const HandleDeleteCity = async (req, res) => {
    try {
        const { ID } = req.params;

        const city = await City.findOne({
            _id: ID,
            isDeleted: false
        });

        if (!city) {
            return res.status(404).json({
                success: false,
                message: "City not found",
            });
        }

        city.isDeleted = true;
        city.updatedAt = new Date().toISOString();
        await city.save();

        return res.status(200).json({
            success: true,
            message: "City deleted successfully",
            type: "DeleteCity",
        });

    } catch (error) {
        console.error("Delete City Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};
