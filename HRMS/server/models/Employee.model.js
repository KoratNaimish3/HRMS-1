import mongoose from 'mongoose'
import { Schema } from "mongoose";
import { type } from 'os';

const EmployeeSchema = new Schema({

    // ===== EXISTING FIELDS (UNCHANGED) =====
    firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: function (value) {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            },
            message: 'Invalid email address format',
        }
    },
    password: {
        type: String,
        required: true,
    },
    contactnumber: {
        type: String,
        required: true,
    },
    lastlogin: {
        type: Date,
        default: Date.now
    },
    isverified: {
        type: Boolean,
        default: false
    },
    verificationtoken: String,
    verificationtokenexpires: Date,
    resetpasswordtoken: String,
    resetpasswordexpires: Date,

    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Department"
    },
    attendance: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Attendance"
    },
    notice: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Notice"
    }],
    salary: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Salary"
    }],
    leaverequest: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Leave"
    }],
    generaterequest: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "GenerateRequest"
    }],
    organizationID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization"
    },

    // ===== NEW FIELDS ADDED FOR ADD EMPLOYEE FORM =====

    // Personal extra
    dateofbirth: {
        type: Date
    },
    gender: {
        type: String,
        enum: ["male", "female", "other"]
    },
    bloodgroup: {
        type: String
    },


    manager: {
        type: mongoose.Schema.Types.ObjectId, ref: 'Employee'
    },
    role: {
        type: String
    },
    employmenttype: {
        type: String,
        enum: ["full-time", "part-time", "contract", "intern"]
    },
    defaultshift: {
        type: String,
        enum: ["morning", "evening", "night", "flexible"]
    },


    current: {
        currentaddress: { type: String },
        currentCountryId: { type: mongoose.Schema.Types.ObjectId, ref: 'countrymaster' },
        currentStateId: { type: mongoose.Schema.Types.ObjectId, ref: 'statemaster' },
        currenCityId: { type: mongoose.Schema.Types.ObjectId, ref: 'citymaster' },
        currentPincode: { type: mongoose.Schema.Types.ObjectId, ref: 'pincodemaster' },
    },

    permanent: {
        permanentaddress: { type: String },
        permanentCountryId: { type: mongoose.Schema.Types.ObjectId, ref: 'countrymaster' },
        permanentStateId: { type: mongoose.Schema.Types.ObjectId, ref: 'statemaster' },
        permanentCityId: { type: mongoose.Schema.Types.ObjectId, ref: 'citymaster' },
        permanentPincode: { type: mongoose.Schema.Types.ObjectId, ref: 'pincodemaster' },
    },

    sameascurrent: {
        type: Boolean,
        default: false
    },

    // Documents
    idProofs: [
        {
            idprooftype: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'idProofTypeMaster',
                required: true
            },
            idproofimage: {
                type: String,
                required: function () {
                    // Required only when creating new document
                    return this.isNew;
                }
            }
        }
    ],

    EmpExperience: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'employeeexperience',
    }],

    permission: {
        type: [String],
        default: []
    },

    emergencycontactname: String,
    emergencycontactnumber: String,
    emergencycontactrelation: String,

},
    { timestamps: true }
);

export const Employee = mongoose.model('Employee', EmployeeSchema);
