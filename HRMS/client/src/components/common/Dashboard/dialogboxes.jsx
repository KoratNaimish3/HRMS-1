import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose,
    DialogTrigger,
} from "@/components/ui/dialog"
import { gradientStyles } from "../../../utils/themeStyles.js"
import { ErrorPopup } from "../error-popup.jsx"
import { Button } from "@/components/ui/button"
import { useState, useEffect, useRef } from "react"
import { CommonStateHandler } from "../../../utils/commonhandler.js"
import { useDispatch, useSelector } from "react-redux"
import { FormSubmitToast } from "./Toasts.jsx"
import { Loading } from "../loading.jsx"
import { HandleDeleteHREmployees, HandlePatchHREmployees, HandlePostHREmployees } from "../../../redux/Thunks/HREmployeesThunk.js"
import { HandlePostHRDepartments, HandlePatchHRDepartments, HandleDeleteHRDepartments } from "../../../redux/Thunks/HRDepartmentPageThunk.js"
import { useToast } from "../../../hooks/use-toast.js"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
    CommandShortcut,
} from "@/components/ui/command"
import { fetchEmployeesIDs } from "../../../redux/Thunks/EmployeesIDsThunk.js"
import { dateReadable, formatDateForInput } from "../../../utils/Date.js"
import { HandleGetHRCountry, HandlePostHRCountry } from "../../../redux/Thunks/HRCountryPageThunk.js"
import { HandlePostHRTimezone } from "../../../redux/Thunks/HRTimezonePageThunk.js"
import { HandlePostHRJobType } from "../../../redux/Thunks/HRJobTypePageThunk.js"
import { HandleGetHRState, HandleGetHRStateByCountry, HandlePostHRState } from "../../../redux/Thunks/HRStatePageThunk.js"
import { HandleGetHRcity, HandleGetHRCityByState, HandlePostHRcity } from "../../../redux/Thunks/HRCityPageThunk.js"
import { HandleGetHRLeaveType, HandlePostHRLeaveType } from "../../../redux/Thunks/HRLeaveTypePageThunk.js"
import { Plus } from "lucide-react"
import { HandleGetHRpincode, HandleGetHRPincodeBycity, HandlePostHRpincode } from "../../../redux/Thunks/HRPincodePageThunk.js"
import { HandlePostHRHoliday } from "../../../redux/Thunks/HRHolidayPageThunk.js"
import { HandleGetHRUserType, HandlePostHRUserType } from "../../../redux/Thunks/HRUserTypeThunk.js"
import { HandleGetHRLocation, HandlePostHRLocation } from "../../../redux/Thunks/HRLocationPageThunk.js"
import { HandleGetHRIdProofType, HandlePostHRIdProofType } from "../../../redux/Thunks/HRIdProofType.js"
import { HandleDeleteHREmpExp, HandleGetHREmpExp, HandlePatchHREmpExp, HandlePostHREmpExp } from "../../../redux/Thunks/EmployeeExperienceThunk.js"
import { HandleGetHREmpPermission } from "../../../redux/Thunks/EmployeePermisionThunk.js"
import { useParams } from "react-router-dom"
import { HandleGetLeaves } from "../../../redux/Thunks/LeaveThunk.js"
import { HandlePostHRLeaveBalance } from "../../../redux/Thunks/HRLeaveBalanceThunk.js"


export const AddEmployeesDialogBox = ({ themeColor = "blue" }) => {


    const HREmployeesState = useSelector((state) => state.HREmployeesPageReducer)
    const HRUserTypeState = useSelector((state) => state.HRUserTypePageReducer);
    const HRIdProofTypeState = useSelector((state) => state.HRIdProofTypePageReducer);

    const CountryData = useSelector((state) => state.HRCountryPageReducer);
    const StateData = useSelector((state) => state.HRStatePageReducer);
    const CityData = useSelector((state) => state.HRCityPageReducer);
    const PincodeData = useSelector((state) => state.HRPincodePageReducer);

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const [activeSection, setActiveSection] = useState("overview")
    const [errors, setErrors] = useState({});
    const { toast } = useToast()
    const dispatch = useDispatch()


    const [currentStates, setCurrentStates] = useState([]);
    const [permanentStates, setPermanentStates] = useState([]);

    const [currentCities, setCurrentCities] = useState([]);
    const [permanentCities, setPermanentCities] = useState([]);

    const [currentPincodes, setCurrentPincodes] = useState([]);
    const [permanentPincodes, setPermanentPincodes] = useState([]);

    const lastStateRequest = useRef(null);
    const lastCityRequest = useRef(null);
    const lastPincodeRequest = useRef(null);


    useEffect(() => {
        dispatch(HandleGetHRCountry({ apiroute: "GETALL" }));
        dispatch(HandleGetHRUserType({ apiroute: "GETALL" }));
        dispatch(HandleGetHRIdProofType({ apiroute: "GETALL" }));
    }, [dispatch]);


    const [formdata, setformdata] = useState({
        // Personal Information
        firstname: "",
        lastname: "",
        email: "",
        contactnumber: "",
        dateofbirth: "",
        gender: "",
        bloodgroup: "",

        // Employment Details
        designation: "",
        startDate: "",
        endDate: "",
        manager: "",
        employmenttype: "",
        defaultshift: "",
        isCurrent: true,
        role: "",


        current: {
            currentaddress: "",
            currentCountryId: "",
            currentStateId: "",
            currenCityId: "",
            currentPincode: "",
        },

        permanent: {
            permanentaddress: "",
            permanentCountryId: "",
            permanentStateId: "",
            permanentCityId: "",
            permanentPincode: "",
        },
        sameascurrent: false,

        idProofs: [
            { idprooftype: "", idproofimage: null }
        ],
        emergencycontactname: "",
        emergencycontactnumber: "",
        emergencycontactrelation: "",

        // Account Credentials
        textpassword: "",
        password: "",
    })


    const validateEmployeeForm = () => {
        const err = {};

        // BASIC INFO
        if (!formdata.firstname.trim()) err.firstname = "First name is required";
        if (!formdata.lastname.trim()) err.lastname = "Last name is required";

        if (!formdata.email) {
            err.email = "Email is required";
        } else if (!/^\S+@\S+\.\S+$/.test(formdata.email)) {
            err.email = "Invalid email format";
        }

        if (!formdata.contactnumber || formdata.contactnumber.length !== 10) {
            err.contactnumber = "Contact number must be 10 digits";
        }

        if (!formdata.dateofbirth) err.dateofbirth = "date of birth is required";

        if (!formdata.gender) err.gender = "Gender is required";
        if (!formdata.bloodgroup) err.bloodgroup = "Blood group is required";

        // PASSWORD
        if (!formdata.textpassword || formdata.textpassword.length < 6) {
            err.textpassword = "Password must be at least 6 characters";
        }

        if (formdata.textpassword !== formdata.password) {
            err.password = "Passwords do not match";
        }

        // ADDRESS
        if (!formdata.current.currentaddress) err.currentaddress = "Current address required";
        if (!formdata.current.currentCountryId) err.currentCountryId = "Country  required";
        if (!formdata.current.currentStateId) err.currentStateId = "state required";
        if (!formdata.current.currenCityId) err.currenCityId = "city required";

        if (!formdata.current.currentPincode) {
            err.currentPincode = "Pincode  are required";
        }


        if (!formdata.sameascurrent) {
            if (!formdata.permanent.permanentaddress) err.permanentaddress = "Permanent address required";
            if (!formdata.permanent.permanentCityId) err.permanentCityId = "permanent city required";
            if (!formdata.permanent.permanentStateId) err.permanentStateId = "Permanent state required";
            if (!formdata.permanent.permanentCountryId) err.permanentCountryId = "Permanent state required";

            if (!formdata.permanent.permanentPincode) {
                err.permanentPincode = "Pincode  are required";
            }
        }

        // EMPLOYMENT
        if (!formdata.manager.trim()) err.manager = "manager required";
        if (!formdata.defaultshift) err.defaultshift = "defaultshift required";
        if (!formdata.designation) err.designation = "Designation required";
        if (!formdata.startDate) err.startDate = "Joining date required";
        if (!formdata.endDate) err.endDate = "endDate required";
        if (!formdata.employmenttype) err.employmenttype = "Employment type required";


        // EMERGENCY
        if (!formdata.emergencycontactname.trim()) err.emergencycontactname = "emergency contact name required";
        if (!formdata.emergencycontactrelation) err.emergencycontactrelation = "relation required";
        if (!formdata.emergencycontactnumber ||
            formdata.emergencycontactnumber.length !== 10) {
            err.emergencycontactnumber = "Emergency number must be 10 digits";
        }

        return err;

    };


    const handleformchange = (event) => {
        const { name, value, type, checked, files } = event.target

        //current address

        if (name === "currentaddress" || name === "currentPincode") {
            setformdata(prev => ({
                ...prev,
                current: {
                    ...prev.current,
                    [name]: value
                }
            }))
            return;
        }

        if (name === "permanentaddress" || name === "permanentPincode") {
            setformdata(prev => ({
                ...prev,
                permanent: {
                    ...prev.permanent,
                    [name]: value,
                },
            }));
            return;
        }


        if (name === "currentCountryId") {
            setformdata(prev => ({
                ...prev,
                current: {
                    ...prev.current,
                    currentCountryId: value,
                    currentStateId: "",
                    currenCityId: "",
                    currentPincode: ""
                }
            }));
            return;
        }

        if (name === "currentStateId") {
            setformdata(prev => ({
                ...prev,
                current: {
                    ...prev.current,
                    currentStateId: value,
                    currenCityId: "",
                    currentPincode: ""
                }
            }));
            return;
        }

        if (name === "currenCityId") {
            setformdata(prev => ({
                ...prev,
                current: {
                    ...prev.current,
                    currenCityId: value,
                    currentPincode: ""
                }
            }));
            return;
        }



        //permanent address

        if (name === "permanentCountryId") {
            setformdata(prev => ({
                ...prev,
                permanent: {
                    ...prev.permanent,
                    permanentCountryId: value,
                    permanentStateId: "",
                    permanentCityId: "",
                    permanentPincode: ""
                }
            }));
            return;
        }

        if (name === "permanentStateId") {
            setformdata(prev => ({
                ...prev,
                permanent: {
                    ...prev.permanent,
                    permanentStateId: value,
                    permanentCityId: "",
                    permanentPincode: ""
                }
            }));
            return;
        }

        if (name === "permanentCityId") {
            setformdata(prev => ({
                ...prev,
                permanent: {
                    ...prev.permanent,
                    permanentCityId: value,
                    permanentPincode: ""
                }
            }));
            return;
        }


        if (name === "contactnumber" || name === "emergencycontactnumber") {
            const onlyDigits = value.replace(/\D/g, "");
            if (onlyDigits.length > 10) return;

            setformdata(prev => ({
                ...prev,
                [name]: onlyDigits
            }));
            return;
        }

        else if (type === "checkbox") {

            if (name === "isCurrent") {
                setformdata(prev => ({
                    ...prev,
                    isCurrent: checked,

                }));

                if (checked) {
                    setformdata(prev => ({
                        ...prev,
                        endDate: "",

                    }));
                }
            }

            if (name === "sameascurrent") {
                setformdata(prev => ({
                    ...prev,
                    sameascurrent: checked,

                    permanent: checked
                        ? {
                            ...prev.permanent,
                            permanentaddress: prev.current.currentaddress,
                            permanentCountryId: prev.current.currentCountryId,
                            permanentStateId: prev.current.currentStateId,
                            permanentCityId: prev.current.currenCityId,
                            permanentPincode: prev.current.currentPincode,
                        }
                        : {
                            permanentaddress: "",
                            permanentCountryId: "",
                            permanentStateId: "",
                            permanentCityId: "",
                            permanentPincode: "",
                        },
                }));
            }

        } else if (type === "file") {
            setformdata({ ...formdata, [name]: files[0] })
        } else {
            CommonStateHandler(formdata, setformdata, event)
        }
    }


    const handleIdProofChange = (index, e) => {
        const { name, value, files } = e.target

        const updatedProofs = [...formdata.idProofs]

        updatedProofs[index][name] =
            name === "idproofimage" ? files[0] : value

        setformdata(prev => ({
            ...prev,
            idProofs: updatedProofs
        }))
    }

    const addIdProof = () => {
        setformdata(prev => ({
            ...prev,
            idProofs: [
                ...prev.idProofs,
                { idprooftype: "", idproofimage: null }
            ]
        }))
    }

    const removeIdProof = (index) => {
        const updatedProofs = [...formdata.idProofs]
        updatedProofs.splice(index, 1)

        setformdata(prev => ({
            ...prev,
            idProofs: updatedProofs
        }))
    }

    // -------------state-------------

    // Current country 
    useEffect(() => {
        if (formdata.current.currentCountryId) {
            lastStateRequest.current = "current";

            dispatch(
                HandleGetHRStateByCountry({
                    apiroute: "GETBYCOUNTRY",
                    query: { countryId: formdata.current.currentCountryId }
                })
            );
        }
    }, [formdata.current.currentCountryId]);

    // Permanent country 
    useEffect(() => {
        if (formdata.permanent.permanentCountryId) {
            lastStateRequest.current = "permanent";

            dispatch(
                HandleGetHRStateByCountry({
                    apiroute: "GETBYCOUNTRY",
                    query: { countryId: formdata.permanent.permanentCountryId }
                })
            );
        }
    }, [formdata.permanent.permanentCountryId]);


    useEffect(() => {
        if (!StateData?.stateByCountry) return;

        if (lastStateRequest.current === "current") {
            setCurrentStates(StateData.stateByCountry);
        }

        if (lastStateRequest.current === "permanent") {
            setPermanentStates(StateData.stateByCountry);
        }
    }, [StateData.stateByCountry]);



    // --------------city-------------------
    // current 
    useEffect(() => {
        if (formdata.current.currentStateId) {
            lastCityRequest.current = "current";

            dispatch(
                HandleGetHRCityByState({
                    apiroute: "GETCITYBYSTATE",
                    query: { stateId: formdata.current.currentStateId }
                })
            );
        }
    }, [formdata.current.currentStateId]);

    // permanent
    useEffect(() => {
        if (formdata.permanent.permanentStateId) {
            lastCityRequest.current = "permanent";

            dispatch(
                HandleGetHRCityByState({
                    apiroute: "GETCITYBYSTATE",
                    query: { stateId: formdata.permanent.permanentStateId }
                })
            );
        }
    }, [formdata.permanent.permanentStateId]);


    useEffect(() => {
        if (!CityData.cityBystate) return;

        if (lastCityRequest.current === "current") {
            setCurrentCities(CityData.cityBystate);
        }

        if (lastCityRequest.current === "permanent") {
            setPermanentCities(CityData.cityBystate);
        }

    }, [CityData.cityBystate])


    // ---------------pincode----------------

    // current
    useEffect(() => {
        if (formdata.current.currenCityId) {
            lastPincodeRequest.current = "current";
            dispatch(
                HandleGetHRPincodeBycity({
                    apiroute: "GETPINCODEBYCITY",
                    query: { cityId: formdata.current.currenCityId }
                })
            );
        }
    }, [formdata.current.currenCityId]);

    // permanent
    useEffect(() => {
        if (formdata.permanent.permanentCityId) {
            lastPincodeRequest.current = "permanent";

            dispatch(
                HandleGetHRPincodeBycity({
                    apiroute: "GETPINCODEBYCITY",
                    query: { cityId: formdata.permanent.permanentCityId }
                })
            );
        }
    }, [formdata.permanent.permanentCityId]);


    useEffect(() => {
        if (!PincodeData.PincodeByCity) return;

        if (lastCityRequest.current === "current") {
            setCurrentPincodes(PincodeData.PincodeByCity);
        }

        if (lastCityRequest.current === "permanent") {
            setPermanentPincodes(PincodeData.PincodeByCity);
        }

    }, [PincodeData.PincodeByCity])


    const sections = [
        { id: "overview", label: "Overview", icon: "👤" },
        { id: "employment", label: "Employment", icon: "💼" },
    ]

    return (
        <div className="AddEmployees-content">
            <Dialog>
                <DialogTrigger className={`bg-gradient-to-r ${currentGradient} md:px-3 flex md:py-2 md:text-[16px] h-[40px] min-[250px]:px-2 min-[250px]:py-1 min-[250px]:text-sm text-white font-[600] rounded-lg transition-all shadow-md hover:shadow-lg`}>
                    + Add Employee
                </DialogTrigger>
                <DialogContent className="max-w-[95vw] sm:max-w-[85vw] lg:max-w-[60vw] max-h-[90vh] overflow-y-auto bg-white shadow-lg">
                    <div className="add-employees-container flex flex-col gap-6">
                        {/* Header */}
                        <div className="heading border-b-2 border-blue-200 pb-4">
                            <h1 className="font-bold text-3xl text-blue-800 flex items-center gap-3">
                                <span className="bg-blue-100 p-2 rounded-lg">👥</span>
                                Add New Employee
                            </h1>
                            <p className="text-sm text-gray-600 mt-2">Fill in the employee details across all sections</p>
                        </div>

                        {/* Section Tabs */}
                        <div className="section-tabs flex gap-2 flex-wrap">
                            {sections.map(section => (
                                <button
                                    key={section.id}
                                    onClick={() => setActiveSection(section.id)}
                                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${activeSection === section.id
                                        ? 'bg-blue-700 text-white shadow-md'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    <span className="mr-2">{section.icon}</span>
                                    {section.label}
                                </button>
                            ))}
                        </div>

                        {/* Form Sections */}
                        <div className="form-sections">

                            {/* Overview Section */}
                            {activeSection === "overview" && (
                                <div className="overview-container space-y-6 animate-fadeIn">
                                    {/* Basic Personal Information */}
                                    <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                                        <h3 className="font-bold text-lg text-blue-800 mb-4">Basic Information</h3>
                                        <div className="form-container grid md:grid-cols-3 gap-4">
                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    First Name <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    required
                                                    name="firstname"
                                                    value={formdata.firstname}
                                                    onChange={handleformchange}
                                                    placeholder="Enter first name"
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                />

                                                {errors.firstname && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.firstname}
                                                    </p>
                                                )}

                                            </div>

                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Last Name <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    required
                                                    name="lastname"
                                                    value={formdata.lastname}
                                                    onChange={handleformchange}
                                                    placeholder="Enter last name"
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                />

                                                {errors.lastname && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.lastname}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Email Address <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    required
                                                    value={formdata.email}
                                                    onChange={handleformchange}
                                                    placeholder="employee@company.com"
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                />
                                                {errors.email && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.email}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Contact Number <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="tel"
                                                    name="contactnumber"
                                                    value={formdata.contactnumber}
                                                    onChange={handleformchange}
                                                    placeholder="Enter 10 digit mobile number"
                                                    maxLength={10}
                                                    inputMode="numeric"
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5"
                                                />
                                                {errors.contactnumber && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.contactnumber}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Date of Birth
                                                </label>
                                                <input
                                                    type="date"
                                                    required
                                                    name="dateofbirth"
                                                    value={formdata.dateofbirth}
                                                    onChange={handleformchange}
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                />
                                                {errors.dateofbirth && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.dateofbirth}
                                                    </p>
                                                )}

                                            </div>

                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Gender
                                                </label>
                                                <select
                                                    name="gender"
                                                    required
                                                    value={formdata.gender}
                                                    onChange={handleformchange}
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors bg-white"
                                                >
                                                    <option value="">Select Gender</option>
                                                    <option value="male">Male</option>
                                                    <option value="female">Female</option>
                                                    <option value="other">Other</option>
                                                </select>

                                                {errors.gender && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.gender}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Blood Group
                                                </label>
                                                <select
                                                    name="bloodgroup"
                                                    required
                                                    value={formdata.bloodgroup}
                                                    onChange={handleformchange}
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors bg-white"
                                                >
                                                    <option value="">Select Blood Group</option>
                                                    <option value="A+">A+</option>
                                                    <option value="A-">A-</option>
                                                    <option value="B+">B+</option>
                                                    <option value="B-">B-</option>
                                                    <option value="AB+">AB+</option>
                                                    <option value="AB-">AB-</option>
                                                    <option value="O+">O+</option>
                                                    <option value="O-">O-</option>
                                                </select>

                                                {errors.bloodgroup && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.bloodgroup}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Password <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    required
                                                    name="textpassword"
                                                    value={formdata.textpassword}
                                                    onChange={handleformchange}
                                                    placeholder="Create password"
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                />
                                                {errors.textpassword && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.textpassword}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Confirm Password <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="password"
                                                    name="password"
                                                    required
                                                    value={formdata.password}
                                                    onChange={handleformchange}
                                                    placeholder="Re-enter password"
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                />
                                                {errors.password && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.password}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Address Information */}
                                    <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                                        <h3 className="font-bold text-lg text-blue-800 mb-4">Address Information</h3>
                                        <div className="space-y-4">
                                            <div className="bg-white p-3 rounded-lg">
                                                <h4 className="font-semibold text-sm text-gray-700 mb-3">Current Address</h4>
                                                <div className="grid md:grid-cols-2 gap-3">
                                                    <div className="form-group md:col-span-2">
                                                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Street Address</label>
                                                        <input
                                                            type="text"
                                                            required
                                                            name="currentaddress"
                                                            value={formdata.current.currentaddress}
                                                            onChange={handleformchange}
                                                            placeholder="123 Main Street"
                                                            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                        />
                                                        {errors.currentaddress && (
                                                            <p className="text-red-600 text-xs mt-1">
                                                                {errors.currentaddress}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <label className="font-semibold">
                                                            Country <span className="text-red-500">*</span>
                                                        </label>
                                                        <select
                                                            name="currentCountryId"
                                                            value={formdata.current.currentCountryId}
                                                            onChange={handleformchange}
                                                            className="w-full border-2 px-4 py-2 rounded-lg"
                                                        >
                                                            <option value="">Select Country</option>
                                                            {CountryData?.data?.map(country => (
                                                                <option key={country._id} value={country._id}>
                                                                    {country.countryName}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>

                                                    <div>
                                                        <label className="font-semibold">
                                                            State <span className="text-red-500">*</span>
                                                        </label>
                                                        <select
                                                            name="currentStateId"
                                                            value={formdata.current.currentStateId}
                                                            onChange={handleformchange}
                                                            disabled={!formdata.current.currentCountryId}
                                                            className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                                                        >
                                                            <option value="">Select State</option>
                                                            {currentStates?.map(state => (
                                                                <option key={state._id} value={state._id}>
                                                                    {state.stateName}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>


                                                    <div>
                                                        <label className="font-semibold">
                                                            City <span className="text-red-500">*</span>
                                                        </label>
                                                        <select
                                                            name="currenCityId"
                                                            value={formdata.current.currenCityId}
                                                            onChange={handleformchange}
                                                            disabled={!formdata.current.currentStateId}
                                                            className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                                                        >
                                                            <option value="">Select City</option>
                                                            {currentCities?.map(city => (
                                                                <option key={city._id} value={city._id}>
                                                                    {city.city}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>

                                                    <div>
                                                        <label className="font-semibold">
                                                            Pincode <span className="text-red-500">*</span>
                                                        </label>
                                                        <select
                                                            name="currentPincode"
                                                            value={formdata.current.currentPincode}
                                                            onChange={handleformchange}
                                                            disabled={!formdata.current.currenCityId}
                                                            className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                                                        >
                                                            <option value="">Select Pincode</option>
                                                            {currentPincodes?.map(pincode => (
                                                                <option key={pincode._id} value={pincode._id}>
                                                                    {pincode.pincode}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 p-3 bg-amber-50 border-2 border-amber-200 rounded-lg">
                                                <input
                                                    type="checkbox"
                                                    id="sameascurrent"
                                                    name="sameascurrent"
                                                    checked={formdata.sameascurrent}
                                                    onChange={handleformchange}
                                                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                                />
                                                {errors.sameascurrent && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.sameascurrent}
                                                    </p>
                                                )}
                                                <label htmlFor="sameascurrent" className="text-sm font-semibold text-gray-700 cursor-pointer">
                                                    Permanent address is same as current address
                                                </label>
                                            </div>

                                            {!formdata.sameascurrent && (
                                                <div className="bg-white p-3 rounded-lg">
                                                    <h4 className="font-semibold text-sm text-gray-700 mb-3">Permanent Address</h4>
                                                    <div className="grid md:grid-cols-2 gap-3">
                                                        <div className="form-group md:col-span-2">
                                                            <label className="text-sm font-semibold text-gray-700 mb-2 block">Street Address</label>
                                                            <input

                                                                type="text"
                                                                name="permanentaddress"
                                                                value={formdata.permanent.permanentaddress}
                                                                onChange={handleformchange}
                                                                placeholder="456 Second Street"
                                                                className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                            />
                                                            {errors.permanentaddress && (
                                                                <p className="text-red-600 text-xs mt-1">
                                                                    {errors.permanentaddress}
                                                                </p>
                                                            )}
                                                        </div>



                                                        <div>
                                                            <label className="font-semibold">
                                                                Country <span className="text-red-500">*</span>
                                                            </label>
                                                            <select
                                                                name="permanentCountryId"
                                                                value={formdata.permanent.permanentCountryId}
                                                                onChange={handleformchange}
                                                                disabled={formdata.sameascurrent}

                                                                className="w-full border-2 px-4 py-2 rounded-lg"
                                                            >
                                                                <option value="">Select Country</option>
                                                                {CountryData?.data?.map(country => (
                                                                    <option key={country._id} value={country._id}>
                                                                        {country.countryName}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>

                                                        <div>
                                                            <label className="font-semibold">
                                                                State <span className="text-red-500">*</span>
                                                            </label>
                                                            <select
                                                                name="permanentStateId"
                                                                value={formdata.permanent.permanentStateId}
                                                                onChange={handleformchange}
                                                                disabled={formdata.sameascurrent || !formdata.permanent.permanentCountryId}
                                                                className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                                                            >
                                                                <option value="">Select State</option>
                                                                {permanentStates?.map(state => (
                                                                    <option key={state._id} value={state._id}>
                                                                        {state.stateName}
                                                                    </option>
                                                                ))}
                                                            </select>

                                                        </div>


                                                        <div>
                                                            <label className="font-semibold">
                                                                City <span className="text-red-500">*</span>
                                                            </label>
                                                            <select
                                                                name="permanentCityId"
                                                                value={formdata.permanent.permanentCityId}
                                                                onChange={handleformchange}
                                                                disabled={!formdata.permanent.permanentStateId}
                                                                className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                                                            >
                                                                <option value="">Select City</option>
                                                                {permanentCities?.map(city => (
                                                                    <option key={city._id} value={city._id}>
                                                                        {city.city}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>

                                                        <div>
                                                            <label className="font-semibold">
                                                                Pincode <span className="text-red-500">*</span>
                                                            </label>
                                                            <select
                                                                name="permanentPincode"
                                                                value={formdata.permanent.permanentPincode}
                                                                onChange={handleformchange}
                                                                disabled={!formdata.permanent.permanentCityId}
                                                                className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                                                            >
                                                                <option value="">Select Pincode</option>
                                                                {permanentPincodes?.map(pincode => (
                                                                    <option key={pincode._id} value={pincode._id}>
                                                                        {pincode.pincode}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Documents & Emergency */}
                                    <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
                                        <h3 className="font-bold text-lg text-green-800 mb-4">Documents & Emergency Contact</h3>
                                        <div className="space-y-4">
                                            <div className="bg-white p-3 rounded-lg">
                                                <div className="flex justify-between items-center mb-3">
                                                    <h4 className="font-semibold text-sm text-gray-700">
                                                        Identification Documents
                                                    </h4>

                                                    <button
                                                        type="button"
                                                        onClick={addIdProof}
                                                        className="text-green-600 hover:text-green-800 text-xl font-bold"
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                {formdata.idProofs.map((proof, index) => (
                                                    <div key={index} className="grid md:grid-cols-2 gap-3 mb-3 relative">

                                                        {/* ID Proof Type */}
                                                        <div className="form-group">
                                                            <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                                ID Proof Type
                                                            </label>
                                                            <select
                                                                name="idprooftype"
                                                                value={proof.idprooftype}
                                                                onChange={(e) => handleIdProofChange(index, e)}
                                                                className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 bg-white"
                                                            >
                                                                <option value="">Select ID Type</option>
                                                                {HRIdProofTypeState?.data?.map((idproof) => (
                                                                    <option key={idproof._id} value={idproof._id}>
                                                                        {idproof.IdProofType}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>

                                                        {/* ID Proof Image */}
                                                        <div className="form-group">
                                                            <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                                ID Proof Document
                                                            </label>
                                                            <input
                                                                type="file"
                                                                name="idproofimage"
                                                                onChange={(e) => handleIdProofChange(index, e)}
                                                                className="w-full border-2 border-gray-300 rounded-lg px-4 pt-[7px] h-[46px]"
                                                            />
                                                        </div>

                                                        {/* Remove Button */}
                                                        {formdata.idProofs.length > 1 && (
                                                            <button
                                                                type="button"
                                                                onClick={() => removeIdProof(index)}
                                                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 text-xs"
                                                            >
                                                                ✕
                                                            </button>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>


                                            <div className="bg-white p-3 rounded-lg">
                                                <h4 className="font-semibold text-sm text-gray-700 mb-3">Emergency Contact</h4>
                                                <div className="grid md:grid-cols-3 gap-3">
                                                    <div className="form-group">
                                                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Contact Name</label>
                                                        <input
                                                            type="text"
                                                            name="emergencycontactname"
                                                            value={formdata.emergencycontactname}
                                                            onChange={handleformchange}
                                                            placeholder="John Doe"
                                                            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                        />
                                                        {errors.emergencycontactname && (
                                                            <p className="text-red-600 text-xs mt-1">
                                                                {errors.emergencycontactname}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div className="form-group">
                                                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Contact Number</label>
                                                        <input
                                                            type="tel"
                                                            name="emergencycontactnumber"
                                                            value={formdata.emergencycontactnumber}
                                                            onChange={handleformchange}
                                                            placeholder="+91 12345-12345"
                                                            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                        />
                                                        {errors.emergencycontactnumber && (
                                                            <p className="text-red-600 text-xs mt-1">
                                                                {errors.emergencycontactnumber}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div className="form-group">
                                                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Relationship</label>
                                                        <select
                                                            name="emergencycontactrelation"
                                                            value={formdata.emergencycontactrelation}
                                                            onChange={handleformchange}
                                                            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors bg-white"
                                                        >
                                                            <option value="">Select Relationship</option>
                                                            <option value="parent">Parent</option>
                                                            <option value="spouse">Spouse</option>
                                                            <option value="sibling">Sibling</option>
                                                            <option value="friend">Friend</option>
                                                            <option value="other">Other</option>
                                                        </select>
                                                        {errors.emergencycontactrelation && (
                                                            <p className="text-red-600 text-xs mt-1">
                                                                {errors.emergencycontactrelation}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Employment Details Section */}
                            {activeSection === "employment" && (
                                <div className="employment-container space-y-6 animate-fadeIn">
                                    <div className="bg-cyan-50 p-4 rounded-lg border-2 border-cyan-200">
                                        <h3 className="font-bold text-lg text-cyan-800 mb-4">Employment Details</h3>
                                        <div className="form-container grid md:grid-cols-3 gap-4">


                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Designation
                                                </label>
                                                <input
                                                    type="text"
                                                    name="designation"
                                                    value={formdata.designation}
                                                    onChange={handleformchange}
                                                    placeholder="Software Engineer"
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                />
                                                {errors.designation && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.designation}
                                                    </p>
                                                )}
                                            </div>



                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Manager
                                                </label>
                                                <select name="manager"
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                    value={formdata.manager}
                                                    onChange={handleformchange}>

                                                    <option value="">Select Manager</option>
                                                    {HREmployeesState?.data?.map((emp) => (
                                                        <option value={emp._id}>{emp.firstname + " " + emp.lastname}</option>
                                                    ))}

                                                </select>

                                                {errors.manager && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.manager}
                                                    </p>
                                                )}
                                            </div>


                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Role
                                                </label>
                                                <select name="role"
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                    value={formdata.role}
                                                    onChange={handleformchange}>

                                                    <option value="">Select Role</option>
                                                    {HRUserTypeState?.data?.map((role) => (
                                                        <option value={role.slug}>{role.name}</option>
                                                    ))}

                                                </select>

                                                {errors.role && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.role}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Employment Type
                                                </label>
                                                <select
                                                    name="employmenttype"
                                                    value={formdata.employmenttype}
                                                    onChange={handleformchange}
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors bg-white"
                                                >
                                                    <option value="">Select Type</option>
                                                    <option value="full-time">Full Time</option>
                                                    <option value="part-time">Part Time</option>
                                                    <option value="contract">Contract</option>
                                                    <option value="intern">Intern</option>
                                                </select>
                                                {errors.employmenttype && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.employmenttype}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Default Shift
                                                </label>
                                                <select
                                                    name="defaultshift"
                                                    value={formdata.defaultshift}
                                                    onChange={handleformchange}
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors bg-white"
                                                >
                                                    <option value="">Select Shift</option>
                                                    <option value="morning">Morning (9 AM - 5 PM)</option>
                                                    <option value="evening">Evening (2 PM - 10 PM)</option>
                                                    <option value="night">Night (10 PM - 6 AM)</option>
                                                    <option value="flexible">Flexible</option>
                                                </select>
                                                {errors.defaultshift && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.defaultshift}
                                                    </p>
                                                )}
                                            </div>

                                            <div>

                                            </div>

                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Joining Date
                                                </label>
                                                <input
                                                    type="date"
                                                    name="startDate"
                                                    value={formdata.startDate}
                                                    onChange={handleformchange}
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                />
                                                {errors.startDate && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.startDate}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    End Date
                                                </label>
                                                <input
                                                    type="date"
                                                    name="endDate"
                                                    disabled={formdata.isCurrent}
                                                    value={formdata.endDate}
                                                    onChange={handleformchange}
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                />
                                                {errors.endDate && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.endDate}
                                                    </p>
                                                )}
                                            </div>


                                            <div className="form-group flex items-center gap-3 mt-6">
                                                <input
                                                    type="checkbox"
                                                    name="isCurrent"
                                                    checked={formdata.isCurrent}
                                                    onChange={handleformchange}
                                                    className="h-5 w-5 cursor-pointer"
                                                />
                                                <label className="text-sm font-semibold text-gray-700">
                                                    Currently working in this role
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer Actions */}
                        <div className="footer-actions flex justify-between items-center pt-4 border-t-2 border-gray-200">
                            <div className="text-sm text-gray-600">
                                Section {sections.findIndex(s => s.id === activeSection) + 1} of {sections.length}
                            </div>
                            <div className="flex gap-3">
                                {sections.findIndex(s => s.id === activeSection) > 0 && (
                                    <Button
                                        onClick={() => {
                                            const currentIndex = sections.findIndex(s => s.id === activeSection)
                                            setActiveSection(sections[currentIndex - 1].id)
                                        }}
                                        className="bg-gray-500 border-2 border-gray-500 px-4 py-2 text-white font-bold rounded-lg hover:bg-gray-600 transition-all"
                                    >
                                        ← Previous
                                    </Button>
                                )}

                                {sections.findIndex(s => s.id === activeSection) < sections.length - 1 ? (
                                    <Button
                                        onClick={() => {
                                            const currentIndex = sections.findIndex(s => s.id === activeSection)
                                            setActiveSection(sections[currentIndex + 1].id)
                                        }}
                                        className="bg-blue-600 border-2 border-blue-600 px-4 py-2 text-white font-bold rounded-lg hover:bg-blue-700 transition-all"
                                    >
                                        Next →
                                    </Button>
                                ) : (
                                    // <FormSubmitToast formdata={formdata} />
                                    <Button
                                        onClick={(e) => {
                                            e.preventDefault()

                                            // const validationErrors = validateEmployeeForm()
                                            // setErrors(validationErrors)

                                            // if (Object.keys(validationErrors).length > 0) {
                                            //     toast({
                                            //         variant: "destructive",
                                            //         title: "Validation Error",
                                            //         description: "Please fill all required fields correctly",
                                            //     })
                                            //     return
                                            // }

                                            const fd = new FormData()


                                            fd.append("firstname", formdata.firstname)
                                            fd.append("lastname", formdata.lastname)
                                            fd.append("email", formdata.email)
                                            fd.append("password", formdata.password)
                                            fd.append("contactnumber", formdata.contactnumber)
                                            fd.append("dateofbirth", formdata.dateofbirth)
                                            fd.append("gender", formdata.gender)
                                            fd.append("bloodgroup", formdata.bloodgroup)


                                            fd.append("designation", formdata.designation)
                                            fd.append("startDate", formdata.startDate)
                                            fd.append("endDate", formdata.endDate)
                                            fd.append("manager", formdata.manager)
                                            fd.append("role", formdata.role)
                                            fd.append("employmenttype", formdata.employmenttype)
                                            fd.append("defaultshift", formdata.defaultshift)
                                            fd.append("isCurrent", formdata.isCurrent)


                                            fd.append("currentaddress", formdata.current.currentaddress)
                                            fd.append("currentCountryId", formdata.current.currentCountryId)
                                            fd.append("currentStateId", formdata.current.currentStateId)
                                            fd.append("currenCityId", formdata.current.currenCityId)
                                            fd.append("currentPincode", formdata.current.currentPincode)

                                            fd.append("sameascurrent", formdata.sameascurrent)
                                            fd.append("permanentaddress", formdata.permanent.permanentaddress)
                                            fd.append("permanentCountryId", formdata.permanent.permanentCountryId)
                                            fd.append("permanentStateId", formdata.permanent.permanentStateId)
                                            fd.append("permanentCityId", formdata.permanent.permanentCityId)
                                            fd.append("permanentPincode", formdata.permanent.permanentPincode)


                                            fd.append("emergencycontactname", formdata.emergencycontactname)
                                            fd.append("emergencycontactnumber", formdata.emergencycontactnumber)
                                            fd.append("emergencycontactrelation", formdata.emergencycontactrelation)


                                            formdata.idProofs.forEach((proof, index) => {
                                                if (proof.idprooftype) {
                                                    fd.append(`idProofs[${index}][idprooftype]`, proof.idprooftype)
                                                }

                                                if (proof.idproofimage) {
                                                    fd.append(`idProofs[${index}][idproofimage]`, proof.idproofimage)
                                                }
                                            })


                                            dispatch(
                                                HandlePostHREmployees({
                                                    apiroute: "ADDEMPLOYEE",
                                                    data: fd,
                                                })
                                            )
                                        }}
                                        className="bg-blue-800 border-2 border-blue-800 px-4 py-2 text-white font-bold rounded-lg hover:bg-white hover:text-blue-800"
                                    >
                                        Save Employee
                                    </Button>


                                )}
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
// view employee by id 
export const EmployeeDetailsDialogBox = ({ EmployeeID, icon, buttonClass }) => {
    const HREmployeesState = useSelector((state) => state.HREmployeesPageReducer)
    const [activeTab, setActiveTab] = useState("overview")


    const FetchEmployeeData = (EmID) => {
        const employee = HREmployeesState.data.find((item) => item._id === EmID)
        return employee
    }
    const employeeData = FetchEmployeeData(EmployeeID)


    const tabs = [
        { id: "overview", label: "Overview", icon: "📋" },
        { id: "employment", label: "Employment", icon: "💼" },
        { id: "attendance", label: "Attendance", icon: "📅" },
        { id: "leave", label: "Leave", icon: "🏖️" },
        { id: "projects", label: "Projects", icon: "📊" },
        { id: "expenses", label: "Expenses", icon: "💰" },
        { id: "payroll", label: "Payroll", icon: "💵" },
        { id: "audit", label: "Audit Trail", icon: "🔍" },
    ]

    return (
        <div className="Employees-Details-container">
            <Dialog>
                <div>
                    <DialogTrigger className={`btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors ${buttonClass || "border-blue-800 text-blue-800 hover:bg-blue-800 hover:text-white"}`}>
                        {icon || "View"}
                    </DialogTrigger>
                </div>
                <DialogContent className="max-w-[95vw] sm:max-w-[85vw] lg:max-w-[60vw] max-h-[90vh] overflow-y-auto">
                    <div className="employee-data-container flex flex-col gap-6">
                        {/* Header with Profile */}
                        <div className="employee-header bg-gradient-to-r from-blue-600 to-blue-400 p-6 rounded-lg -m-6 mb-0">
                            <div className="flex items-center gap-4">
                                <div className="avatar-container bg-white rounded-full p-1 shadow-lg">
                                    <div className="logo bg-gradient-to-br from-blue-600 to-blue-800 rounded-full w-20 h-20 flex justify-center items-center">
                                        <p className="font-bold text-3xl text-white">
                                            {`${employeeData.firstname.slice(0, 1).toUpperCase()}${employeeData.lastname.slice(0, 1).toUpperCase()}`}
                                        </p>
                                    </div>
                                </div>
                                <div className="employee-info text-white">
                                    <h1 className="font-bold text-3xl">{`${employeeData.firstname} ${employeeData.lastname}`}</h1>
                                    <p className="text-blue-100 text-lg mt-1">{employeeData.designation || "Employee"}</p>
                                    <div className="flex gap-2 mt-2">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${employeeData.isverified
                                            ? 'bg-green-500 text-white'
                                            : 'bg-yellow-500 text-white'
                                            }`}>
                                            {employeeData.isverified ? "✓ Email Verified" : "⚠ Email Not Verified"}
                                        </span>
                                        {employeeData.department && (
                                            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold text-white">
                                                {employeeData.department.name}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="tabs-container flex gap-2 flex-wrap border-b-2 border-gray-200 pb-2">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-4 py-2 rounded-t-lg font-semibold transition-all ${activeTab === tab.id
                                        ? 'bg-blue-600 text-white shadow-md'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    <span className="mr-2">{tab.icon}</span>
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        <div className="tab-content">
                            {/* Overview Tab */}
                            {activeTab === "overview" && (
                                <div className="overview-content space-y-4 animate-fadeIn">
                                    {/* Personal Information */}
                                    <div className="bg-blue-50 p-5 rounded-lg border-2 border-blue-200">
                                        <h3 className="font-bold text-xl text-blue-800 mb-4 flex items-center gap-2">
                                            <span>👤</span> Personal Information
                                        </h3>
                                        <div className="grid md:grid-cols-3 gap-4">
                                            <InfoField label="First Name" value={employeeData.firstname} />
                                            <InfoField label="Last Name" value={employeeData.lastname} />
                                            <InfoField label="Email" value={employeeData.email} />
                                            <InfoField label="Contact Number" value={employeeData.contactnumber} />
                                            <InfoField label="Date of Birth" value={dateReadable(employeeData.dateofbirth)} />
                                            <InfoField label="Gender" value={employeeData.gender || "Not Provided"} />
                                            <InfoField label="Blood Group" value={employeeData.bloodgroup || "Not Provided"} />
                                        </div>
                                    </div>

                                    {/* Address Information */}
                                    <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
                                        <h3 className="font-bold text-xl text-green-800 mb-3 flex items-center gap-2">
                                            <span>📍</span> Address Information
                                        </h3>
                                        <div className="space-y-3">
                                            <div className="bg-white p-3 rounded">
                                                <h4 className="font-semibold text-sm text-gray-700 mb-2">Current Address</h4>
                                                <InfoField label="Street" value={employeeData.currentaddress || "Not Provided"} />
                                                <div className="grid md:grid-cols-3 gap-3 mt-2">
                                                    <InfoField label="City" value={employeeData.currenCityId || "Not Provided"} />
                                                    <InfoField label="State" value={employeeData.currentstate || "Not Provided"} />
                                                    <InfoField label="ZIP Code" value={employeeData.currentzipcode || "Not Provided"} />
                                                </div>
                                            </div>
                                            <div className="bg-white p-3 rounded">
                                                <h4 className="font-semibold text-sm text-gray-700 mb-2">Permanent Address</h4>
                                                <InfoField label="Street" value={employeeData.permanentaddress || "Not Provided"} />
                                                <div className="grid md:grid-cols-3 gap-3 mt-2">
                                                    <InfoField label="City" value={employeeData.permanentcity || "Not Provided"} />
                                                    <InfoField label="State" value={employeeData.permanentstate || "Not Provided"} />
                                                    <InfoField label="ZIP Code" value={employeeData.permanentPincode || "Not Provided"} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Documents & Emergency Contact */}
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                                            <h3 className="font-bold text-lg text-blue-800 mb-3 flex items-center gap-2">
                                                <span>📋</span> Documents
                                            </h3>
                                            <InfoField label="ID Proof Type" value={employeeData.idprooftype || "Not Provided"} />
                                            <div className="mt-2">
                                                <div className="info-field">
                                                    <label className="text-sm font-semibold text-gray-600 block mb-1">ID Proof Imgae</label>
                                                    <img
                                                        src={`http://localhost:4200/upload/employees/${employeeData.idproofimage}`}
                                                        alt="ID Proof"
                                                        className=" object-cover rounded-lg border"
                                                    />
                                                </div>

                                            </div>
                                        </div>

                                        <div className="bg-red-50 p-4 rounded-lg border-2 border-red-200">
                                            <h3 className="font-bold text-lg text-red-800 mb-3 flex items-center gap-2">
                                                <span>🚨</span> Emergency Contact
                                            </h3>
                                            <InfoField label="Contact Name" value={employeeData.emergencycontactname || "Not Provided"} />
                                            <div className="mt-2">
                                                <InfoField label="Contact Number" value={employeeData.emergencycontactnumber || "Not Provided"} />
                                            </div>
                                            <div className="mt-2">
                                                <InfoField label="Relationship" value={employeeData.emergencycontactrelation || "Not Provided"} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Employment Tab */}
                            {activeTab === "employment" && (
                                <div className="employment-content space-y-4 animate-fadeIn">
                                    <div className="bg-cyan-50 p-5 rounded-lg border-2 border-cyan-200">
                                        <h3 className="font-bold text-xl text-cyan-800 mb-4 flex items-center gap-2">
                                            <span>💼</span> Employment Details
                                        </h3>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <InfoField label="Employee ID" value={employeeData.employeeid || "Not Assigned"} />
                                            <InfoField label="Designation" value={employeeData.designation || "Not Assigned"} />
                                            <InfoField label="Department" value={employeeData.department?.name || "Not Assigned"} />
                                            <InfoField label="Joining Date" value={dateReadable(employeeData.startDate)} />
                                            <InfoField label="Manager" value={employeeData.manager || "Not Assigned"} />
                                            <InfoField label="Employment Type" value={employeeData.employmenttype || "Not Specified"} />
                                            <InfoField label="Default Shift" value={employeeData.defaultshift || "Not Assigned"} />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Attendance Summary Tab */}
                            {activeTab === "attendance" && (
                                <div className="attendance-content animate-fadeIn">
                                    <div className="bg-orange-50 p-5 rounded-lg border-2 border-orange-200">
                                        <h3 className="font-bold text-xl text-orange-800 mb-4 flex items-center gap-2">
                                            <span>📅</span> Attendance Summary
                                        </h3>
                                        <div className="text-center py-12">
                                            <p className="text-gray-500 text-lg mb-4">Calendar view with attendance records will be displayed here</p>
                                            <div className="bg-white p-6 rounded-lg border-2 border-orange-300 inline-block">
                                                <p className="text-sm text-gray-600">• Present Days: --</p>
                                                <p className="text-sm text-gray-600 mt-2">• Absent Days: --</p>
                                                <p className="text-sm text-gray-600 mt-2">• Late Arrivals: --</p>
                                                <p className="text-sm text-gray-600 mt-2">• Early Departures: --</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Leave Summary Tab */}
                            {activeTab === "leave" && (
                                <div className="leave-content animate-fadeIn">
                                    <div className="bg-teal-50 p-5 rounded-lg border-2 border-teal-200">
                                        <h3 className="font-bold text-xl text-teal-800 mb-4 flex items-center gap-2">
                                            <span>🏖️</span> Leave Summary
                                        </h3>
                                        <div className="space-y-4">
                                            <div className="grid md:grid-cols-3 gap-4">
                                                <div className="bg-white p-4 rounded-lg border-2 border-teal-300 text-center">
                                                    <p className="text-2xl font-bold text-teal-800">--</p>
                                                    <p className="text-sm text-gray-600 mt-1">Total Leave Balance</p>
                                                </div>
                                                <div className="bg-white p-4 rounded-lg border-2 border-teal-300 text-center">
                                                    <p className="text-2xl font-bold text-teal-800">--</p>
                                                    <p className="text-sm text-gray-600 mt-1">Leaves Taken</p>
                                                </div>
                                                <div className="bg-white p-4 rounded-lg border-2 border-teal-300 text-center">
                                                    <p className="text-2xl font-bold text-teal-800">--</p>
                                                    <p className="text-sm text-gray-600 mt-1">Pending Requests</p>
                                                </div>
                                            </div>
                                            <div className="bg-white p-4 rounded-lg">
                                                <p className="text-gray-500 text-center">Leave history and requests will be displayed here</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Project Assignments Tab */}
                            {activeTab === "projects" && (
                                <div className="projects-content animate-fadeIn">
                                    <div className="bg-indigo-50 p-5 rounded-lg border-2 border-indigo-200">
                                        <h3 className="font-bold text-xl text-indigo-800 mb-4 flex items-center gap-2">
                                            <span>📊</span> Project Assignments
                                        </h3>
                                        <div className="text-center py-12">
                                            <p className="text-gray-500 text-lg mb-4">Assigned projects and tasks will be displayed here</p>
                                            <div className="bg-white p-6 rounded-lg border-2 border-indigo-300 inline-block">
                                                <p className="text-sm text-gray-600">• Active Projects: --</p>
                                                <p className="text-sm text-gray-600 mt-2">• Completed Projects: --</p>
                                                <p className="text-sm text-gray-600 mt-2">• Tasks Assigned: --</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Expense Claims Tab */}
                            {activeTab === "expenses" && (
                                <div className="expenses-content animate-fadeIn">
                                    <div className="bg-amber-50 p-5 rounded-lg border-2 border-amber-200">
                                        <h3 className="font-bold text-xl text-amber-800 mb-4 flex items-center gap-2">
                                            <span>💰</span> Expense Claims
                                        </h3>
                                        <div className="space-y-4">
                                            <div className="grid md:grid-cols-3 gap-4">
                                                <div className="bg-white p-4 rounded-lg border-2 border-amber-300 text-center">
                                                    <p className="text-2xl font-bold text-amber-800">--</p>
                                                    <p className="text-sm text-gray-600 mt-1">Total Claims</p>
                                                </div>
                                                <div className="bg-white p-4 rounded-lg border-2 border-amber-300 text-center">
                                                    <p className="text-2xl font-bold text-amber-800">--</p>
                                                    <p className="text-sm text-gray-600 mt-1">Approved Amount</p>
                                                </div>
                                                <div className="bg-white p-4 rounded-lg border-2 border-amber-300 text-center">
                                                    <p className="text-2xl font-bold text-amber-800">--</p>
                                                    <p className="text-sm text-gray-600 mt-1">Pending Claims</p>
                                                </div>
                                            </div>
                                            <div className="bg-white p-4 rounded-lg">
                                                <p className="text-gray-500 text-center">Expense claim history will be displayed here</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Payroll History Tab */}
                            {activeTab === "payroll" && (
                                <div className="payroll-content animate-fadeIn">
                                    <div className="bg-emerald-50 p-5 rounded-lg border-2 border-emerald-200">
                                        <h3 className="font-bold text-xl text-emerald-800 mb-4 flex items-center gap-2">
                                            <span>💵</span> Payroll History
                                        </h3>
                                        <div className="space-y-4">
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div className="bg-white p-4 rounded-lg border-2 border-emerald-300">
                                                    <p className="text-sm text-gray-600 mb-2">Current Salary</p>
                                                    <p className="text-2xl font-bold text-emerald-800">--</p>
                                                </div>
                                                <div className="bg-white p-4 rounded-lg border-2 border-emerald-300">
                                                    <p className="text-sm text-gray-600 mb-2">Last Payment Date</p>
                                                    <p className="text-2xl font-bold text-emerald-800">--</p>
                                                </div>
                                            </div>
                                            <div className="bg-white p-4 rounded-lg">
                                                <p className="text-gray-500 text-center">Salary history and payslips will be displayed here</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Audit Trail Tab */}
                            {activeTab === "audit" && (
                                <div className="audit-content animate-fadeIn">
                                    <div className="bg-gray-50 p-5 rounded-lg border-2 border-gray-200">
                                        <h3 className="font-bold text-xl text-gray-800 mb-4 flex items-center gap-2">
                                            <span>🔍</span> Audit Trail
                                        </h3>
                                        <div className="bg-white p-6 rounded-lg">
                                            <p className="text-gray-500 text-center mb-4">Employee activity log and change history will be displayed here</p>
                                            <div className="space-y-2">
                                                <div className="p-3 bg-gray-100 rounded text-sm">
                                                    <p className="font-semibold text-gray-700">Recent Activities:</p>
                                                    <p className="text-gray-600 mt-1">• Profile updates</p>
                                                    <p className="text-gray-600">• Login history</p>
                                                    <p className="text-gray-600">• Role changes</p>
                                                    <p className="text-gray-600">• Permission modifications</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="footer-actions flex justify-end pt-4 border-t-2 border-gray-200">
                            <DialogClose asChild>
                                <Button className="bg-blue-600 border-2 border-blue-600 px-6 py-2 text-white font-bold rounded-lg hover:bg-blue-700 transition-all">
                                    Close
                                </Button>
                            </DialogClose>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}

// Helper Components for View Modal
const InfoField = ({ label, value }) => (
    <div className="info-field">
        <label className="text-sm font-semibold text-gray-600 block mb-1">{label}</label>
        <p className="text-base font-medium text-gray-800 bg-white px-3 py-2 rounded border border-gray-200">
            {value || "N/A"}
        </p>
    </div>
)

const StatCard = ({ icon, label, value, color }) => {
    const colorClasses = {
        purple: "bg-blue-100 border-blue-300 text-blue-800",
        green: "bg-green-100 border-green-300 text-green-800",
        orange: "bg-orange-100 border-orange-300 text-orange-800",
        blue: "bg-blue-100 border-blue-300 text-blue-800",
    }

    return (
        <div className={`stat-card p-4 rounded-lg border-2 ${colorClasses[color]} text-center`}>
            <div className="text-3xl mb-2">{icon}</div>
            <div className="text-2xl font-bold">{value}</div>
            <div className="text-sm font-semibold">{label}</div>
        </div>
    )
}


export const EditEmployeeDialogBox = ({ EmployeeID, icon, buttonClass }) => {
    const [errors, setErrors] = useState({});
    const { toast } = useToast()
    const dispatch = useDispatch()

    const HREmployeesState = useSelector((state) => state.HREmployeesPageReducer)
    const HRUserTypeState = useSelector((state) => state.HRUserTypePageReducer);
    const HRIdProofTypeState = useSelector((state) => state.HRIdProofTypePageReducer);
    const EmployeeExperiencedata = useSelector((state) => state.EmployeeExperiencereducer);



    const CountryData = useSelector((state) => state.HRCountryPageReducer);


    const [open, setOpen] = useState(false)
    const [activeSection, setActiveSection] = useState("personal")
    const [previewImage, setPreviewImage] = useState(null)


    const [currentStates, setCurrentStates] = useState([]);
    const [permanentStates, setPermanentStates] = useState([]);

    const [currentCities, setCurrentCities] = useState([]);
    const [permanentCities, setPermanentCities] = useState([]);

    const [currentPincodes, setCurrentPincodes] = useState([]);
    const [permanentPincodes, setPermanentPincodes] = useState([]);


    const currentStateRequest = useRef(null);
    const permentStateRequest = useRef(null);

    const currentCityRequest = useRef(null);
    const permentCityRequest = useRef(null);

    const currentPincodeRequest = useRef(null);
    const permentPincodeRequest = useRef(null);

    const [currentLoaded, setCurrentLoaded] = useState(false);
    const [editingExpId, setEditingExpId] = useState(null);
    const [deleteExpId, setDeleteExpId] = useState(null);



    useEffect(() => {
        if (open) {
            currentStateRequest.current = null;
            permentStateRequest.current = null;

            currentCityRequest.current = null;
            permentCityRequest.current = null;

            currentPincodeRequest.current = null;
            permentPincodeRequest.current = null;
        }
    }, [open]);




    useEffect(() => {
        if (EmployeeExperiencedata.fetchData && open) {
            dispatch(HandleGetHREmpExp({ apiroute: `GETONE.${EmployeeID}` }))
        }
    }, [EmployeeExperiencedata.fetchData, open])

    useEffect(() => {
        if (open && EmployeeID) {
            dispatch(HandleGetHREmpExp({ apiroute: `GETONE.${EmployeeID}` }))
        }
    }, [dispatch, open, EmployeeID])


    const [formdata, setformdata] = useState({
        // Personal Information
        firstname: "",
        lastname: "",
        email: "",
        contactnumber: "",
        dateofbirth: "",
        gender: "",
        bloodgroup: "",

        // Employment Details
        designation: "",
        startDate: "",
        endDate: "",
        manager: "",
        employmenttype: "",
        defaultshift: "",
        isCurrent: true,
        role: "",
        // Experience


        // Address Information
        current: {
            currentaddress: "",
            currentCountryId: "",
            currentStateId: "",
            currenCityId: "",
            currentPincode: "",
        },

        permanent: {
            permanentaddress: "",
            permanentCountryId: "",
            permanentStateId: "",
            permanentCityId: "",
            permanentPincode: "",
        },
        sameascurrent: false,

        idProofs: [
            { _id: "", idprooftype: "", idproofimage: null, existingImage: null }
        ],

        emergencycontactname: "",
        emergencycontactnumber: "",
        emergencycontactrelation: "",


    })

    const [experience, setExperience] = useState([
        {
            designation: "",
            startDate: "",
            endDate: "",
            isCurrent: true,
            employeeId: EmployeeID
        }
    ])


    useEffect(() => {
        if (open && EmployeeID) {
            const employee = HREmployeesState.data.find((item) => item._id === EmployeeID)
            if (employee) {


                setformdata({
                    firstname: employee.firstname || "",
                    lastname: employee.lastname || "",
                    email: employee.email || "",
                    contactnumber: employee.contactnumber || "",
                    dateofbirth: formatDateForInput(employee.dateofbirth),
                    gender: employee.gender || "",
                    bloodgroup: employee.bloodgroup || "",

                    current: {
                        currentaddress: employee.current.currentaddress || "",
                        currenCityId: employee.current.currenCityId || "",
                        currentCountryId: employee.current.currentCountryId || "",
                        currentStateId: employee.current.currentStateId || "",
                        currentPincode: employee.current.currentPincode || "",
                    },

                    permanent: {
                        permanentaddress: employee.permanent.permanentaddress || "",
                        permanentCityId: employee.permanent.permanentCityId || "",
                        permanentStateId: employee.permanent.permanentStateId || "",
                        permanentPincode: employee.permanent.permanentPincode || "",
                        permanentCountryId: employee.permanent.permanentCountryId || "",

                    },

                    sameascurrent: employee.sameascurrent || false,
                    idProofs: employee.idProofs?.map(proof => ({
                        _id: proof._id,                 // VERY IMPORTANT
                        idprooftype: proof.idprooftype, // ObjectId
                        idproofimage: proof.idproofimage,             // FILE WILL BE NULL
                        existingImage: proof.idproofimage // filename from DB
                    })) || [],


                    // Experience: employee.EmpExperience,
                    manager: employee.manager,
                    defaultshift: employee.defaultshift,
                    employmenttype: employee.employmenttype,
                    role: employee.role,


                    emergencycontactname: employee.emergencycontactname || "",
                    emergencycontactnumber: employee.emergencycontactnumber || "",
                    emergencycontactrelation: employee.emergencycontactrelation || "",
                })



            }
        }
    }, [open, EmployeeID, HREmployeesState.data])






    const handleformchange = (event) => {
        const { name, value, type, checked, files } = event.target

        if (name === "currentaddress" || name === "currentPincode") {
            setformdata(prev => ({
                ...prev,
                current: {
                    ...prev.current,
                    [name]: value
                }
            }))
            return;
        }

        if (name === "permanentaddress" || name === "permanentPincode") {
            setformdata(prev => ({
                ...prev,
                permanent: {
                    ...prev.permanent,
                    [name]: value,
                },
            }));
            return;
        }


        if (name === "currentCountryId") {
            setformdata(prev => ({
                ...prev,
                current: {
                    ...prev.current,
                    currentCountryId: value,
                    currentStateId: "",
                    currenCityId: "",
                    currentPincode: ""
                }
            }));
            return;
        }

        if (name === "currentStateId") {
            setformdata(prev => ({
                ...prev,
                current: {
                    ...prev.current,
                    currentStateId: value,
                    currenCityId: "",
                    currentPincode: ""
                }
            }));
            return;
        }

        if (name === "currenCityId") {
            setformdata(prev => ({
                ...prev,
                current: {
                    ...prev.current,
                    currenCityId: value,
                    currentPincode: ""
                }
            }));
            return;
        }



        //permanent address

        if (name === "permanentCountryId") {
            setformdata(prev => ({
                ...prev,
                permanent: {
                    ...prev.permanent,
                    permanentCountryId: value,
                    permanentStateId: "",
                    permanentCityId: "",
                    permanentPincode: ""
                }
            }));
            return;
        }

        if (name === "permanentStateId") {
            setformdata(prev => ({
                ...prev,
                permanent: {
                    ...prev.permanent,
                    permanentStateId: value,
                    permanentCityId: "",
                    permanentPincode: ""
                }
            }));
            return;
        }

        if (name === "permanentCityId") {
            setformdata(prev => ({
                ...prev,
                permanent: {
                    ...prev.permanent,
                    permanentCityId: value,
                    permanentPincode: ""
                }
            }));
            return;
        }

        if (name === "contactnumber" || name === "emergencycontactnumber") {
            const onlyDigits = value.replace(/\D/g, "");
            if (onlyDigits.length > 10) return;

            setformdata(prev => ({
                ...prev,
                [name]: onlyDigits
            }));
            return;
        }

        else if (type === "checkbox") {
            if (name === "isCurrent") {
                setformdata(prev => ({
                    ...prev,
                    isCurrent: checked,
                }));
            }

            if (name === "sameascurrent") {
                setformdata(prev => ({
                    ...prev,
                    sameascurrent: checked,

                    permanent:
                    {
                        ...prev.permanent,
                        permanentaddress: prev.current.currentaddress,
                        permanentCountryId: prev.current.currentCountryId,
                        permanentStateId: prev.current.currentStateId,
                        permanentCityId: prev.current.currenCityId,
                        permanentPincode: prev.current.currentPincode,
                    }

                }));
            }
        }

        else if (type === "file") {
            const file = files[0]

            if (file) {
                setformdata(prev => ({
                    ...prev,
                    [name]: file
                }))

                setPreviewImage(URL.createObjectURL(file))
            }
            return
        }
        else {
            CommonStateHandler(formdata, setformdata, event)
        }


    }

    // const handleIdProofChange = (index, e) => {
    //     const { name, value, files } = e.target

    //     const updatedProofs = [...formdata.idProofs]

    //     updatedProofs[index][name] =
    //         name === "idproofimage" ? files[0] : value

    //     setformdata(prev => ({
    //         ...prev,
    //         idProofs: updatedProofs
    //     }))
    // }

    const handleIdProofChange = (index, e) => {
        const { name, value, files } = e.target;

        setformdata(prev => {
            const updated = [...prev.idProofs];

            if (name === "idproofimage") {
                updated[index].idproofimage = files[0];
            } else {
                updated[index][name] = value;
            }

            return { ...prev, idProofs: updated };
        });
    };


    const addIdProof = () => {
        setformdata(prev => ({
            ...prev,
            idProofs: [
                ...prev.idProofs,
                { idprooftype: "", idproofimage: null }
            ]
        }))
    }

    const removeIdProof = (index) => {
        const updatedProofs = [...formdata.idProofs]
        updatedProofs.splice(index, 1)

        setformdata(prev => ({
            ...prev,
            idProofs: updatedProofs
        }))
    }

    const validateEmployeeForm = () => {
        const err = {};

        // BASIC INFO
        if (!formdata.firstname.trim()) err.firstname = "First name is required";
        if (!formdata.lastname.trim()) err.lastname = "Last name is required";

        if (!formdata.email) {
            err.email = "Email is required";
        } else if (!/^\S+@\S+\.\S+$/.test(formdata.email)) {
            err.email = "Invalid email format";
        }

        if (!formdata.contactnumber || formdata.contactnumber.length !== 10) {
            err.contactnumber = "Contact number must be 10 digits";
        }

        if (!formdata.dateofbirth) err.dateofbirth = "date of birth is required";

        if (!formdata.gender) err.gender = "Gender is required";
        if (!formdata.bloodgroup) err.bloodgroup = "Blood group is required";

        // PASSWORD
        if (!formdata.textpassword || formdata.textpassword.length < 6) {
            err.textpassword = "Password must be at least 6 characters";
        }

        if (formdata.textpassword !== formdata.password) {
            err.password = "Passwords do not match";
        }

        // ADDRESS
        if (!formdata.current.currentaddress) err.currentaddress = "Current address required";
        if (!formdata.current.currentCountryId) err.currentCountryId = "Country  required";
        if (!formdata.current.currentStateId) err.currentStateId = "state required";
        if (!formdata.current.currenCityId) err.currenCityId = "city required";

        if (!formdata.current.currentPincode) {
            err.currentPincode = "Pincode  are required";
        }


        if (!formdata.sameascurrent) {
            if (!formdata.permanent.permanentaddress) err.permanentaddress = "Permanent address required";
            if (!formdata.permanent.permanentCityId) err.permanentCityId = "permanent city required";
            if (!formdata.permanent.permanentStateId) err.permanentStateId = "Permanent state required";
            if (!formdata.permanent.permanentCountryId) err.permanentCountryId = "Permanent state required";

            if (!formdata.permanent.permanentPincode) {
                err.permanentPincode = "Pincode  are required";
            }
        }

        // EMPLOYMENT
        if (!formdata.manager) err.manager = "manager required";
        if (!formdata.defaultshift) err.defaultshift = "defaultshift required";
        if (!formdata.designation) err.designation = "Designation required";
        if (!formdata.startDate) err.startDate = "Joining date required";
        if (!formdata.endDate) err.endDate = "endDate required";
        if (!formdata.employmenttype) err.employmenttype = "Employment type required";


        // EMERGENCY
        if (!formdata.emergencycontactname.trim()) err.emergencycontactname = "emergency contact name required";
        if (!formdata.emergencycontactrelation) err.emergencycontactrelation = "relation required";
        if (!formdata.emergencycontactnumber ||
            formdata.emergencycontactnumber.length !== 10) {
            err.emergencycontactnumber = "Emergency number must be 10 digits";
        }

        return err;

    };


    const UpdateEmployee = () => {
        const fd = new FormData()

        fd.append("firstname", formdata.firstname)
        fd.append("lastname", formdata.lastname)
        fd.append("email", formdata.email)
        fd.append("password", formdata.password)
        fd.append("contactnumber", formdata.contactnumber)
        fd.append("dateofbirth", formdata.dateofbirth)
        fd.append("gender", formdata.gender)
        fd.append("bloodgroup", formdata.bloodgroup)


        fd.append("designation", formdata.designation)
        fd.append("startDate", formdata.startDate)
        fd.append("endDate", formdata.endDate)
        fd.append("manager", formdata.manager)
        fd.append("employmenttype", formdata.employmenttype)
        fd.append("defaultshift", formdata.defaultshift)
        fd.append("isCurrent", formdata.isCurrent)
        fd.append("role", formdata.role)


        fd.append("currentaddress", formdata.current.currentaddress)
        fd.append("currentCountryId", formdata.current.currentCountryId)
        fd.append("currentStateId", formdata.current.currentStateId)
        fd.append("currenCityId", formdata.current.currenCityId)
        fd.append("currentPincode", formdata.current.currentPincode)

        fd.append("sameascurrent", formdata.sameascurrent)
        fd.append("permanentaddress", formdata.permanent.permanentaddress)
        fd.append("permanentCountryId", formdata.permanent.permanentCountryId)
        fd.append("permanentStateId", formdata.permanent.permanentStateId)
        fd.append("permanentCityId", formdata.permanent.permanentCityId)
        fd.append("permanentPincode", formdata.permanent.permanentPincode)


        fd.append("emergencycontactname", formdata.emergencycontactname)
        fd.append("emergencycontactnumber", formdata.emergencycontactnumber)
        fd.append("emergencycontactrelation", formdata.emergencycontactrelation)


        formdata.idProofs.forEach((proof, index) => {
            if (proof._id) {
                fd.append(`idProofs[${index}][_id]`, proof._id)
            }

            if (proof.idprooftype) {
                fd.append(`idProofs[${index}][idprooftype]`, proof.idprooftype)
            }

            if (proof.idproofimage instanceof File) {
                fd.append(`idProofs[${index}][idproofimage]`, proof.idproofimage)
            }
        })


        dispatch(HandlePatchHREmployees({
            apiroute: `UPDATE.${EmployeeID}`,
            data: fd
        }))

        setOpen(false)
        setActiveSection("personal")
    }


    // ------------------state--------------------

    useEffect(() => {
        if (open && formdata.current.currentCountryId) {
            setCurrentLoaded(false);

            dispatch(
                HandleGetHRStateByCountry({
                    apiroute: "GETBYCOUNTRY",
                    query: { countryId: formdata.current.currentCountryId }
                })
            ).unwrap().then((data) => {
                setCurrentStates(data?.stateByCountry);
            });
        }
    }, [open, formdata.current.currentCountryId]);


    useEffect(() => {
        if (open && formdata.permanent.permanentCountryId) {
            dispatch(
                HandleGetHRStateByCountry({
                    apiroute: "GETBYCOUNTRY",
                    query: { countryId: formdata.permanent.permanentCountryId }
                })
            ).unwrap().then((data) => {
                setPermanentStates(data?.stateByCountry);
            });
        }
    }, [open, currentLoaded, formdata.permanent.permanentCountryId]);



    // ------------------------city-----------------------


    //current
    useEffect(() => {
        if (open && formdata.current.currentStateId) {
            currentCityRequest.current = "current";

            dispatch(
                HandleGetHRCityByState({
                    apiroute: "GETCITYBYSTATE",
                    query: { stateId: formdata.current.currentStateId }
                })
            ).unwrap().then((data) => {
                setCurrentCities(data?.cityBystate);
            });
        }
    }, [open, formdata.current.currentStateId]);

    //permanent
    useEffect(() => {
        if (open && formdata.permanent.permanentStateId) {
            permentCityRequest.current = "permanent";

            dispatch(
                HandleGetHRCityByState({
                    apiroute: "GETCITYBYSTATE",
                    query: { stateId: formdata.permanent.permanentStateId }
                })
            ).unwrap().then((data) => {
                setPermanentCities(data?.cityBystate);
            });
        }
    }, [open, formdata.permanent.permanentStateId]);



    // ----------------------pincode------------------------


    //current
    useEffect(() => {
        if (open && formdata.current.currenCityId) {
            currentPincodeRequest.current = "current";
            dispatch(
                HandleGetHRPincodeBycity({
                    apiroute: "GETPINCODEBYCITY",
                    query: { cityId: formdata.current.currenCityId }
                })
            ).unwrap().then((data) => {
                setCurrentPincodes(data?.PincodeByCity);
            });
        }
    }, [open, formdata.current.currenCityId]);

    useEffect(() => {
        if (open && formdata.permanent.permanentCityId) {
            permentPincodeRequest.current = "permanent";

            dispatch(
                HandleGetHRPincodeBycity({
                    apiroute: "GETPINCODEBYCITY",
                    query: { cityId: formdata.permanent.permanentCityId }
                })
            ).unwrap().then((data) => {
                setPermanentPincodes(data?.PincodeByCity);
            });
        }
    }, [open, formdata.permanent.permanentCityId]);


    const sections = [
        { id: "personal", label: "Personal Info", icon: "👤" },
        { id: "employment", label: "Employment", icon: "💼" },
        { id: "address", label: "Address", icon: "📍" },
        { id: "documents", label: "Documents & Emergency", icon: "📄" },
    ]

    const addExprience = () => {

        setExperience(prev => ([
            ...prev,
            {
                designation: "",
                startDate: "",
                endDate: "",
                isCurrent: true,
                employeeId: EmployeeID
            }
        ]))
    };

    const handleEditExperience = (exp) => {
        setEditingExpId(exp._id);

        setExperience([
            {
                _id: exp._id,
                designation: exp.designation,
                startDate: exp.startDate?.slice(0, 10),
                endDate: exp.endDate ? exp.endDate.slice(0, 10) : "",
                isCurrent: exp.isCurrent,
                employeeId: EmployeeID
            }
        ]);
    };

    const handleDeleteExperience = (exp) => {

        dispatch(HandleDeleteHREmpExp({
            apiroute: `DELETE.${exp._id}`
        }));

    }

    const removeExperience = (index) => {
        setExperience(prev => prev.filter((_, i) => i !== index));
    };


    const handleExperienceSave = () => {

        if (editingExpId) {
            dispatch(HandlePatchHREmpExp({
                apiroute: `UPDATE.${editingExpId}`,
                data: experience[0]
            }));
        } else {
            dispatch(HandlePostHREmpExp({ apiroute: "CREATE", data: experience }))
        }

        setExperience([
            {
                designation: "",
                startDate: "",
                endDate: "",
                isCurrent: true,
                employeeId: EmployeeID,
            }
        ]);

        setEditingExpId(null);
        setDeleteExpId(null)

    }



    const handleExperienceChange = (index, e) => {
        const { name, value, type, checked } = e.target;

        setExperience(prev => {
            const updatedExperience = [...prev];

            updatedExperience[index] = {
                ...updatedExperience[index],
                [name]: type === "checkbox" ? checked : value
            };

            if (name === "isCurrent" && checked) {
                updatedExperience[index].endDate = "";
            }
            return updatedExperience;
        });
    };


    return (
        <div className="edit-employee-dialog-container">
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger className={`btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors ${buttonClass || "border-blue-800 text-blue-800 hover:bg-blue-800 hover:text-white"}`}>
                    {icon || "Edit"}
                </DialogTrigger>
                <DialogContent className="max-w-[95vw] sm:max-w-[85vw] lg:max-w-[60vw] max-h-[90vh] overflow-y-auto">
                    <div className="edit-employee-container flex flex-col gap-6">
                        {/* Header */}
                        <div className="heading border-b-2 border-green-200 pb-4">
                            <h1 className="font-bold text-3xl text-green-800 flex items-center gap-3">
                                <span className="bg-green-100 p-2 rounded-lg">✏️</span>
                                Edit Employee Details
                            </h1>
                            <p className="text-sm text-gray-600 mt-2">Update employee information across all sections</p>
                        </div>

                        {/* Section Tabs */}
                        <div className="section-tabs flex gap-2 flex-wrap">
                            {sections.map(section => (
                                <button
                                    key={section.id}
                                    onClick={() => setActiveSection(section.id)}
                                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${activeSection === section.id
                                        ? 'bg-green-700 text-white shadow-md'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    <span className="mr-2">{section.icon}</span>
                                    {section.label}
                                </button>
                            ))}
                        </div>

                        {/* Form Sections */}
                        <div className="form-sections">
                            {/* Personal Information */}
                            {activeSection === "personal" && (
                                <div className="form-container grid md:grid-cols-3 gap-4 animate-fadeIn">
                                    <div className="form-group">
                                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                            First Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="firstname"
                                            value={formdata.firstname}
                                            onChange={handleformchange}
                                            placeholder="Enter first name"
                                            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors"
                                        />
                                        {errors.firstname && (
                                            <p className="text-red-600 text-xs mt-1">
                                                {errors.firstname}
                                            </p>
                                        )}
                                    </div>

                                    <div className="form-group">
                                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                            Last Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="lastname"
                                            value={formdata.lastname}
                                            onChange={handleformchange}
                                            placeholder="Enter last name"
                                            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors"
                                        />
                                        {errors.lastname && (
                                            <p className="text-red-600 text-xs mt-1">
                                                {errors.lastname}
                                            </p>
                                        )}
                                    </div>

                                    <div className="form-group">
                                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                            Email Address <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formdata.email}
                                            onChange={handleformchange}
                                            placeholder="employee@company.com"
                                            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors"
                                        />

                                        {errors.email && (
                                            <p className="text-red-600 text-xs mt-1">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>

                                    <div className="form-group">
                                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                            Contact Number <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            name="contactnumber"
                                            value={formdata.contactnumber}
                                            onChange={handleformchange}
                                            placeholder="+91 12345-12345"
                                            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors"
                                        />

                                        {errors.contactnumber && (
                                            <p className="text-red-600 text-xs mt-1">
                                                {errors.contactnumber}
                                            </p>
                                        )}
                                    </div>

                                    <div className="form-group">
                                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                            Date of Birth
                                        </label>
                                        <input
                                            type="date"
                                            name="dateofbirth"
                                            value={formdata.dateofbirth}
                                            onChange={handleformchange}
                                            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors"
                                        />

                                        {errors.dateofbirth && (
                                            <p className="text-red-600 text-xs mt-1">
                                                {errors.dateofbirth}
                                            </p>
                                        )}
                                    </div>

                                    <div className="form-group">
                                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                            Gender
                                        </label>
                                        <select
                                            name="gender"
                                            value={formdata.gender}
                                            onChange={handleformchange}
                                            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors bg-white"
                                        >
                                            <option value="">Select Gender</option>
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                            <option value="other">Other</option>
                                        </select>


                                        {errors.gender && (
                                            <p className="text-red-600 text-xs mt-1">
                                                {errors.gender}
                                            </p>
                                        )}
                                    </div>

                                    <div className="form-group">
                                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                            Blood Group
                                        </label>
                                        <select
                                            name="bloodgroup"
                                            value={formdata.bloodgroup}
                                            onChange={handleformchange}
                                            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors bg-white"
                                        >
                                            <option value="">Select Blood Group</option>
                                            <option value="A+">A+</option>
                                            <option value="A-">A-</option>
                                            <option value="B+">B+</option>
                                            <option value="B-">B-</option>
                                            <option value="AB+">AB+</option>
                                            <option value="AB-">AB-</option>
                                            <option value="O+">O+</option>
                                            <option value="O-">O-</option>
                                        </select>

                                        {errors.bloodgroup && (
                                            <p className="text-red-600 text-xs mt-1">
                                                {errors.bloodgroup}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Employment Details */}
                            {activeSection === "employment" && (
                                <>
                                    <div className="form-container grid md:grid-cols-2 gap-6 animate-fadeIn">



                                        <div className="form-group">
                                            <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                Manager
                                            </label>
                                            <select name="manager"
                                                className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                value={formdata.manager}
                                                onChange={handleformchange}>

                                                <option value="">Select Manager</option>
                                                {HREmployeesState?.data?.map((emp, index) => (
                                                    <option key={index} value={emp._id}>{emp.firstname + " " + emp.lastname}</option>
                                                ))}

                                            </select>

                                            {errors.manager && (
                                                <p className="text-red-600 text-xs mt-1">
                                                    {errors.manager}
                                                </p>
                                            )}
                                        </div>


                                        <div className="form-group">
                                            <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                Employment Type
                                            </label>
                                            <select
                                                name="employmenttype"
                                                value={formdata.employmenttype}
                                                onChange={handleformchange}
                                                className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors bg-white"
                                            >
                                                <option value="">Select Type</option>
                                                <option value="full-time">Full Time</option>
                                                <option value="part-time">Part Time</option>
                                                <option value="contract">Contract</option>
                                                <option value="intern">Intern</option>
                                            </select>
                                            {errors.employmenttype && (
                                                <p className="text-red-600 text-xs mt-1">
                                                    {errors.employmenttype}
                                                </p>
                                            )}
                                        </div>


                                        <div className="form-group">
                                            <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                Default Shift
                                            </label>
                                            <select
                                                name="defaultshift"
                                                value={formdata.defaultshift}
                                                onChange={handleformchange}
                                                className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors bg-white"
                                            >
                                                <option value="">Select Shift</option>
                                                <option value="morning">Morning (9 AM - 5 PM)</option>
                                                <option value="evening">Evening (2 PM - 10 PM)</option>
                                                <option value="night">Night (10 PM - 6 AM)</option>
                                                <option value="flexible">Flexible</option>
                                            </select>
                                            {errors.defaultshift && (
                                                <p className="text-red-600 text-xs mt-1">
                                                    {errors.defaultshift}
                                                </p>
                                            )}
                                        </div>

                                        <div className="form-group">
                                            <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                Role
                                            </label>
                                            <select name="role"
                                                className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                value={formdata.role}
                                                onChange={handleformchange}>

                                                <option value="">Select Role</option>
                                                {HRUserTypeState?.data?.map((role) => (
                                                    <option value={role.slug}>{role.name}</option>
                                                ))}

                                            </select>

                                            {errors.manager && (
                                                <p className="text-red-600 text-xs mt-1">
                                                    {errors.manager}
                                                </p>
                                            )}
                                        </div>

                                    </div>

                                    <div className="mt-10">
                                        <h1 className="text-lg font-bold mb-5">Experience</h1>
                                        {EmployeeExperiencedata?.data?.map((exp, index) => (
                                            <div key={index} className="experience-card mb-5">

                                                <h3>{exp.designation}</h3>

                                                <p className="duration">
                                                    {dateReadable(exp.startDate)} - {exp.isCurrent ? "Present" : dateReadable(exp.endDate)}
                                                </p>


                                                <div className="flex gap-5">
                                                    <button
                                                        className="text-blue-600 text-sm"
                                                        onClick={() => handleEditExperience(exp)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="text-blue-600 text-sm"
                                                        onClick={() => handleDeleteExperience(exp)}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>


                                            </div>


                                        ))}

                                        <div>
                                            <button onClick={addExprience} className="font-bold text-xl mt-5 mb-5">Add Experience </button>
                                        </div>

                                        {experience?.map((exp, index) => (
                                            <div key={index} className="form-container grid md:grid-cols-3 gap-4 mb-10">


                                                <div className="form-group">
                                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                        Designation
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="designation"
                                                        value={exp.designation}
                                                        onChange={(e) => handleExperienceChange(index, e)}
                                                        placeholder="Software Engineer"
                                                        className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                    />
                                                    {errors.designation && (
                                                        <p className="text-red-600 text-xs mt-1">
                                                            {errors.designation}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="form-group">
                                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                        Joining Date
                                                    </label>
                                                    <input
                                                        type="date"
                                                        max="<?= date('Y-m-d') ?>"
                                                        name="startDate"
                                                        value={exp.startDate}
                                                        onChange={(e) => handleExperienceChange(index, e)}
                                                        className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                    />
                                                    {errors.startDate && (
                                                        <p className="text-red-600 text-xs mt-1">
                                                            {errors.startDate}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="form-group">
                                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                        End Date
                                                    </label>
                                                    <input
                                                        type="date"
                                                        max="<?= date('Y-m-d') ?>"
                                                        name="endDate"
                                                        disabled={exp.isCurrent}
                                                        value={exp.endDate}
                                                        onChange={(e) => handleExperienceChange(index, e)}
                                                        className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                    />
                                                    {errors.endDate && (
                                                        <p className="text-red-600 text-xs mt-1">
                                                            {errors.endDate}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="form-group">
                                                    <input
                                                        type="checkbox"
                                                        name="isCurrent"
                                                        checked={exp.isCurrent}
                                                        onChange={(e) => handleExperienceChange(index, e)}
                                                        className="h-5 w-5 cursor-pointer"
                                                    />
                                                    <label className="text-sm font-semibold text-gray-700">
                                                        Currently working in this role
                                                    </label>
                                                </div>

                                                <div className="bg-blue-800 text-center rounded-md text-white px-3 py-2" onClick={handleExperienceSave}>
                                                    {editingExpId ? "update" : "save"}
                                                </div>

                                                {experience.length > 1 && (
                                                    <button
                                                        onClick={() => removeExperience(index)}
                                                        className="text-red-600 text-sm"
                                                    >
                                                        Remove
                                                    </button>
                                                )}
                                            </div>

                                        ))}
                                    </div>
                                </>
                            )}

                            {/* Address Information */}
                            {activeSection === "address" && (
                                <div className="form-container space-y-6 animate-fadeIn">
                                    {/* Current Address */}
                                    <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                                        <h3 className="font-bold text-lg text-blue-800 mb-4">Current Address</h3>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="form-group md:col-span-2">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Street Address
                                                </label>
                                                <input
                                                    type="text"
                                                    required
                                                    name="currentaddress"
                                                    value={formdata.current.currentaddress}
                                                    onChange={handleformchange}
                                                    placeholder="123 Main Street"
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                />
                                                {errors.currentaddress && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.currentaddress}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="form-group">
                                                <label className="font-semibold">
                                                    Country <span className="text-red-500">*</span>
                                                </label>
                                                <select
                                                    name="currentCountryId"
                                                    value={formdata.current.currentCountryId}
                                                    onChange={handleformchange}
                                                    className="w-full border-2 px-4 py-2 rounded-lg"
                                                >
                                                    <option value="">Select Country</option>
                                                    {CountryData?.data?.map(country => (
                                                        <option key={country._id} value={country._id}>
                                                            {country.countryName}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div className="form-group">
                                                <label className="font-semibold">
                                                    State <span className="text-red-500">*</span>
                                                </label>
                                                <select
                                                    name="currentStateId"
                                                    value={formdata.current.currentStateId}
                                                    onChange={handleformchange}
                                                    disabled={!formdata.current.currentCountryId}
                                                    className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                                                >
                                                    <option value="">Select State</option>
                                                    {currentStates?.map(state => (
                                                        <option key={state._id} value={state._id}>
                                                            {state.stateName}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div className="form-group">
                                                <label className="font-semibold">
                                                    City <span className="text-red-500">*</span>
                                                </label>
                                                <select
                                                    name="currenCityId"
                                                    value={formdata.current.currenCityId}
                                                    onChange={handleformchange}
                                                    disabled={!formdata.current.currentStateId}
                                                    className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                                                >
                                                    <option value="">Select City</option>
                                                    {currentCities?.map(city => (
                                                        <option key={city._id} value={city._id}>
                                                            {city.city}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div className="form-group md:col-span-2">
                                                <label className="font-semibold">
                                                    Pincode <span className="text-red-500">*</span>
                                                </label>
                                                <select
                                                    name="currentPincode"
                                                    value={formdata.current.currentPincode}
                                                    onChange={handleformchange}
                                                    disabled={!formdata.current.currenCityId}
                                                    className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                                                >
                                                    <option value="">Select Pincode</option>
                                                    {currentPincodes?.map(pincode => (
                                                        <option key={pincode._id} value={pincode._id}>
                                                            {pincode.pincode}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Same as Current Checkbox */}
                                    <div className="flex items-center gap-2 p-3 bg-amber-50 border-2 border-amber-200 rounded-lg">
                                        <input
                                            type="checkbox"
                                            id="edit-sameascurrent"
                                            name="sameascurrent"
                                            checked={formdata.sameascurrent}
                                            onChange={handleformchange}
                                            className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500"
                                        />
                                        {errors.sameascurrent && (
                                            <p className="text-red-600 text-xs mt-1">
                                                {errors.sameascurrent}
                                            </p>
                                        )}
                                        <label htmlFor="edit-sameascurrent" className="text-sm font-semibold text-gray-700 cursor-pointer">
                                            Permanent address is same as current address
                                        </label>
                                    </div>

                                    {/* Permanent Address */}
                                    {!formdata.sameascurrent && (
                                        <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
                                            <h3 className="font-bold text-lg text-green-800 mb-4">Permanent Address</h3>
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div className="form-group md:col-span-2">
                                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">Street Address</label>
                                                    <input

                                                        type="text"
                                                        name="permanentaddress"
                                                        value={formdata.permanent.permanentaddress}
                                                        onChange={handleformchange}
                                                        placeholder="456 Second Street"
                                                        className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                                    />
                                                    {errors.permanentaddress && (
                                                        <p className="text-red-600 text-xs mt-1">
                                                            {errors.permanentaddress}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="form-group">
                                                    <label className="font-semibold">
                                                        Country <span className="text-red-500">*</span>
                                                    </label>
                                                    <select
                                                        name="permanentCountryId"
                                                        value={formdata.permanent.permanentCountryId}
                                                        onChange={handleformchange}
                                                        disabled={formdata.sameascurrent}

                                                        className="w-full border-2 px-4 py-2 rounded-lg"
                                                    >
                                                        <option value="">Select Country</option>
                                                        {CountryData?.data?.map(country => (
                                                            <option key={country._id} value={country._id}>
                                                                {country.countryName}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <div className="form-group">
                                                    <label className="font-semibold">
                                                        State <span className="text-red-500">*</span>
                                                    </label>
                                                    <select
                                                        name="permanentStateId"
                                                        value={formdata.permanent.permanentStateId}
                                                        onChange={handleformchange}
                                                        disabled={formdata.sameascurrent || !formdata.permanent.permanentCountryId}
                                                        className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                                                    >
                                                        <option value="">Select State</option>
                                                        {permanentStates?.map(state => (
                                                            <option key={state._id} value={state._id}>
                                                                {state.stateName}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <div className="form-group">
                                                    <label className="font-semibold">
                                                        City <span className="text-red-500">*</span>
                                                    </label>
                                                    <select
                                                        name="permanentCityId"
                                                        value={formdata.permanent.permanentCityId}
                                                        onChange={handleformchange}
                                                        disabled={!formdata.permanent.permanentStateId}
                                                        className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                                                    >
                                                        <option value="">Select City</option>
                                                        {permanentCities?.map(city => (
                                                            <option key={city._id} value={city._id}>
                                                                {city.city}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <div className="form-group md:col-span-2">
                                                    <label className="font-semibold">
                                                        Pincode <span className="text-red-500">*</span>
                                                    </label>
                                                    <select
                                                        name="permanentPincode"
                                                        value={formdata.permanent.permanentPincode}
                                                        onChange={handleformchange}
                                                        disabled={!formdata.permanent.permanentCityId}
                                                        className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                                                    >
                                                        <option value="">Select Pincode</option>
                                                        {permanentPincodes?.map(pincode => (
                                                            <option key={pincode._id} value={pincode._id}>
                                                                {pincode.pincode}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Documents & Emergency Contact */}
                            {activeSection === "documents" && (
                                <div className="form-container space-y-6 animate-fadeIn">
                                    {/* ID Proof Section */}
                                    <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                                        <h3 className="font-bold text-lg text-blue-800 mb-4">📋 Identification Documents</h3>
                                        <div className="grid md:grid-cols-2 gap-4">

                                            <h4 className="font-semibold text-sm text-gray-700">
                                                Identification Documents
                                            </h4>

                                            <button
                                                type="button"
                                                onClick={addIdProof}
                                                className="text-green-600 hover:text-green-800 text-xl font-bold"
                                            >
                                                +
                                            </button>
                                        </div>

                                        {formdata?.idProofs?.map((proof, index) => (
                                            <div key={index} className="grid md:grid-cols-2 gap-5 mb-10 relative">

                                                <input
                                                    type="hidden"
                                                    name={`idProofs[${index}][_id]`}
                                                    value={proof._id}
                                                />
                                                {/* ID Proof Type */}
                                                <div className="form-group">
                                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                        ID Proof Type
                                                    </label>
                                                    <select
                                                        name="idprooftype"
                                                        value={proof.idprooftype}
                                                        onChange={(e) => handleIdProofChange(index, e)}
                                                        className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 bg-white"
                                                    >
                                                        <option value="">Select ID Type</option>
                                                        {HRIdProofTypeState?.data?.map((idproof) => (
                                                            <option key={idproof._id} value={idproof._id}>
                                                                {idproof.IdProofType}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                {/* ID Proof Image */}
                                                <div className="form-group">
                                                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                        ID Proof Document
                                                    </label>

                                                    {proof.existingImage && (
                                                        <img
                                                            src={`http://localhost:4200/upload/employees/${proof.existingImage}`}
                                                            className="h-20 w-20 rounded border"
                                                        />
                                                    )}

                                                    <input
                                                        type="file"
                                                        name="idproofimage"
                                                        onChange={(e) => handleIdProofChange(index, e)}
                                                        className="mt-2"
                                                    />
                                                </div>

                                                {/* Remove Button */}
                                                {formdata.idProofs.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => removeIdProof(index)}
                                                        className="absolute -top-0 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs  text-center"
                                                    >
                                                        ✕
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>

                                    {/* Emergency Contact */}
                                    <div className="bg-red-50 p-4 rounded-lg border-2 border-red-200">
                                        <h3 className="font-bold text-lg text-red-800 mb-4">🚨 Emergency Contact</h3>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Contact Name
                                                </label>
                                                <input
                                                    type="text"
                                                    name="emergencycontactname"
                                                    value={formdata.emergencycontactname}
                                                    onChange={handleformchange}
                                                    placeholder="John Doe"
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors"
                                                />
                                                {errors.emergencycontactname && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.emergencycontactname}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="form-group">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Contact Number
                                                </label>
                                                <input
                                                    type="tel"
                                                    name="emergencycontactnumber"
                                                    value={formdata.emergencycontactnumber}
                                                    onChange={handleformchange}
                                                    placeholder="+91 12345-12345"
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors"
                                                />
                                                {errors.emergencycontactnumber && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.emergencycontactnumber}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="form-group md:col-span-2">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Relationship
                                                </label>
                                                <select
                                                    name="emergencycontactrelation"
                                                    value={formdata.emergencycontactrelation}
                                                    onChange={handleformchange}
                                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors bg-white"
                                                >
                                                    <option value="">Select Relationship</option>
                                                    <option value="parent">Parent</option>
                                                    <option value="spouse">Spouse</option>
                                                    <option value="sibling">Sibling</option>
                                                    <option value="friend">Friend</option>
                                                    <option value="other">Other</option>
                                                </select>
                                                {errors.emergencycontactrelation && (
                                                    <p className="text-red-600 text-xs mt-1">
                                                        {errors.emergencycontactrelation}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer Actions */}
                        <div className="footer-actions flex justify-between items-center pt-4 border-t-2 border-gray-200">
                            <div className="text-sm text-gray-600">
                                Section {sections.findIndex(s => s.id === activeSection) + 1} of {sections.length}
                            </div>
                            <div className="flex gap-3">
                                {sections.findIndex(s => s.id === activeSection) > 0 && (
                                    <Button
                                        onClick={() => {
                                            const currentIndex = sections.findIndex(s => s.id === activeSection)
                                            setActiveSection(sections[currentIndex - 1].id)
                                        }}
                                        className="bg-gray-500 border-2 border-gray-500 px-4 py-2 text-white font-bold rounded-lg hover:bg-gray-600 transition-all"
                                    >
                                        ← Previous
                                    </Button>
                                )}

                                {sections.findIndex(s => s.id === activeSection) < sections.length - 1 ? (
                                    <Button
                                        onClick={() => {
                                            const currentIndex = sections.findIndex(s => s.id === activeSection)
                                            setActiveSection(sections[currentIndex + 1].id)
                                        }}
                                        className="bg-green-600 border-2 border-green-600 px-4 py-2 text-white font-bold rounded-lg hover:bg-green-700 transition-all"
                                    >
                                        Next →
                                    </Button>
                                ) : (
                                    <div className="flex gap-2">
                                        <Button
                                            onClick={UpdateEmployee}
                                            className="bg-green-600 border-2 border-green-600 px-6 py-2 text-white font-bold rounded-lg hover:bg-green-700 transition-all shadow-md"
                                        >
                                            ✓ Update Employee
                                        </Button>
                                        <DialogClose asChild>
                                            <Button className="bg-gray-500 border-2 border-gray-500 px-4 py-2 text-white font-bold rounded-lg hover:bg-gray-600 transition-all">
                                                Cancel
                                            </Button>
                                        </DialogClose>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div >
    )
}


export const DeleteEmployeeDialogBox = ({ EmployeeID, icon, buttonClass }) => {
    const dispatch = useDispatch()
    const HREmployeesState = useSelector((state) => state.HREmployeesPageReducer)

    const FetchEmployeeData = (EmID) => {
        const employee = HREmployeesState.data.find((item) => item._id === EmID)
        return employee
    }

    const employeeData = FetchEmployeeData(EmployeeID)

    const DeleteEmployee = (EMID) => {
        dispatch(HandleDeleteHREmployees({ apiroute: `DELETE.${EMID}` }))
    }

    return (
        <div className="delete-employee-dialog-container">
            <Dialog>
                <DialogTrigger className={`btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors ${buttonClass || "border-blue-800 text-blue-800 hover:bg-blue-800 hover:text-white"}`}>
                    {icon || "Delete"}
                </DialogTrigger>
                <DialogContent className="max-w-[315px] sm:max-w-[500px]">
                    <div className="delete-confirmation-container p-2">

                        {/* Employee Info Card */}
                        <div className="employee-info-card bg-gray-50 border-2 border-gray-200 rounded-lg p-2 mb-6">
                            <div className="flex items-center gap-3">
                                <div className="avatar bg-gradient-to-br from-red-600 to-red-800 rounded-full w-14 h-14 flex items-center justify-center text-white font-bold text-xl shadow-md">
                                    {employeeData ? `${employeeData.firstname.slice(0, 1).toUpperCase()}${employeeData.lastname.slice(0, 1).toUpperCase()}` : "?"}
                                </div>
                                <div className="employee-details flex-1">
                                    <h3 className="font-bold text-lg text-gray-800">
                                        {employeeData ? `${employeeData.firstname} ${employeeData.lastname}` : "Employee"}
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        {employeeData?.designation || "Employee"}
                                        {employeeData?.department && ` • ${employeeData.department.name}`}
                                    </p>
                                    <p className="text-sm text-gray-500">{employeeData?.email || ""}</p>
                                </div>
                            </div>
                        </div>

                        {/* Confirmation Question */}
                        <div className="confirmation-question text-center mb-6 px-10">
                            <p className="text-[20px] font-semibold text-gray-800">
                                Are you absolutely sure you want to delete this employee?
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="action-buttons flex gap-3 justify-center">
                            <DialogClose asChild>
                                <Button className="flex-1 bg-gray-500 border-2 border-gray-500 px-6 py-3 text-white font-bold rounded-lg hover:bg-gray-600 transition-all shadow-md">

                                    Cancel
                                </Button>
                            </DialogClose>
                            <DialogClose asChild>
                                <Button
                                    className="flex-1 bg-red-600 border-2 border-red-600 px-6 py-3 text-white font-bold rounded-lg hover:bg-red-700 transition-all shadow-md hover:shadow-lg"
                                    onClick={() => DeleteEmployee(EmployeeID)}
                                >
                                    Yes, Delete
                                </Button>
                            </DialogClose>
                        </div>

                        {/* Additional Note */}
                        <p className="text-xs text-gray-500 text-center mt-4">
                            This action will be logged for audit purposes
                        </p>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}


export const PermissionDialogBox = ({ EmployeeID, icon, buttonClass }) => {

    const [permissionComponents, setPermissionComponents] = useState([]);
    const [selectedPermissions, setSelectedPermissions] = useState([]);
    const [open, setOpen] = useState(false)


    const permissionData = useSelector((state) => state.EmpPermisiionReduceer)
    const dispatch = useDispatch()

    console.log("permission", permissionData)

    useEffect(() => {

        return () => {
            if (open) {
                dispatch(HandleGetHREmpPermission({ apiroute: "GETALL" }))
            }
        }
    }, [dispatch, open])

    const handlePermissionChange = (slug) => {
        setSelectedPermissions((prev) =>
            prev.includes(slug)
                ? prev.filter((p) => p !== slug)
                : [...prev, slug]
        );
    };



    return (
        <div className="permission-employee-dialog-container">
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger >
                    {icon || "permission"}
                </DialogTrigger>

                <DialogContent>
                    <div>User Permission</div>

                    {permissionData?.data?.map((component) => (
                        <div key={component._id} className="border rounded-md p-4 mb-4">

                            {/* GROUP */}
                            <h3 className="font-bold text-lg mb-2">
                                {component.groupName}
                            </h3>

                            {/* COMPONENT */}
                            <h4 className="font-semibold mb-2">
                                {component.permissionComponentName}
                            </h4>

                            {/* ACTIONS */}
                            <div className="grid grid-cols-2 gap-3">
                                {component.childActions.map((action) => {
                                    const slug = `${component.permissionComponentSlug}.${action.actionSlug}`;

                                    return (
                                        <label key={slug} className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                checked={selectedPermissions.includes(slug)}
                                                onChange={() => handlePermissionChange(slug)}
                                            />
                                            {action.action}
                                        </label>
                                    );
                                })}
                            </div>
                        </div>
                    ))}

                </DialogContent>
            </Dialog>
        </div>
    )
}



























export const CreateDepartmentDialogBox = ({ themeColor = "blue" }) => {
    const { toast } = useToast()
    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)
    const [formdata, setformdata] = useState({
        name: "",
        description: ""
    })

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const handleformchange = (event) => {
        const { name, value } = event.target
        setformdata(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const CreateDepartment = () => {
        if (formdata.name.trim().length === 0 || formdata.description.trim().length === 0) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "All fields are required to create a department",
            })
            return
        }

        dispatch(HandlePostHRDepartments({ apiroute: "CREATE", data: formdata }))
        setformdata({
            name: "",
            description: ""
        })
        setOpen(false)
    }

    const handleCancel = () => {
        setformdata({
            name: "",
            description: ""
        })
        setOpen(false)
    }

    const isFormValid = formdata.name.trim().length > 0 && formdata.description.trim().length > 0

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className={`bg-gradient-to-r ${currentGradient} px-4 py-2 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all`}>
                + Create Department
            </DialogTrigger>
            <DialogContent className="max-w-[95vw] sm:max-w-[500px]">
                <div className="space-y-5">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-blue-800">
                            Create New Department
                        </DialogTitle>
                        <DialogDescription>
                            Add a new department to your organization
                        </DialogDescription>
                    </DialogHeader>

                    {!isFormValid && (
                        <div className="bg-amber-50 border-l-4 mb-3 border-amber-400 p-3 rounded-lg text-sm text-amber-800">
                            Please fill in all required fields
                        </div>
                    )}

                    <div className="flex flex-col gap-4">
                        {/* Department Name */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Department Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formdata.name}
                                onChange={handleformchange}
                                placeholder="e.g. Engineering"
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Description <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                name="description"
                                value={formdata.description}
                                onChange={handleformchange}
                                placeholder="Describe the department's role..."
                                rows="4"
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none disabled:bg-gray-100 resize-none"
                            ></textarea>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Button variant="outline" onClick={handleCancel} className="flex-1">
                            Cancel
                        </Button>
                        <Button
                            onClick={CreateDepartment}
                            disabled={!isFormValid}
                            className="flex-1 bg-blue-700 text-white hover:bg-blue-800"
                        >
                            Create Department
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export const CreateCountryDialogBox = ({ themeColor = "blue" }) => {

    const { toast } = useToast()
    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const [formdata, setformdata] = useState({
        countryName: "",
        countryCode: "",
        status: "active",
    })

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const handleformchange = (e) => {
        const { name, value } = e.target
        setformdata(prev => ({
            ...prev,
            [name]: value
        }))
    }


    const CreateCountry = () => {
        if (!isFormValid) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "All fields are required to create a country",
            })
            return
        }

        dispatch(
            HandlePostHRCountry({
                apiroute: "CREATE",
                data: formdata,
            })
        )

        setformdata({
            countryName: "",
            countryCode: "",
            status: "active",
        })
        setOpen(false)
    }


    const handleCancel = () => {
        setformdata({
            countryName: "",
            countryCode: "",
            status: "active",
        })
        setOpen(false)
    }

    const isFormValid =
        formdata.countryName.trim() !== "" &&
        formdata.countryCode.trim() !== ""


    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className={`bg-gradient-to-r ${currentGradient} px-4 py-2 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all`}>
                + Create Country
            </DialogTrigger>
            <DialogContent className="max-w-[95vw] sm:max-w-[500px]">
                <div className="space-y-5">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-blue-800">
                            Create New Country
                        </DialogTitle>
                        <DialogDescription>
                            Add a new country to your organization
                        </DialogDescription>
                    </DialogHeader>

                    {!isFormValid && (
                        <div className="bg-amber-50 border-l-4 mb-3 border-amber-400 p-3 rounded-lg text-sm text-amber-800">
                            Please fill in all required fields
                        </div>
                    )}

                    <div className="flex flex-col gap-4">
                        {/* Country Name */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Country Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="countryName"
                                value={formdata.countryName}
                                onChange={handleformchange}
                                placeholder="e.g. India"
                                maxLength={50}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            />
                        </div>

                        {/* Country Code */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Country Code <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                name="countryCode"
                                value={formdata.countryCode}
                                onChange={handleformchange}
                                placeholder="e.g. 91"
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Status <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="status"
                                value={formdata.status}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none bg-white"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Button variant="outline" onClick={handleCancel} className="flex-1">
                            Cancel
                        </Button>
                        <Button
                            onClick={CreateCountry}
                            disabled={!isFormValid}
                            className="flex-1 bg-blue-700 text-white hover:bg-blue-800"
                        >
                            Create Country
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}


export const CreateTimeZoneDialogBox = ({ themeColor = "blue" }) => {

    const { toast } = useToast()
    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const [formdata, setformdata] = useState({
        timezoneTitle: "",
        status: "active",
    })

    const handleformchange = (e) => {
        const { name, value } = e.target
        setformdata(prev => ({
            ...prev,
            [name]: value
        }))
    }


    const CreateTimezone = () => {
        if (!isFormValid) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "All fields are required to create a Timezone",
            })
            return
        }

        dispatch(
            HandlePostHRTimezone({
                apiroute: "CREATE",
                data: formdata,
            })
        )

        setformdata({
            timezoneTitle: "",
            status: "active",
        })
        setOpen(false)
    }


    const handleCancel = () => {
        setformdata({
            timezoneTitle: "",
            status: "active",
        })
        setOpen(false)
    }

    const isFormValid =
        formdata.timezoneTitle.trim() !== ""


    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className={`bg-gradient-to-r ${currentGradient} px-4 py-2 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all`}>
                + Create Timezone
            </DialogTrigger>
            <DialogContent className="max-w-[95vw] sm:max-w-[500px]">
                <div className="space-y-5">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-blue-800">
                            Create New Timezone
                        </DialogTitle>
                        <DialogDescription>
                            Add a new timezone to your organization
                        </DialogDescription>
                    </DialogHeader>

                    {!isFormValid && (
                        <div className="bg-amber-50 border-l-4 mb-3 border-amber-400 p-3 rounded-lg text-sm text-amber-800">
                            Please fill in all required fields
                        </div>
                    )}

                    <div className="flex flex-col gap-4">
                        {/* Timezone Title */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Timezone Title <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="timezoneTitle"
                                value={formdata.timezoneTitle}
                                onChange={handleformchange}
                                maxLength={50}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Timezone Status <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="status"
                                value={formdata.status}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none bg-white"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Button variant="outline" onClick={handleCancel} className="flex-1">
                            Cancel
                        </Button>
                        <Button
                            onClick={CreateTimezone}
                            disabled={!isFormValid}
                            className="flex-1 bg-blue-700 text-white hover:bg-blue-800"
                        >
                            Create Timezone
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export const CreateJobTypeDialogBox = ({ themeColor = "blue" }) => {

    const { toast } = useToast()
    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const [formdata, setformdata] = useState({
        jobTypeTitle: "",
        status: "active",
    })

    const handleformchange = (e) => {
        const { name, value } = e.target
        setformdata(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const CreateJobType = () => {
        if (!isFormValid) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "All fields are required to create a Job Type",
            })
            return
        }

        dispatch(
            HandlePostHRJobType({
                apiroute: "CREATE",
                data: formdata,
            })
        )

        setformdata({
            jobTypeTitle: "",
            status: "active",
        })
        setOpen(false)
    }

    const handleCancel = () => {
        setformdata({
            jobTypeTitle: "",
            status: "active",
        })
        setOpen(false)
    }

    const isFormValid =
        formdata.jobTypeTitle.trim() !== ""

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className={`bg-gradient-to-r ${currentGradient} px-4 py-2 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all`}>
                + Create Job Type
            </DialogTrigger>

            <DialogContent className="max-w-[95vw] sm:max-w-[500px]">
                <div className="space-y-5">

                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-blue-800">
                            Create New Job Type
                        </DialogTitle>
                        <DialogDescription>
                            Add a new job type to your organization
                        </DialogDescription>
                    </DialogHeader>

                    {!isFormValid && (
                        <div className="bg-amber-50 border-l-4 mb-3 border-amber-400 p-3 rounded-lg text-sm text-amber-800">
                            Please fill in all required fields
                        </div>
                    )}

                    <div className="flex flex-col gap-4">
                        {/* Job Type Title */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Job Type Title <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="jobTypeTitle"
                                value={formdata.jobTypeTitle}
                                onChange={handleformchange}
                                maxLength={50}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Job Type Status <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="status"
                                value={formdata.status}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none bg-white"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3">
                        <Button
                            variant="outline"
                            onClick={handleCancel}
                            className="flex-1"
                        >
                            Cancel
                        </Button>

                        <Button
                            onClick={CreateJobType}
                            disabled={!isFormValid}
                            className="flex-1 bg-blue-700 text-white hover:bg-blue-800"
                        >
                            Create Job Type
                        </Button>
                    </div>

                </div>
            </DialogContent>
        </Dialog>
    )
}

export const CreateLeaveBalanceDialogBox = ({ themeColor = "blue" }) => {

    const { toast } = useToast()
    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue
    const LeaveTypeState = useSelector((state) => state.HRLeaveTypePageReducer);

    const [leaveBalance, setLeaveBalance] = useState({})
    const [year, setYear] = useState("")

    const handleBalanceChange = (leaveId, value) => {
        setLeaveBalance((prev) => ({
            ...prev,
            [leaveId]: Number(value)
        }));
    };

    useEffect(() => {
        dispatch(HandleGetHRLeaveType({ apiroute: "GETALL" }))
    }, [dispatch])


    const handleSubmit = (e) => {
        e.preventDefault();

        if (!isFormValid) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "All fields are required",
            });
            return;
        }

        const leaveBalancesArray = LeaveTypeState?.data?.map((leave) => ({
            leaveId: leave._id,
            balance: leaveBalance[leave._id] || 0
        }));

        const payload = {
            year: Number(year),
            leaveBalances: leaveBalancesArray
        };

        dispatch(
            HandlePostHRLeaveBalance({
                apiroute: "CREATE",
                data: payload,
            })
        );

        setLeaveBalance({});
        setYear("");
        setOpen(false);
    };

    const isFormValid =
        year.trim() !== "" &&
        LeaveTypeState?.data?.every(
            (leave) => leaveBalance[leave._id] !== undefined
        );

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className={`bg-gradient-to-r ${currentGradient} px-4 py-2 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all`}>
                + Create Leave balance
            </DialogTrigger>

            <DialogContent className="max-w-[95vw] sm:max-w-[500px]">
                <div className="space-y-5">

                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-blue-800">
                            Create Leave balance
                        </DialogTitle>

                    </DialogHeader>

                    <form onSubmit={handleSubmit}>

                        <select className="mb-3" value={year} onChange={(e) => setYear(e.target.value)}>
                            <option value="">Select Year</option>
                            <option value={new Date().getFullYear()}>{new Date().getFullYear()}</option>
                            <option value={new Date().getFullYear() + 1}>{new Date().getFullYear() + 1}</option>
                        </select>

                        {
                            LeaveTypeState?.data?.map((leave) => (
                                <div key={leave._id} className="mb-3">
                                    <p>{leave.leaveTypeName}</p>

                                    <input
                                        type="number"
                                        className="border-2 border-gray-500 px-2 py-1"
                                        value={leaveBalance[leave._id] || ""}
                                        onChange={(e) =>
                                            handleBalanceChange(
                                                leave._id,
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>
                            ))
                        }

                        <div className="flex justify-end gap-3 pt-6 border-t-2 border-gray-200 mt-6">
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                className="px-6 py-2.5 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2.5 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors shadow-md"
                            >
                                Submit Request
                            </button>
                        </div>
                    </form>

                </div>
            </DialogContent>
        </Dialog>
    )
}


export const CreateIdProofTypeDialogBox = ({ themeColor = "blue" }) => {

    const { toast } = useToast();
    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const [formdata, setformdata] = useState({
        IdProofType: "",
        status: "active",
    });

    const handleformchange = (e) => {
        const { name, value } = e.target;
        setformdata((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const isFormValid = formdata.IdProofType.trim() !== "";

    const CreateIdProofType = () => {
        if (!isFormValid) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "All fields are required to create ID Proof Type",
            });
            return;
        }

        dispatch(
            HandlePostHRIdProofType({
                apiroute: "CREATE",
                data: formdata,
            })
        );

        setformdata({
            IdProofType: "",
            status: "active",
        });
        setOpen(false);
    };

    const handleCancel = () => {
        setformdata({
            IdProofType: "",
            status: "active",
        });
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className={`bg-gradient-to-r ${currentGradient} px-4 py-2 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all`}>
                + Create ID Proof Type
            </DialogTrigger>

            <DialogContent className="max-w-[95vw] sm:max-w-[500px]">
                <div className="space-y-5">

                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-blue-800">
                            Create New ID Proof Type
                        </DialogTitle>
                        <DialogDescription>
                            Add a new ID Proof Type to your organization
                        </DialogDescription>
                    </DialogHeader>

                    {!isFormValid && (
                        <div className="bg-amber-50 border-l-4 border-amber-400 p-3 rounded-lg text-sm text-amber-800">
                            Please fill in all required fields
                        </div>
                    )}

                    {/* ID Proof Type */}
                    <div>
                        <label className="font-semibold block mb-1">
                            ID Proof Type <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="IdProofType"
                            value={formdata.IdProofType}
                            onChange={handleformchange}
                            maxLength={50}
                            className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                        />
                    </div>

                    {/* Status */}
                    <div>
                        <label className="font-semibold block mb-1">
                            Status <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="status"
                            value={formdata.status}
                            onChange={handleformchange}
                            className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none bg-white"
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3">
                        <Button variant="outline" onClick={handleCancel} className="flex-1">
                            Cancel
                        </Button>
                        <Button
                            onClick={CreateIdProofType}
                            disabled={!isFormValid}
                            className="flex-1 bg-blue-700 text-white hover:bg-blue-800"
                        >
                            Create ID Proof Type
                        </Button>
                    </div>

                </div>
            </DialogContent>
        </Dialog>
    );
};


export const CreateStateDialogBox = ({ themeColor = "blue" }) => {

    const { toast } = useToast()
    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const CountryData = useSelector((state) => state.HRCountryPageReducer)

    const [formdata, setformdata] = useState({
        stateName: "",
        stateCode: "",
        countryId: "",
        status: "active",
    })

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const handleformchange = (e) => {
        const { name, value } = e.target
        setformdata(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const CreateState = () => {
        if (!isFormValid) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "All fields are required to create a Job Type",
            })
            return
        }

        dispatch(
            HandlePostHRState({
                apiroute: "CREATE",
                data: formdata,
            })
        )

        setformdata({
            stateName: "",
            stateCode: "",
            countryId: "",
            status: "active",
        })
        setOpen(false)
    }

    const handleCancel = () => {
        setformdata({
            stateName: "",
            stateCode: "",
            countryId: "",
            status: "active",
        })
        setOpen(false)
    }

    useEffect(() => {
        dispatch(HandleGetHRCountry({ apiroute: "GETALL" }))
    }, [])


    const isFormValid =
        formdata.stateName.trim() !== "" &&
        formdata.countryId.trim() !== ""


    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className={`bg-gradient-to-r ${currentGradient} px-4 py-2 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all`}>
                + Create State
            </DialogTrigger>

            <DialogContent className="max-w-[95vw] sm:max-w-[600px]">
                <div className="space-y-5">

                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-blue-800">
                            Create New State
                        </DialogTitle>
                        <DialogDescription>
                            Add a new state to your organization
                        </DialogDescription>
                    </DialogHeader>

                    {!isFormValid && (
                        <div className="bg-amber-50 border-l-4 mb-3 border-amber-400 p-3 rounded-lg text-sm text-amber-800">
                            Please fill in all required fields
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Country */}
                        <div className="md:col-span-2">
                            <label className="font-semibold block mb-1">
                                Country <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="countryId"
                                value={formdata.countryId}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none bg-white"
                            >
                                <option value="">Select Country</option>
                                {CountryData?.data?.map((country) => (
                                    <option value={country._id}>{country.countryName}</option>
                                ))}
                            </select>
                        </div>


                        {/* State Name */}
                        <div>
                            <label className="font-semibold block mb-1">
                                State Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="stateName"
                                value={formdata.stateName}
                                onChange={handleformchange}
                                maxLength={50}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            />
                        </div>

                        {/* State Code */}
                        <div>
                            <label className="font-semibold block mb-1">
                                State Code
                            </label>
                            <input
                                type="number"
                                name="stateCode"
                                value={formdata.stateCode}
                                onChange={handleformchange}
                                maxLength={50}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            />
                        </div>

                        {/* Status */}
                        <div className="md:col-span-2">
                            <label className="font-semibold block mb-1">
                                State Status <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="status"
                                value={formdata.status}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none bg-white"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>


                    <div className="flex gap-3">
                        <Button variant="outline" onClick={handleCancel} className="flex-1">
                            Cancel
                        </Button>
                        <Button
                            onClick={CreateState}
                            disabled={!isFormValid}
                            className={`flex-1 ${!isFormValid ? 'bg-gray-300' : 'bg-blue-700 hover:bg-blue-800'} text-white`}
                        >
                            Create State
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export const CreateCityDialogBox = ({ themeColor = "blue" }) => {

    const { toast } = useToast()
    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const CountryData = useSelector((state) => state.HRCountryPageReducer)
    const StateData = useSelector((state) => state.HRStatePageReducer)

    const [formdata, setformdata] = useState({
        countryId: "",
        stateId: "",
        city: "",
        status: "active",
    })

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const handleformchange = (e) => {
        const { name, value } = e.target

        if (name === "countryId") {
            setformdata(prev => ({
                ...prev,
                countryId: value,
                stateId: "",
            }))
            return
        }

        setformdata(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const CreateCity = () => {
        if (!isFormValid) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "All fields are required to create a City",
            })
            return
        }

        dispatch(
            HandlePostHRcity({
                apiroute: "CREATE",
                data: {
                    city: formdata.city,
                    stateId: formdata.stateId,
                    countryId: formdata.countryId,
                    status: formdata.status,
                },
            })
        )

        setformdata({
            countryId: "",
            stateId: "",
            city: "",
            status: "active",
        })
        setOpen(false)
    }

    const handleCancel = () => {
        setformdata({
            countryId: "",
            stateId: "",
            city: "",
            status: "active",
        })
        setOpen(false)
    }


    useEffect(() => {
        if (formdata.countryId) {
            dispatch(HandleGetHRStateByCountry({ apiroute: "GETBYCOUNTRY", query: { countryId: formdata.countryId } }));
        }
    }, [formdata.countryId])

    const filteredStates = StateData?.stateByCountry?.filter(
        (state) => state.countryId?._id === formdata.countryId
    )

    const isFormValid =
        formdata.countryId &&
        formdata.stateId &&
        formdata.city.trim() !== ""


    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className={`bg-gradient-to-r ${currentGradient} px-4 py-2 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all`}>
                + Create City
            </DialogTrigger>

            <DialogContent className="max-w-[95vw] sm:max-w-[600px]">
                <div className="space-y-5">

                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-blue-800">
                            Create New City
                        </DialogTitle>
                        <DialogDescription>
                            Add a new city to your organization
                        </DialogDescription>
                    </DialogHeader>

                    {!isFormValid && (
                        <div className="bg-amber-50 border-l-4 mb-3 border-amber-400 p-3 rounded-lg text-sm text-amber-800">
                            Please fill in all required fields
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Country */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Country <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="countryId"
                                value={formdata.countryId}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none bg-white"
                            >
                                <option value="">Select Country</option>
                                {CountryData?.data?.map(country => (
                                    <option key={country._id} value={country._id}>
                                        {country.countryName}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* State */}
                        <div>
                            <label className="font-semibold block mb-1">
                                State <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="stateId"
                                value={formdata.stateId}
                                onChange={handleformchange}
                                disabled={!formdata.countryId}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none disabled:bg-gray-100 bg-white"
                            >
                                <option value="">Select State</option>
                                {filteredStates?.map(state => (
                                    <option key={state._id} value={state._id}>
                                        {state.stateName}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* City */}
                        <div>
                            <label className="font-semibold block mb-1">
                                City Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="city"
                                value={formdata.city}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Status
                            </label>
                            <select
                                name="status"
                                value={formdata.status}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none bg-white"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>


                    <div className="flex gap-3">
                        <Button variant="outline" onClick={handleCancel} className="flex-1">
                            Cancel
                        </Button>
                        <Button
                            onClick={CreateCity}
                            disabled={!isFormValid}
                            className="flex-1 bg-blue-700 text-white hover:bg-blue-800"
                        >
                            Create City
                        </Button>
                    </div>

                </div>
            </DialogContent>
        </Dialog>
    )
}


export const CreateLocationDialogBox = ({ themeColor = "blue" }) => {

    const { toast } = useToast()
    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const CountryData = useSelector((state) => state.HRCountryPageReducer)
    const StateData = useSelector((state) => state.HRStatePageReducer)
    const cityData = useSelector((state) => state.HRCityPageReducer)
    const PincodeData = useSelector((state) => state.HRPincodePageReducer)

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const [formdata, setformdata] = useState({
        countryId: "",
        stateId: "",
        cityId: "",
        pincodeId: "",
        status: "active",
    })

    const handleformchange = (e) => {
        const { name, value } = e.target

        if (name === "countryId") {
            setformdata(prev => ({
                ...prev,
                countryId: value,
                stateId: "",
                cityId: "",
                pincodeId: "",
            }))
            return
        }

        if (name === "stateId") {
            setformdata(prev => ({
                ...prev,
                stateId: value,
                cityId: "",
                pincodeId: "",
            }))
            return
        }

        if (name === "cityId") {
            setformdata(prev => ({
                ...prev,
                cityId: value,
                pincodeId: "",
            }))
            return
        }

        setformdata(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const CreateLocation = () => {
        if (!isFormValid) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "All fields are required to create a Location",
            })
            return
        }

        dispatch(
            HandlePostHRLocation({
                apiroute: "CREATE",
                data: {
                    pincodeId: formdata.pincodeId,
                    cityId: formdata.cityId,
                    stateId: formdata.stateId,
                    countryId: formdata.countryId,
                    status: formdata.status,
                },
            })
        )

        setformdata({
            countryId: "",
            stateId: "",
            cityId: "",
            pincodeId: "",
            status: "active",
        })
        setOpen(false)
    }

    const handleCancel = () => {
        setformdata({
            countryId: "",
            stateId: "",
            cityId: "",
            pincodeId: "",
            status: "active",
        })
        setOpen(false)
    }


    useEffect(() => {
        if (formdata.countryId) {
            dispatch(HandleGetHRStateByCountry({ apiroute: "GETBYCOUNTRY", query: { countryId: formdata.countryId } }));
        }
    }, [formdata.countryId])

    useEffect(() => {
        if (formdata.stateId) {
            dispatch(HandleGetHRCityByState({ apiroute: "GETCITYBYSTATE", query: { stateId: formdata.stateId } }));
        }
    }, [formdata.stateId])

    useEffect(() => {
        if (formdata.cityId) {
            dispatch(HandleGetHRPincodeBycity({ apiroute: "GETPINCODEBYCITY", query: { cityId: formdata.cityId } }));
        }
    }, [formdata.cityId])


    const isFormValid =
        formdata.countryId &&
        formdata.stateId &&
        formdata.cityId &&
        formdata.pincodeId




    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className={`bg-gradient-to-r ${currentGradient} px-4 py-2 text-white font-semibold rounded-lg`}>
                + Create Location
            </DialogTrigger>

            <DialogContent className="max-w-[95vw] sm:max-w-[700px]">
                <div className="space-y-5">

                    <h2 className="text-2xl font-bold text-blue-800">
                        Create New Location
                    </h2>

                    {!isFormValid && (
                        <div className="bg-amber-50 border-l-4 mb-3 border-amber-400 p-3 rounded-lg text-sm text-amber-800">
                            Please fill in all required fields
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">

                        {/* Country */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Country <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="countryId"
                                value={formdata.countryId}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            >
                                <option value="">Select Country</option>
                                {CountryData?.data?.map(country => (
                                    <option key={country._id} value={country._id}>
                                        {country.countryName}
                                    </option>
                                ))}
                            </select>
                        </div>



                        {/* State */}
                        <div>
                            <label className="font-semibold block mb-1">
                                State <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="stateId"
                                value={formdata.stateId}
                                onChange={handleformchange}
                                disabled={!formdata.countryId}
                                className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            >
                                <option value="">Select State</option>
                                {StateData?.stateByCountry?.map(state => (
                                    <option key={state._id} value={state._id}>
                                        {state.stateName}
                                    </option>
                                ))}
                            </select>
                        </div>


                        {/* City */}
                        <div>
                            <label className="font-semibold block mb-1">
                                City <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="cityId"
                                value={formdata.cityId}
                                onChange={handleformchange}
                                disabled={!formdata.stateId}
                                className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            >
                                <option value="">Select City</option>
                                {cityData?.cityBystate?.map(city => (
                                    <option key={city._id} value={city._id}>
                                        {city.city}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Pincode */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Pincode <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="pincodeId"
                                value={formdata.pincodeId}
                                onChange={handleformchange}
                                disabled={!formdata.cityId}
                                className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            >
                                <option value="">Select Pincode</option>
                                {PincodeData?.PincodeByCity?.map(pincode => (
                                    <option key={pincode._id} value={pincode._id}>
                                        {pincode.pincode}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Status */}
                    <div className="md:col-span-2">
                        <label className="font-semibold block mb-1">
                            Status <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="status"
                            value={formdata.status}
                            onChange={handleformchange}
                            className="w-full border-2 px-4 py-2 rounded-lg"
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>





                    <div className="flex gap-3">
                        <Button variant="outline" onClick={handleCancel} className="flex-1">
                            Cancel
                        </Button>
                        <Button
                            onClick={CreateLocation}
                            disabled={!isFormValid}
                            className="flex-1 bg-blue-700 text-white"
                        >
                            Create Location
                        </Button>
                    </div>

                </div >
            </DialogContent >
        </Dialog >
    )
}




export const CreateHolidayDialogBox = ({ themeColor = "blue" }) => {
    const { toast } = useToast();
    const dispatch = useDispatch();

    const [open, setOpen] = useState(false);

    const countryData = useSelector((state) => state.HRCountryPageReducer);
    const stateData = useSelector((state) => state.HRStatePageReducer);

    const HRLocationState = useSelector((state) => state.HRLocationPageReducer);

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const uniqueCountries = [];

    HRLocationState?.data?.forEach(item => {
        if (!item.countryId) return;

        const alreadyExist = uniqueCountries.find(
            c => c._id === item.countryId._id
        );

        if (!alreadyExist) {
            uniqueCountries.push(item.countryId);
        }
    });


    const [formdata, setformdata] = useState({
        countryId: "",
        stateId: "",
        holidayName: "",
        date: "",
        status: "active",
    });

    const handleformchange = (e) => {
        const { name, value } = e.target;

        if (name === "countryId") {
            setformdata((prev) => ({
                ...prev,
                countryId: value,
                stateId: "",
            }));
            return;
        }

        setformdata((prev) => ({ ...prev, [name]: value }));
    };

    const isFormValid =
        formdata.countryId &&
        formdata.stateId &&
        formdata.holidayName.trim() !== "" &&
        formdata.date !== "";

    const CreateHoliday = () => {
        if (!isFormValid) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "All fields are required to create a holiday",
            });
            return;
        }

        dispatch(
            HandlePostHRHoliday({
                apiroute: "CREATE",
                data: {
                    holidayName: formdata.holidayName.trim(),
                    date: formdata.date,
                    stateId: formdata.stateId,
                    countryId: formdata.countryId,
                    status: formdata.status,
                },
            })
        );

        setformdata({
            countryId: "",
            stateId: "",
            holidayName: "",
            date: "",
            status: "active",
        });
        setOpen(false);
    };

    const handleCancel = () => {
        setformdata({
            countryId: "",
            stateId: "",
            holidayName: "",
            date: "",
            status: "active",
        });
        setOpen(false);
    };

    useEffect(() => {
        dispatch(HandleGetHRLocation({ apiroute: "GETALL" }));
    }, [dispatch]);


    // useEffect(() => {
    //     if (formdata.countryId) {
    //         dispatch(HandleGetHRStateByCountry({ apiroute: "GETBYCOUNTRY", query: { countryId: formdata.countryId } }));
    //     }
    // }, [formdata.countryId])


    const filteredStates = HRLocationState?.data?.filter(
        (state) => state.countryId?._id === formdata.countryId

    )

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className={`bg-gradient-to-r ${currentGradient} px-4 py-2 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all`}>
                + Create Holiday
            </DialogTrigger>

            <DialogContent className="max-w-[95vw] sm:max-w-2xl">
                <div className="space-y-5">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-blue-800">
                            Create New Holiday
                        </DialogTitle>
                        <DialogDescription>
                            Add a new holiday to your organization
                        </DialogDescription>
                    </DialogHeader>

                    {!isFormValid && (
                        <div className="bg-amber-50 border-l-4 border-amber-400 mb-3 p-3 rounded-lg text-sm text-amber-800">
                            Please fill in all required fields
                        </div>
                    )}

                    <div className="grid gap-4 md:grid-cols-2">
                        {/* Holiday Name */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Holiday Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="holidayName"
                                value={formdata.holidayName}
                                onChange={handleformchange}
                                placeholder="e.g. Diwali"
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            />
                        </div>

                        {/* Date */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Date <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                name="date"
                                value={formdata.date}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            />
                        </div>

                        {/* Country */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Country <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="countryId"
                                value={formdata.countryId}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none bg-white"
                            >
                                <option value="">Select Country</option>
                                {uniqueCountries.map((country) => (
                                    <option key={country._id} value={country._id}>
                                        {country.countryName}
                                    </option>
                                ))}

                            </select>
                        </div>

                        {/* State */}
                        <div>
                            <label className="font-semibold block mb-1">
                                State <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="stateId"
                                value={formdata.stateId}
                                onChange={handleformchange}
                                disabled={!formdata.countryId}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none disabled:bg-gray-100 bg-white"
                            >
                                <option value="">Select State</option>
                                {filteredStates?.map((state) => (
                                    <option key={state.stateId?._id} value={state.stateId?._id}>
                                        {state?.stateId?.stateName}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Status */}
                        <div className="md:col-span-2">
                            <label className="font-semibold block mb-1">Status</label>
                            <select
                                name="status"
                                value={formdata.status}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none bg-white"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Button variant="outline" onClick={handleCancel} className="flex-1">
                            Cancel
                        </Button>
                        <Button
                            onClick={CreateHoliday}
                            disabled={!isFormValid}
                            className="flex-1 bg-blue-700 text-white hover:bg-blue-800"
                        >
                            Create Holiday
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export const CreateUserTypeDialogBox = ({ themeColor = "blue" }) => {
    const { toast } = useToast();
    const dispatch = useDispatch();

    const [open, setOpen] = useState(false);

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const [formdata, setFormdata] = useState({
        name: "",
        slug: "",
        status: "active",
    });

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormdata((prev) => ({ ...prev, [name]: value }));
    };

    const isFormValid = formdata.name.trim() !== "";

    const createUserType = () => {
        if (!isFormValid) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "User type name is required",
            });
            return;
        }

        dispatch(
            HandlePostHRUserType({
                apiroute: "CREATE",
                data: {
                    name: formdata.name.trim(),
                    slug: formdata.slug.trim(),
                    status: formdata.status,
                },
            })
        );

        setFormdata({
            name: "",
            slug: "",

            status: "active",
        });
        setOpen(false);
    };

    const handleCancel = () => {
        setFormdata({
            name: "",
            slug: "",

            status: "active",
        });
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className={`bg-gradient-to-r ${currentGradient} px-4 py-2 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all`}>
                + Create User Type
            </DialogTrigger>

            <DialogContent className="max-w-[95vw] sm:max-w-[450px]">
                <div className="space-y-5">
                    <h2 className="text-2xl font-bold text-blue-800">
                        Create New User Type
                    </h2>

                    {!isFormValid && (
                        <div className="bg-amber-50 border-l-4 border-amber-400 p-3 rounded-lg text-sm text-amber-800">
                            Please fill in required field
                        </div>
                    )}

                    {/* User Type Name */}
                    <div>
                        <label className="font-semibold">
                            User Type Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formdata.name}
                            onChange={handleFormChange}
                            placeholder="e.g. Employee / HR / Admin"
                            className="w-full border-2 px-4 py-2 rounded-lg"
                        />
                    </div>

                    <div>
                        <label className="font-semibold">
                            User Type Slug <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="slug"
                            value={formdata.slug}
                            onChange={handleFormChange}
                            placeholder="e.g. EMP / HR / Admin"
                            className="w-full border-2 px-4 py-2 rounded-lg"
                        />
                    </div>

                    {/* Status */}
                    <div>
                        <label className="font-semibold">Status</label>
                        <select
                            name="status"
                            value={formdata.status}
                            onChange={handleFormChange}
                            className="w-full border-2 px-4 py-2 rounded-lg"
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3">
                        <Button
                            variant="outline"
                            onClick={handleCancel}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={createUserType}
                            disabled={!isFormValid}
                            className="flex-1 bg-blue-700 text-white"
                        >
                            Create User Type
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};


export const CreatePincodeDialogBox = ({ themeColor = "blue" }) => {

    const { toast } = useToast();
    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);

    const CountryData = useSelector((state) => state.HRCountryPageReducer);
    const StateData = useSelector((state) => state.HRStatePageReducer);
    const CityData = useSelector((state) => state.HRCityPageReducer);

    const [formdata, setformdata] = useState({
        countryId: "",
        stateId: "",
        cityId: "",
        pincode: "",
        status: "active",
    });

    const gradientStyles = {
        blue: "from-blue-800 to-blue-600",
        indigo: "from-indigo-800 to-indigo-600",
        purple: "from-purple-800 to-purple-600",
        green: "from-green-800 to-green-600",
        red: "from-red-800 to-red-600",
        yellow: "from-yellow-800 to-yellow-600",
        pink: "from-pink-800 to-pink-600",
    };

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const handleformchange = (e) => {
        const { name, value } = e.target;

        if (name === "countryId") {
            setformdata(prev => ({
                ...prev,
                countryId: value,
                stateId: "",
                cityId: "",
            }));
            return;
        }

        if (name === "pincode") {
            const onlyDigits = value.replace(/\D/g, "");
            if (onlyDigits.length > 6) return;

            setformdata(prev => ({
                ...prev,
                [name]: onlyDigits
            }));
            return;
        }

        if (name === "stateId") {
            setformdata(prev => ({
                ...prev,
                stateId: value,
                cityId: "",
            }));
            return;
        }

        setformdata(prev => ({
            ...prev,
            [name]: value,
        }));
    };


    const CreatePincode = () => {
        if (!isFormValid) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "All fields are required to create a Pincode",
            });
            return;
        }

        dispatch(
            HandlePostHRpincode({
                apiroute: "CREATE",
                data: {
                    pincode: formdata.pincode,
                    cityId: formdata.cityId,
                    status: formdata.status,
                    stateId: formdata.stateId,
                    countryId: formdata.countryId,
                },
            })
        );

        resetForm();
        setOpen(false);
    };

    const resetForm = () => {
        setformdata({
            countryId: "",
            stateId: "",
            cityId: "",
            pincode: "",
            status: "active",
        });
    };

    const handleCancel = () => {
        resetForm();
        setOpen(false);
    };



    useEffect(() => {
        if (formdata.countryId) {
            dispatch(HandleGetHRStateByCountry({ apiroute: "GETBYCOUNTRY", query: { countryId: formdata.countryId } }));
        }
    }, [formdata.countryId])


    useEffect(() => {
        if (formdata.stateId) {
            dispatch(HandleGetHRCityByState({ apiroute: "GETCITYBYSTATE", query: { stateId: formdata.stateId } }));
        }
    }, [formdata.stateId])



    const isFormValid =
        formdata.countryId &&
        formdata.stateId &&
        formdata.cityId &&
        formdata.pincode.trim() !== "";


    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className={`bg-gradient-to-r ${currentGradient} px-4 py-2 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all`}>
                + Create Pincode
            </DialogTrigger>

            <DialogContent className="max-w-[95vw] sm:max-w-2xl">
                <div className="space-y-5">

                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-blue-800">
                            Create New Pincode
                        </DialogTitle>
                        <DialogDescription>
                            Add a new pincode to your organization
                        </DialogDescription>
                    </DialogHeader>

                    {!isFormValid && (
                        <div className="bg-amber-50 border-l-4 mb-3 border-amber-400 p-3 rounded-lg text-sm text-amber-800">
                            Please fill in all required fields
                        </div>
                    )}

                    <div className="grid gap-4 md:grid-cols-2">
                        {/* Country */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Country <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="countryId"
                                value={formdata.countryId}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none bg-white"
                            >
                                <option value="">Select Country</option>
                                {CountryData?.data?.map(country => (
                                    <option key={country._id} value={country._id}>
                                        {country.countryName}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* State */}
                        <div>
                            <label className="font-semibold block mb-1">
                                State <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="stateId"
                                value={formdata.stateId}
                                onChange={handleformchange}
                                disabled={!formdata.countryId}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none disabled:bg-gray-100 bg-white"
                            >
                                <option value="">Select State</option>
                                {StateData?.stateByCountry?.filter((state) => state.countryId?._id === formdata.countryId).map(state => (
                                    <option key={state._id} value={state._id}>
                                        {state.stateName}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* City */}
                        <div>
                            <label className="font-semibold block mb-1">
                                City <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="cityId"
                                value={formdata.cityId}
                                onChange={handleformchange}
                                disabled={!formdata.stateId}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none disabled:bg-gray-100 bg-white"
                            >
                                <option value="">Select City</option>
                                {CityData?.cityBystate?.filter((city) => city.stateId?._id === formdata.stateId).map(city => (
                                    <option key={city._id} value={city._id}>
                                        {city.city}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Pincode */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Pincode <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="pincode"
                                value={formdata.pincode}
                                onChange={handleformchange}
                                placeholder="e.g. 110001"
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            />
                        </div>

                        {/* Status */}
                        <div className="md:col-span-2">
                            <label className="font-semibold block mb-1">
                                Status
                            </label>
                            <select
                                name="status"
                                value={formdata.status}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none bg-white"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>


                    <div className="flex gap-3">
                        <Button variant="outline" onClick={handleCancel} className="flex-1">
                            Cancel
                        </Button>
                        <Button
                            onClick={CreatePincode}
                            disabled={!isFormValid}
                            className="flex-1 bg-blue-700 text-white hover:bg-blue-800"
                        >
                            Create Pincode
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
};




export const CreateLeaveTypeDialogBox = ({ themeColor = "blue" }) => {

    const { toast } = useToast()
    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const [formdata, setformdata] = useState({
        leaveTypeName: "",
        leaveTypeDescription: "",
        status: "active",
    })

    const handleformchange = (e) => {
        const { name, value } = e.target
        setformdata(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const CreateLeaveType = () => {
        if (!isFormValid) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "All fields are required to create a Leave Type",
            })
            return
        }

        dispatch(
            HandlePostHRLeaveType({
                apiroute: "CREATE",
                data: formdata,
            })
        )

        setformdata({
            leaveTypeName: "",
            leaveTypeDescription: "",
            status: "active",
        })
        setOpen(false)
    }

    const handleCancel = () => {
        setformdata({
            leaveTypeName: "",
            leaveTypeDescription: "",
            status: "active",
        })
        setOpen(false)
    }

    const isFormValid =
        formdata.leaveTypeName.trim() !== "" &&
        formdata.leaveTypeDescription.trim() !== ""

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className={`bg-gradient-to-r ${currentGradient} px-4 py-2 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all`}>
                + Create Leave Type
            </DialogTrigger>

            <DialogContent className="max-w-[95vw] sm:max-w-[500px]">
                <div className="space-y-5">

                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-blue-800">
                            Create New Leave Type
                        </DialogTitle>
                        <DialogDescription>
                            Add a new leave type to your organization
                        </DialogDescription>
                    </DialogHeader>

                    {!isFormValid && (
                        <div className="bg-amber-50 border-l-4 mb-3 border-amber-400 p-3 rounded-lg text-sm text-amber-800">
                            Please fill in all required fields
                        </div>
                    )}

                    <div className="flex flex-col gap-4">
                        {/* Leave Type Name */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Leave Type Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="leaveTypeName"
                                value={formdata.leaveTypeName}
                                onChange={handleformchange}
                                maxLength={50}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                            />
                        </div>

                        {/* Leave Type Description */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Leave Type Description <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                name="leaveTypeDescription"
                                value={formdata.leaveTypeDescription}
                                onChange={handleformchange}
                                maxLength={150}
                                rows={3}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none resize-none"
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label className="font-semibold block mb-1">
                                Leave Type Status <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="status"
                                value={formdata.status}
                                onChange={handleformchange}
                                className="w-full border-2 px-4 py-2 rounded-lg focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none bg-white"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3">
                        <Button variant="outline" onClick={handleCancel} className="flex-1">
                            Cancel
                        </Button>
                        <Button
                            onClick={CreateLeaveType}
                            disabled={!isFormValid}
                            className="flex-1 bg-blue-700 text-white hover:bg-blue-800"
                        >
                            Create Leave Type
                        </Button>
                    </div>

                </div>
            </DialogContent>
        </Dialog>
    )
}



export const EmployeesIDSDialogBox = ({ DepartmentID }) => {
    const EmployeesIDState = useSelector((state) => state.EMployeesIDReducer)
    const dispatch = useDispatch()
    const [SelectedEmployeesData, Set_selectedEmployeesData] = useState({
        departmentID: DepartmentID,
        employeeIDArray: [],
    })

    const SelectEmployees = (EMID) => {
        if (SelectedEmployeesData.employeeIDArray.includes(EMID)) {
            Set_selectedEmployeesData({ ...SelectedEmployeesData, employeeIDArray: SelectedEmployeesData.employeeIDArray.filter((item) => item !== EMID) })
        }
        else if (!SelectedEmployeesData.employeeIDArray.includes(EMID)) {
            Set_selectedEmployeesData({ ...SelectedEmployeesData }, SelectedEmployeesData.employeeIDArray.push(EMID))
        }
    }

    const ClearSelectedEmployeesData = () => {
        Set_selectedEmployeesData({
            departmentID: DepartmentID,
            employeeIDArray: []
        })
    }

    const SetEmployees = () => {
        dispatch(HandlePatchHRDepartments({ apiroute: "UPDATE", data: SelectedEmployeesData }))
        ClearSelectedEmployeesData()
    }

    console.log(SelectedEmployeesData)

    useEffect(() => {
        Set_selectedEmployeesData(
            {
                departmentID: DepartmentID,
                employeeIDArray: [],
            }
        )
    }, [DepartmentID])

    return (
        <div className="employeeIDs-box-container">
            <Dialog>
                <DialogTrigger className="px-4 py-2 font-bold m-2 bg-blue-600 text-white border-2 border-blue-600 rounded-lg hover:bg-white hover:text-blue-700 min-[250px]:text-xs md:text-sm lg:text-lg" onClick={() => dispatch(fetchEmployeesIDs({ apiroute: "GETALL" }))}>Add Employees</DialogTrigger>
                <DialogContent className="max-w-[315px] lg:max-w-[35vw] 2xl:max-w-[30vw]">
                    {EmployeesIDState.isLoading ? <Loading height={"h-auto"} /> : <div className="employeeID-checkbox-container flex flex-col gap-4">
                        <div>
                            <h1 className="font-bold text-2xl">Select Employees</h1>
                        </div>
                        <div className="employeeID-checkbox-group">
                            <Command className="rounded-lg border shadow-md w-full">
                                <CommandInput placeholder="Type a Employee Name..." />
                                <CommandList>
                                    <CommandEmpty>No results found.</CommandEmpty>
                                    <CommandGroup heading="All Employees">
                                        {EmployeesIDState.data ? EmployeesIDState.data.map((item, index) => <CommandItem key={index}>
                                            <div className="employeeID-checkbox flex justify-center items-center gap-2">
                                                <input type="checkbox" id={`EmployeeID-${index + 1}`} className="border-2 border-gray-700 w-4 h-4" onClick={() => SelectEmployees(item._id)} checked={SelectedEmployeesData.employeeIDArray.includes(item._id)} disabled={item.department ? true : false} />
                                                <label htmlFor={`EmployeeID-${index + 1}`} className="text-lg">{`${item.firstname} ${item.lastname}`} <span className="text-xs mx-0.5 overflow-hidden text-ellipsis">{item.department ? `(${item.department.name})` : null}</span> </label>
                                            </div>
                                        </CommandItem>) : null}
                                    </CommandGroup>
                                </CommandList>
                            </Command>
                        </div>
                        <div className="employeeID-checkbox-button-group flex justify-center items-center gap-2">
                            <Button className="btn-sm btn-blue-700 text-md border-2 bg-blue-700 border-blue-700 px-2 py-1 rounded-lg hover:bg-white hover:text-blue-700" onClick={() => SetEmployees()}>Add</Button>
                            <DialogClose asChild>
                                <Button className="btn-sm btn-blue-700 text-md border-2 bg-blue-700 border-blue-700 px-2 py-1 rounded-lg hover:bg-white hover:text-blue-700" onClick={() => ClearSelectedEmployeesData()}>Cancel</Button>
                            </DialogClose>
                        </div>
                    </div>}

                </DialogContent>
            </Dialog>
        </div>
    )
}

export const RemoveEmployeeFromDepartmentDialogBox = ({ DepartmentName, DepartmentID, EmployeeID }) => {
    const dispatch = useDispatch()


    const RemoveEmployee = (EMID) => {
        dispatch(HandleDeleteHRDepartments({ apiroute: "DELETE", data: { departmentID: DepartmentID, employeeIDArray: [EMID], action: "delete-employee" } }))
    }

    return (
        <div className="remove-employee">
            <Dialog>
                <DialogTrigger className="btn-sm btn-blue-700 text-md border-2 border-blue-800 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md hover:bg-blue-800 hover:text-white">Remove</DialogTrigger>
                <DialogContent className="max-w-[315px] lg:max-w-[35vw] 2xl:max-w-[30vw]">
                    <div className="flex flex-col justify-center items-center gap-4">
                        <p className="text-lg font-bold min-[250px]:text-center">{`Are you sure you want to remove this employee from ${DepartmentName} department ?`}</p>
                        <div className="delete-employee-button-group flex gap-2">
                            <DialogClose asChild>
                                <Button className="btn-sm btn-blue-700 text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md bg-red-700 border-red-700 hover:bg-transparent hover:text-red-700" onClick={() => RemoveEmployee(EmployeeID)}>Remove</Button>
                            </DialogClose>
                            <DialogClose asChild>
                                <Button className="btn-sm btn-blue-700 text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md bg-green-700 border-green-700 hover:bg-transparent hover:text-green-700">Cancel</Button>
                            </DialogClose>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}