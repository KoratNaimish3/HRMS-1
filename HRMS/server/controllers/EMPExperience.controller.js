import { Employee } from "../models/Employee.model.js";
import EMPExperience from "../models/EmployeeExperience.model.js";

export const handleAddExperience = async (req, res) => {
    try {

        const experiences = Array.isArray(req.body)
            ? req.body
            : [req.body];

        const savedExperiences = [];

        for (const exp of experiences) {

            const {
                employeeId,
                designation,
                startDate,
                endDate,
                isCurrent
            } = exp;

            if (!employeeId || !designation || !startDate) {
                return res.status(400).json({
                    success: false,
                    message: "employeeId, designation, startDate are required",
                    received: exp
                });
            }

            const newExp = await EMPExperience.create({
                employeeId,
                designation,
                startDate,
                endDate: isCurrent ? null : endDate,
                isCurrent
            });

            const employee = await Employee.findById(employeeId)


            if (employee) {
                employee.EmpExperience.push(newExp._id);
                await employee.save();
            }

            savedExperiences.push(newExp);

        }


        return res.status(201).json({
            success: true,
            message: "Experience added successfully",
            type: "addexperience"
        });

    } catch (error) {
        console.error("ADD EXPERIENCE ERROR ❌", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const handleGetExperienceByEmployee = async (req, res) => {
    try {
        const { employeeId } = req.params;

        if (!employeeId) {
            return res.status(400).json({
                success: false,
                message: "employeeId is required"
            });
        }

        const experiences = await EMPExperience.find({ employeeId })
            .sort({ startDate: -1 });

        return res.status(200).json({
            success: true,
            message: "Experience fetched successfully",
            data: experiences,
            type: "getexperience"
        });

    } catch (error) {
        console.error("GET EXPERIENCE ERROR ❌", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const handleUpdateExperience = async (req, res) => {
    try {
        const { designation, startDate, endDate, isCurrent } = req.body;
        const { expID } = req.params
        console.log(expID)


        await EMPExperience.findByIdAndUpdate(
            expID,
            {
                designation,
                startDate,
                endDate: isCurrent ? null : endDate,
                isCurrent
            },
            { new: true }
        );

        return res.json({
            success: true,
            message: "Experience updated",
            type: "UpdateExprience"
        });

    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};


export const handleDeleteExperience = async (req, res) => {
    try {
        const { expID } = req.params

        const experience = await EMPExperience.findById(expID);

        if (!experience) {
            return res.status(404).json({ success: false, message: "Experience not found" });
        }

        await Employee.findByIdAndUpdate(
            experience.employeeId,
            {
                $pull: { EmpExperience: expID }
            }
        );

        await EMPExperience.findByIdAndDelete(expID);


        return res.status(200).json({
            success: true,
            message: "Experience updated",
            type: "deleteExprience"
        });

    } catch (err) {
        console.log(err)
        res.status(500).json({ success: false, message: err.message });
    }
};


