import UserType from "../models/UserType.model.js";

export const HandleCreateUserType = async (req, res) => {
    try {
        const { name, status ,slug } = req.body;

        if (!name || !status  || !slug) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const trimName = name.toString().trim();
        const UpparSlug = slug
            .toString()
            .trim()
            .toUpperCase();
        const active = status === "inactive" ? false : true;
        

        const result = await UserType.findOneAndUpdate(
                {
                    name: RegExp(`${trimName}$`, "i"),
                    slug: RegExp(`${UpparSlug}$`, "i"),
                    
                },
            {
                $set: {
                    name: trimName,
                    slug:UpparSlug,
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
            message: "User type created successfully",
            data: result,
            type: "CreateUserType",
        });

    } catch (error) {
        console.error("Create UserType Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const HandleGetUserType = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            search = "",
            sortBy = "createdAt",
            sortOrder = "desc",
        } = req.query

        let filter = { isDeleted: false };

        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: "i" } },
            ];
        }

        const totalRecords = await UserType.countDocuments(filter);
        const totalPages = Math.ceil(totalRecords / limit);


        let safePage = Number(page);
        if (safePage > totalPages) safePage = totalPages;
        if (safePage < 1) safePage = 1;


        const skip = (safePage - 1) * limit;

        const sort = {
            [sortBy]: sortOrder === "asc" ? 1 : -1,
        };

        const states = await UserType.find(filter)
            .sort(sort)
            .skip(Number(skip))
            .limit(Number(limit));

        return res.status(200).json({
            success: true,
            data: states,
            pagination: {
                totalRecords,
                totalPages,
                currentPage: safePage,
                limit: Number(limit),
            },
            type: "GetUserTypes",
        });
    

    } catch (error) {
        console.error("Get UserType Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const HandleDeleteUserType = async (req, res) => {
    try {
        const { ID } = req.params;

        const userType = await UserType.findOne({
            _id: ID,
            isDeleted: false,
        });

        if (!userType) {
            return res.status(404).json({
                success: false,
                message: "User type not found",
            });
        }

        userType.isDeleted = true;
        userType.updatedAt = new Date().toISOString();
        await userType.save();

        return res.status(200).json({
            success: true,
            message: "User type deleted successfully",
            type: "DeleteUserType",
        });

    } catch (error) {
        console.error("Delete UserType Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const HandleUpdateUserType = async (req, res) => {
    try {
        const { ID } = req.params;
        const { name, status } = req.body;

        if (!name || !status) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const userType = await UserType.findOne({
            _id: ID,
            isDeleted: false,
        });

        if (!userType) {
            return res.status(404).json({
                success: false,
                message: "User type not found",
            });
        }

        if (name) {
            userType.name = name.toString().trim()
        }

        if (status) {
            userType.active = status === "inactive" ? false : true;
        }

        userType.updatedAt = new Date().toISOString();
        await userType.save();

        return res.status(200).json({
            success: true,
            message: "User type updated successfully",
            data: userType,
            type: "UpdateUserType",
        });

    } catch (error) {
        console.error("Update UserType Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};
