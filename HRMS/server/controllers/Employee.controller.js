import { Department } from "../models/Department.model.js"
import { Employee } from "../models/Employee.model.js"
import EMPExperience from "../models/EmployeeExperience.model.js"
import { Organization } from "../models/Organization.model.js"
import { isEmailValid, isOnlyDigits } from "../utils/validation.js"

export const HandleAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find({ organizationID: req.ORGID }).populate("department", "name", "").populate("EmpExperience").select("-password -verificationtoken -verificationtokenexpires -resetpasswordtoken -resetpasswordexpires")

        return res.status(200).json({ success: true, data: employees, type: "AllEmployees" })
    } catch (error) {
        return res.status(500).json({ success: false, error: error, message: "internal server error" })
    }
}

export const HandleAllEmployeesIDS = async (req, res) => {
    try {
        const employees = await Employee.find({ organizationID: req.ORGID }).populate("department", "name").select("firstname lastname department")
        return res.status(200).json({ success: true, data: employees, type: "AllEmployeesIDS" })
    } catch (error) {
        return res.status(500).json({ success: false, error: error, message: "internal server error" })
    }
}

export const HandleEmployeeByHR = async (req, res) => {
    try {
        const { employeeId } = req.params
        const employee = await Employee
            .findOne({ _id: employeeId, organizationID: req.ORGID })
            .select("-password -verificationtoken -verificationtokenexpires -resetpasswordtoken -resetpasswordexpires")

        if (!employee) {
            return res.status(404).json({ success: false, message: "employee not found" })
        }

        return res.status(200).json({ success: true, data: employee, type: "GetEmployee" })
    }
    catch (error) {
        return res.status(404).json({ success: false, error: error, message: "employee not found" })
    }
}

export const HandleEmployeeByEmployee = async (req, res) => {
    try {
        const employee = await Employee.findOne({ _id: req.EMid, organizationID: req.ORGID }).select("_id firstname lastname email contactnumber department attendance notice salary leaverequest generaterequest")

        if (!employee) {
            return res.status(404).json({ success: false, message: "employee not found" })
        }

        return res.json({ success: true, message: "Employee Data Fetched Successfully", data: employee })

    } catch (error) {
        return res.json({ success: false, message: "Internal Server Error", error: error })
    }
}

export const HandleEmployeeUpdate = async (req, res) => {
    try {
        const { ID } = req.params;

        const employee = await Employee.findById(ID);
        if (!employee) {
            return res.status(404).json({ success: false, message: "employee not found" });
        }

        const {
            firstname,
            lastname,
            email,
            password,
            contactnumber,
            dateofbirth,
            gender,
            bloodgroup,

            designation,
            manager,
            role,
            employmenttype,
            defaultshift,
            isCurrent,

            currentaddress,
            currentCountryId,
            currentStateId,
            currenCityId,
            currentPincode,

            permanentaddress,
            permanentCountryId,
            permanentStateId,
            permanentCityId,
            permanentPincode,

            sameascurrent,

            emergencycontactname,
            emergencycontactnumber,
            emergencycontactrelation,
        } = req.body;


        if (!firstname || !lastname) {
            return res.status(400).json({ success: false, message: "First name and last name are required" });
        }

        if (!email || !isEmailValid(email)) {
            return res.status(400).json({ success: false, message: "Valid email is required" });
        }

        if (!password || password.length < 6) {
            return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
        }

        if (!isOnlyDigits(contactnumber, 10)) {
            return res.status(400).json({ success: false, message: "Contact number must be exactly 10 digits" });
        }

        if (!gender || !bloodgroup) {
            return res.status(400).json({ success: false, message: "Gender and blood group are required" });
        }

        if (!emergencycontactname || !emergencycontactrelation) {
            return res.status(400).json({ success: false, message: "Emergency details are incomplete" });
        }

        if (emergencycontactnumber && !isOnlyDigits(emergencycontactnumber, 10)) {
            return res.status(400).json({ success: false, message: "Emergency contact must be 10 digits" });
        }


        const bodyProofs = req.body.idProofs || {};
        const bodyProofArray = Object.values(bodyProofs);

        // ids coming from frontend (used to delete removed ones)
        const incomingIds = bodyProofArray
            .filter(p => p._id)
            .map(p => p._id.toString());

        // keep only existing proofs that are still present
        let updatedIdProofs = employee.idProofs.filter(p =>
            incomingIds.includes(p._id.toString())
        );

        bodyProofArray.forEach(p => {
            if (p._id) {
                const existing = updatedIdProofs.find(x => x._id.toString() === p._id);
                if (existing) {
                    existing.idprooftype = p.idprooftype;
                }
            } else {
                updatedIdProofs.push({
                    idprooftype: p.idprooftype,
                    idproofimage: null
                });
            }
        });


        if (req.files?.length) {
            const newProofs = updatedIdProofs.filter(p => !p._id);

            req.files.forEach(file => {
                const match = file.fieldname.match(/idProofs\[(\d+)\]\[idproofimage\]/);
                if (!match) return;

                const index = Number(match[1]);
                const bodyProof = bodyProofs[index];
                if (!bodyProof) return;

                if (bodyProof._id) {
                    const existing = updatedIdProofs.find(
                        p => p._id.toString() === bodyProof._id
                    );
                    if (existing) {
                        existing.idproofimage = file.filename;
                    }
                } else {
                    const nextNew = newProofs.find(p => !p.idproofimage);
                    if (nextNew) {
                        nextNew.idproofimage = file.filename;
                    }
                }
            });
        }


        updatedIdProofs.forEach(p => {
            if (!p.idprooftype) {
                throw new Error("Each ID proof must have type");
            }

            if (!p._id && !p.idproofimage) {
                throw new Error("Each new ID proof must have image");
            }
        });


        const isCurrentBool = isCurrent === "true" || isCurrent === true;

        employee.firstname = firstname;
        employee.lastname = lastname;
        employee.email = email;
        employee.contactnumber = contactnumber;
        employee.dateofbirth = dateofbirth;
        employee.gender = gender;
        employee.bloodgroup = bloodgroup;

        employee.manager = manager;
        employee.employmenttype = employmenttype;
        employee.defaultshift = defaultshift;
        employee.role = role;

        employee.current = {
            currentaddress,
            currentCountryId,
            currentStateId,
            currenCityId,
            currentPincode
        };

        employee.permanent = {
            permanentaddress,
            permanentCountryId,
            permanentStateId,
            permanentCityId,
            permanentPincode
        };

        employee.sameascurrent = sameascurrent;
        employee.idProofs = updatedIdProofs;

        employee.emergencycontactname = emergencycontactname;
        employee.emergencycontactnumber = emergencycontactnumber;
        employee.emergencycontactrelation = emergencycontactrelation;

        await employee.save();

        await EMPExperience.findOneAndUpdate(
            { employeeId: employee._id, isCurrent: true },
            {
                designation,
                endDate: isCurrentBool ? null : new Date(),
                isCurrent: isCurrentBool
            },
            { upsert: true }
        );

        return res.status(200).json({
            success: true,
            message: "Employee updated successfully",
            type: "EmployeeUpdate"
        });

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};

export const HandleEmployeeDelete = async (req, res) => {
    try {
        const { employeeId } = req.params
        const employee = await Employee.findOne({ _id: employeeId })

        if (!employee) {
            return res.status(404).json({ success: false, message: "employee not found" })
        }

        const department = await Department.findById(employee.department)

        if (department) {
            department.employees.splice(department.employees.indexOf(employeeId), 1)
            await department.save()
        }

        const organization = await Organization.findById(employee.organizationID)

        if (!organization) {
            return res.status(404).json({ success: false, message: "organization not found" })
        }

        organization.employees.splice(organization.employees.indexOf(employeeId), 1)

        await organization.save()
        await employee.deleteOne()

        return res.status(200).json({ success: true, message: "Employee deleted successfully", type: "EmployeeDelete" })
    } catch (error) {
        return res.status(500).json({ success: false, error: error, message: "internal server error" })
    }
}
