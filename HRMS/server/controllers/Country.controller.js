import { Country } from "../models/CountryMaster.model.js"

export const HandleCreateCountry = async (req, res) => {
    try {
        const { countryName, countryCode, status } = req.body

        if (!countryName || !countryCode || !status) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            })
        }

        const trimmedCountryName = countryName.trim()

        let formattedCountryCode = countryCode.toString().trim()
        if (!formattedCountryCode.startsWith("+")) {
            formattedCountryCode = `+${formattedCountryCode}`
        }

        const active = status === "inactive" ? false : true

        const result = await Country.findOneAndUpdate(
            {
                countryName: RegExp(`${trimmedCountryName}$`, "i"),
            },
            {
                $set: {
                    countryName: trimmedCountryName,
                    isDeleted: false,
                    countryCode: formattedCountryCode,
                    status: active,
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

        return res.status(200).json({
            success: true,
            message: "Country saved successfully",
            data: result,
            type: "CreateCountry"
        })

    } catch (error) {
        console.error("Country Upsert Error:", error)
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}

export const HandleGetCountries = async (req, res) => {
    try {
        const countries = await Country.find({ isDeleted: false })

        return res.status(200).json({
            success: true,
            data: countries,
            type: "GetCountries",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}

export const HandleGetCountryByLimit = async (req, res) => {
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
                { countryName: { $regex: search, $options: "i" } },
                { countryCode: { $regex: search, $options: "i" } },
            ];
        }

        const totalRecords = await Country.countDocuments(filter);
        const totalPages = Math.ceil(totalRecords / limit);


        let safePage = Number(page);
        if (safePage > totalPages) safePage = totalPages;
        if (safePage < 1) safePage = 1;


        const skip = (safePage - 1) * limit;

        const sort = {
            [sortBy]: sortOrder === "asc" ? 1 : -1,
        };

        const country = await Country.find(filter)
            .sort(sort)
            .skip(Number(skip))
            .limit(Number(limit));

        return res.status(200).json({
            success: true,
            countryByLimit: country,
            pagination: {
                totalRecords,
                totalPages,
                currentPage: safePage,
                limit: Number(limit),
            },
            type: "GetCountryByLimit",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}

export const HandleDeleteCountry = async (req, res) => {
    try {
        const { ID } = req.params

        const country = await Country.findOne({
            _id: ID,
            isDeleted: false,
        })

        if (!country) {
            return res.status(404).json({
                success: false,
                message: "Country not found",
            })
        }

        country.isDeleted = true
        country.updatedAt = new Date().toISOString()

        await country.save()

        return res.status(200).json({
            success: true,
            message: "Country deleted successfully",
            type: "DeleteCountry",
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}

export const HandleUpdateCountry = async (req, res) => {
    try {
        const { ID } = req.params
        const { countryName, countryCode, status } = req.body

        if (!countryName || !countryCode || !status) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            })
        }

        const country = await Country.findOne({
            _id: ID,
            isDeleted: false,
        })

        if (!country) {
            return res.status(404).json({
                success: false,
                message: "Country not found",
            })
        }

        if (countryName) country.countryName = countryName.trim()

        if (countryCode) {

            let formattedCountryCode = countryCode.toString().trim()
            if (!formattedCountryCode.startsWith("+")) {
                formattedCountryCode = `+${formattedCountryCode}`
            }
            country.countryCode = formattedCountryCode
        }

        const active = status === "inactive" ? false : true
        country.active = active

        country.updatedAt = new Date().toISOString()

        await country.save()

        return res.status(200).json({
            success: true,
            message: "Country updated successfully",
            data: country,
            type: "UpdateCountry",
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}

