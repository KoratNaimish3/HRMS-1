import { JobTypeMaster } from "../models/JobTypeMaster.model.js";

export const HandleCreateJobType = async (req, res) => {
    try {
        const { jobTypeTitle, status } = req.body;

        if (!jobTypeTitle || !status) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const trimmedTitle = jobTypeTitle.toString().trim();
        const active = status === "inactive" ? false : true;

        const result = await JobTypeMaster.findOneAndUpdate(
            {
                jobTypeTitle: RegExp(`${trimmedTitle}$`, "i"),
            },
            {
                $set: {
                    jobTypeTitle: trimmedTitle,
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
            message: "Job Type created successfully",
            data: result,
            type: "CreateJobType",
        });

    } catch (error) {
        console.error("Create Job Type Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const HandleGetJobType = async (req, res) => {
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
                { jobTypeTitle: { $regex: search, $options: "i" } },
            ];
        }

        const totalRecords = await JobTypeMaster.countDocuments(filter);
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

        const jobType = await JobTypeMaster.find(filter)
            .sort(sort)
            .skip(Number(skip))
            .limit(Number(limit));

        // 9️⃣ Send response
        return res.status(200).json({
            success: true,
            data: jobType,
            pagination: {
                totalRecords,
                totalPages,
                currentPage: safePage,
                limit: Number(limit),
            },
            type: "GetJobTypes",
        });


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const HandleDeleteJobType = async (req, res) => {
    try {
        const { ID } = req.params;

        const jobType = await JobTypeMaster.findOne({
            _id: ID,
            isDeleted: false,
        });

        if (!jobType) {
            return res.status(404).json({
                success: false,
                message: "Job Type not found",
            });
        }

        jobType.isDeleted = true;
        jobType.updatedAt = new Date().toISOString();

        await jobType.save();

        return res.status(200).json({
            success: true,
            message: "Job Type deleted successfully",
            type: "DeleteJobType",
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const HandleUpdateJobType = async (req, res) => {
    try {
        const { ID } = req.params;
        const { jobTypeTitle, status } = req.body;

        if (!jobTypeTitle || !status) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const jobType = await JobTypeMaster.findOne({
            _id: ID,
            isDeleted: false,
        });

        if (!jobType) {
            return res.status(404).json({
                success: false,
                message: "Job Type not found",
            });
        }

        if (jobTypeTitle) {
            jobType.jobTypeTitle = jobTypeTitle;
        }

        if (status) {
            jobType.active = status === "inactive" ? false : true;
        }

        jobType.updatedAt = new Date().toISOString();
        await jobType.save();

        return res.status(200).json({
            success: true,
            message: "Job Type updated successfully",
            data: jobType,
            type: "UpdateJobType",
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

