import { TimezoneMaster } from "../models/TimezoneMaster.model.js";

export const HandleCreateTimezone = async (req, res) => {
    try {
        const { timezoneTitle, status } = req.body;

        if (!timezoneTitle || !status) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const UpperTimezoneTitle = timezoneTitle
            .toString()
            .trim()
            .toUpperCase();

        const active = status === "inactive" ? false : true;

        const result = await TimezoneMaster.findOneAndUpdate(
            {
                timeZoneMasterTitle: RegExp(`${UpperTimezoneTitle}$`, "i"),
            },
            {
                $set: {
                    timeZoneMasterTitle: UpperTimezoneTitle,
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
            message: "Timezone created successfully",
            data: result,
            type: "CreateTimezone",
        });

    } catch (error) {
        console.error("Create Timezone Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const HandleGetTimezone = async (req, res) => {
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
                { timeZoneMasterTitle: { $regex: search, $options: "i" } },
            ];
        }

        const totalRecords = await TimezoneMaster.countDocuments(filter);
        const totalPages = Math.ceil(totalRecords / limit);


        let safePage = Number(page);
        if (safePage > totalPages) safePage = totalPages;
        if (safePage < 1) safePage = 1;


        // 6️⃣ Pagination logic
        const skip = (safePage - 1) * limit;

        // 5️⃣ Sorting logic
        const sort = {
            [sortBy]: sortOrder === "asc" ? 1 : -1,
        };

        const timezone = await TimezoneMaster.find(filter)
            .sort(sort)
            .skip(Number(skip))
            .limit(Number(limit));

        // 9️⃣ Send response
        return res.status(200).json({
            success: true,
            data: timezone,
            pagination: {
                totalRecords,
                totalPages,
                currentPage: safePage,
                limit: Number(limit),
            },
            type: "GetTimezones",
        });


    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const HandleDeleteTimezone = async (req, res) => {
    try {
        const { ID } = req.params;

        const timezone = await TimezoneMaster.findOne({
            _id: ID,
            isDeleted: false,
        });

        if (!timezone) {
            return res.status(404).json({
                success: false,
                message: "Timezone not found",
            });
        }

        timezone.isDeleted = true;
        timezone.updatedAt = new Date().toISOString();

        await timezone.save();

        return res.status(200).json({
            success: true,
            message: "Timezone deleted successfully",
            type: "DeleteTimezone",
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const HandleUpdateTimezone = async (req, res) => {
    try {
        const { ID } = req.params;
        const { timezoneTitle, status } = req.body;

        if (!timezoneTitle || !status) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const timezone = await TimezoneMaster.findOne({
            _id: ID,
            isDeleted: false,
        });

        if (!timezone) {
            return res.status(404).json({
                success: false,
                message: "Timezone not found",
            });
        }

        if (timezoneTitle) {
            const UpperTimezoneTitle = timezoneTitle.toString().trim().toUpperCase();
            timezone.timeZoneMasterTitle = UpperTimezoneTitle
        }

        if (status) {
            timezone.active = status === "inactive" ? false : true;
        }

        timezone.updatedAt = new Date().toISOString();
        await timezone.save();

        return res.status(200).json({
            success: true,
            message: "Timezone updated successfully",
            data: timezone,
            type: "UpdateTimezone",
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};
