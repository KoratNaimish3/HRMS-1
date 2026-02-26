import mongoose from "mongoose"
import Location from "../models/Location.master.js"

export const HandleCreateLocation = async (req, res) => {

    try {
        const { stateId, countryId, status, cityId, pincodeId } = req.body

        console.log(req.body)

        if (!stateId || !countryId || !status || !cityId || !pincodeId) {
            return res.status(400).json({ success: false, message: "All filed are required..." })
        }

        const active = status === "active" ? true : false

        const result = await Location.findOneAndUpdate({
            stateId,
            countryId,
            cityId,
            pincodeId
        },

            {
                $set: {
                    stateId,
                    countryId,
                    cityId,
                    pincodeId,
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

        )


        return res.status(201).json({
            success: true,
            message: "location created successfully",
            data: result,
            type: "CreateLocation",
        });


    } catch (error) {
        console.error("Create location Error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}


export const HandleGetLocation = async (req, res) => {
    try {

        let {
            page = 1,
            limit = 10,
            sortBy = "createdAt",
            sortOrder = "asc",
            search = "",
            countryId,
            stateId,
            cityId,
            pincodeId

        } = req.query

        page = Number(page);
        limit = Number(limit);


        const pipeline = [
            { $match: { isDeleted: false } },


            {
                $lookup: {
                    from: "pincodemaster",
                    localField: "pincodeId",
                    foreignField: "_id",
                    as: "pincode"
                }
            },

            {
                $lookup: {
                    from: "countrymaster",
                    localField: "countryId",
                    foreignField: "_id",
                    as: "country"
                }
            },

            {
                $lookup: {
                    from: "statemaster",
                    localField: "stateId",
                    foreignField: "_id",
                    as: "state"
                }
            },

            {
                $lookup: {
                    from: "citymaster",
                    localField: "cityId",
                    foreignField: "_id",
                    as: "city"
                }
            },
        ]


        if (countryId && mongoose.Types.ObjectId.isValid(countryId)) {
            pipeline.push(
                {
                    $match: {
                        countryId: new mongoose.Types.ObjectId(countryId)
                    }
                }
            )
        }


        if (stateId && mongoose.Types.ObjectId.isValid(stateId)) {
            pipeline.push({
                $match: {
                    stateId: new mongoose.Types.ObjectId(stateId)
                }
            })
        }

        if (cityId && mongoose.Types.ObjectId.isValid(cityId)) {
            pipeline.push(
                {
                    $match: {
                        cityId: new mongoose.Types.ObjectId(cityId)
                    }
                }
            )
        }


        if (pincodeId && mongoose.Types.ObjectId.isValid(pincodeId)) {
            pipeline.push({
                $match: {
                    pincodeId: new mongoose.Types.ObjectId(pincodeId)
                }
            })
        }


        pipeline.push(
            {
                $addFields: {
                    countryId: { $arrayElemAt: ["$country", 0] },
                    stateId: { $arrayElemAt: ["$state", 0] },
                    cityId: { $arrayElemAt: ["$city", 0] },
                    pincodeId: { $arrayElemAt: ["$pincode", 0] },
                }
            },

            {
                $project: {
                    country: 0,
                    state: 0,
                    city: 0,
                    pincode: 0
                }
            }
        )


        if (search?.trim()) {
            pipeline.push({
                $match: {
                    $or: [

                        { "stateId.stateName": { $regex: search, $options: "i" }, },

                        { "countryId.countryName": { $regex: search, $options: "i" } },

                        { "cityId.city": { $regex: search, $options: "i" } },

                        { "pincodeId.pincode": { $regex: search, $options: "i" } }

                    ]
                }
            })
        }

        const countPipeline = [...pipeline, { $count: "totalRecords" }]

        const countResult = await Location.aggregate(countPipeline)
        const totalRecords = countResult[0]?.totalRecords || 0
        const totalPages = Math.ceil(totalRecords / limit)


        let safepage = page
        if (safepage > totalPages) safepage = totalPages || 1;
        if (safepage < 1) safepage = 1

        const skip = (safepage - 1) * limit;

        if (sortBy === "stateName") {
            pipeline.push({
                $sort: {
                    "stateId.stateName": sortOrder === "asc" ? 1 : -1
                }
            })

        } else if (sortBy === "countryName") {
            pipeline.push({
                $sort: {
                    "countryId.countryName": sortOrder === "asc" ? 1 : - 1
                }
            })

        }
        else if (sortBy === "city") {
            pipeline.push({
                $sort: {
                    "cityId.city": sortOrder === "asc" ? 1 : - 1
                }
            })

        }
        else if (sortBy === "pincode") {
            pipeline.push({
                $sort: {
                    "pincodeId.pincode": sortOrder === "asc" ? 1 : - 1
                }
            })

        }
        else {
            pipeline.push({
                $sort: {
                    [sortBy]: sortOrder === "asc" ? 1 : -1
                }
            })
        }

        pipeline.push({ $skip: skip }, { $limit: limit })

        const locations = await Location.aggregate(pipeline);


        return res.status(200).json({
            success: true,
            data: locations,
            pagination: {
                totalRecords,
                totalPages,
                currentPage: safepage,
                limit,
            },
            type: "GetLocations",
        });




    } catch (error) {
        console.error("get location Error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}

export const HandleDeleteLocation = async (req, res) => {

    try {
        const { ID } = req.params

        const existLocation = await Location.findOne({
            _id: ID,
            isDeleted: false,
        })

        if (!existLocation) {
            return res.status(400).json({
                success: false,
                message: "Location not found ",
            });
        }

        existLocation.isDeleted = true;
        existLocation.updatedAt = new Date().toISOString();
        await existLocation.save()

        return res.status(200).json({
            success: true,
            message: "location deleted successfully",
            type: "DeleteLocation",
        });

    }

    catch (error) {
        console.log("error in delete a location", error.message)
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }

}

export const HandleUpdateLocation = async (req, res) => {
    try {

        const { ID } = req.params
        const { stateId, countryId, status, cityId, pincodeId } = req.body

        if (!stateId || !countryId || !status || !cityId || !pincodeId) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const location = await Location.findOne({
            _id: ID,
            isDeleted: false
        })

        if (!location) {
            return res.status(400).json({
                success: false,
                message: "Location not found ",
            });
        }

        if (stateId) {
            location.stateId = stateId;
        }

        if (cityId) {
            location.cityId = cityId;
        }

        if (pincodeId) {
            location.pincodeId = pincodeId;
        }

        if (countryId) {
            location.countryId = countryId;
        }

        if (status) {
            const active = status === "active" ? true : false
            location.active = active;
        }

        location.updatedAt = new Date().toISOString()
        location.save()

        return res.status(200).json({
            success: true,
            message: "location updated successfully",
            data: location,
            type: "UpdateLocation",
        });


    } catch (error) {
        console.log("error in update a location", error.message)
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}