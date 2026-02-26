
import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { HandleGetHREmpPermission, HandleGetHRIndividualEmpPermission, HandlePostHREmpPermission } from '../../../redux/Thunks/EmployeePermisionThunk';
import { useNavigate, useOutletContext, useParams } from 'react-router-dom';
import { UserCog, Plus, Pencil, Eye, Trash2, CheckSquare, Square, ChevronDown, ChevronUp, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { gradientStyles } from "../../../utils/themeStyles";

function PermissionPage() {

    const { themeColor = "blue" } = useOutletContext() || {}
    const [selectedPermissions, setSelectedPermissions] = useState([]);
    const [open, setOpen] = useState(false)
    const [collapsedGroups, setCollapsedGroups] = useState({});
    const [infoModal, setInfoModal] = useState({ isOpen: false, title: "", description: "" });
    const navigate = useNavigate()

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue;

    const StandardActions = [
        { label: "Add", icon: Plus, keywords: ["create", "add", "insert"], description: "Allows users to create new records in this module." },
        { label: "Edit", icon: Pencil, keywords: ["update", "edit", "modify"], description: "Allows users to modify existing records in this module." },
        { label: "View", icon: Eye, keywords: ["read", "view", "get"], description: "Allows users to view records in this module." },
        { label: "Delete", icon: Trash2, keywords: ["delete", "remove"], description: "Allows users to delete records in this module." }
    ];

    const permissionData = useSelector((state) => state.EmpPermisiionReduceer)
    const dispatch = useDispatch()


    const { id } = useParams()

    const headerColorClasses = {
        red: "text-red-600 bg-red-500/10",
        orange: "text-orange-600 bg-orange-500/10",
        yellow: "text-yellow-600 bg-yellow-500/10",
        green: "text-green-600 bg-green-500/10",
        blue: "text-blue-600 bg-blue-500/10",
        indigo: "text-indigo-600 bg-indigo-500/10",
        violet: "text-violet-600 bg-violet-500/10",
    }
    const selectedHeaderColor = headerColorClasses[themeColor] || headerColorClasses.blue
    const [headerTextColor, headerBgColor] = selectedHeaderColor.split(" ")

    const themeButtonStyles = {
        red: "bg-red-600 hover:bg-red-700",
        orange: "bg-orange-600 hover:bg-orange-700",
        yellow: "bg-yellow-600 hover:bg-yellow-700",
        green: "bg-green-600 hover:bg-green-700",
        blue: "bg-blue-700 hover:bg-blue-800",
        indigo: "bg-indigo-600 hover:bg-indigo-700",
        violet: "bg-violet-600 hover:bg-violet-700",
    }
    const currentThemeButton = themeButtonStyles[themeColor] || themeButtonStyles.blue


    useEffect(() => {
        dispatch(HandleGetHREmpPermission({ apiroute: "GETALL" }))
        dispatch(HandleGetHRIndividualEmpPermission({ apiroute: `GET_PERMISSION.${id}` }))
    }, [])


    useEffect(() => {
        if (permissionData?.EmpPermission?.length) {
            setSelectedPermissions(permissionData.EmpPermission);
        }
    }, [permissionData]);




    const handlePermissionChange = (slug) => {
        setSelectedPermissions((prev) =>
            prev.includes(slug)
                ? prev.filter((p) => p !== slug)
                : [...prev, slug]
        );
    };

    const toggleGroup = (groupName) => {
        setCollapsedGroups(prev => {
            const isMaster = groupName.toLowerCase().includes("master");
            const isCollapsed = prev[groupName] !== undefined ? prev[groupName] : isMaster;
            return {
                ...prev,
                [groupName]: !isCollapsed
            };
        });
    };


    const handleSubmit = async () => {
        if (selectedPermissions.length === 0) {
            alert("Please select at least one permission");
            return;
        }

        dispatch(HandlePostHREmpPermission({ apiroute: `GIVE_PERMISSION.${id}`, data: selectedPermissions }))

        navigate('/HR/employees')

    };

    const groupedData = {};

    permissionData?.data?.forEach((item) => {
        if (!groupedData[item.groupName]) {
            groupedData[item.groupName] = [];
        }

        groupedData[item.groupName].push(item);
    });



    return (

        <div className="permission-employee-dialog-container w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%] overflow-y-auto p-0">

            {/* Header matches Dashboard style */}
            {/* Sticky Header with Title and Save Button */}
            <div className={`sticky top-0 z-10 flex justify-between items-center bg-white/95 backdrop-blur-sm p-2 rounded-lg shadow-sm border-b mb-4`}>
                <div className="flex items-center gap-3">
                    <div className={`p-2 ${headerBgColor} rounded-lg`}>
                        <UserCog className={`w-5 h-5 ${headerTextColor}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">User Permission</h1>
                </div>
                <Button
                    onClick={handleSubmit}
                    className={`bg-gradient-to-r ${currentGradient} text-white font-[600] px-6 shadow-md transition-all hover:shadow-lg rounded-lg`}
                >
                    Save Permissions
                </Button>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-3'>
                {Object.keys(groupedData).map((groupName) => {
                    const isMaster = groupName.toLowerCase().includes("master");
                    const isCollapsed = collapsedGroups[groupName] !== undefined ? collapsedGroups[groupName] : isMaster;

                    return (
                        <div key={groupName} className={`bg-white p-3 rounded-lg border shadow-sm ${isMaster ? 'lg:col-span-2' : ''}`}>

                            {/* GROUP NAME – ek bar */}
                            <div
                                className={`flex justify-between items-center mb-4 border-b pb-2 ${isMaster ? 'cursor-pointer hover:bg-slate-50 transition-colors rounded-t-lg px-2 -mx-2 pt-2' : ''}`}
                                onClick={() => isMaster && toggleGroup(groupName)}
                            >
                                <h2 className="text-lg font-bold text-slate-700">
                                    {groupName}
                                </h2>
                                {isMaster && (
                                    isCollapsed
                                        ? <ChevronDown className="w-5 h-5 text-slate-500" />
                                        : <ChevronUp className="w-5 h-5 text-slate-500" />
                                )}
                            </div>

                            {/* COMPONENTS WRAPPER */}
                            {(!isMaster || !isCollapsed) && (
                                <div className={isMaster ? "grid grid-cols-1 md:grid-cols-2 gap-3" : "flex flex-col gap-4"}>
                                    {groupedData[groupName].map((component) => (
                                        <div key={component._id} className="p-2 rounded-md bg-slate-50 border border-slate-100">

                                            {(() => {
                                                const redundantKeywords = ["Attendance", "Audit", "Employee", "Expenses", "Leave", "Payroll", "Payslips", "Policy", "Policies", "Reports", "Statutory", "Tax"];
                                                // Always show title for Master group, otherwise hide if it matches redundant keywords
                                                const isMaster = groupName.toLowerCase().includes("master");
                                                const isRedundant = redundantKeywords.some(keyword => component.permissionComponentName.includes(keyword));

                                                if (isMaster || !isRedundant) {
                                                    return (
                                                        <h4 className="font-semibold mb-3 text-slate-800">
                                                            {component.permissionComponentName}
                                                        </h4>
                                                    );
                                                }
                                                return null;
                                            })()}

                                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                                {StandardActions.map((stdAction) => {
                                                    // Find matching action from the component's available actions
                                                    const matchingAction = component.childActions.find(act =>
                                                        stdAction.keywords.some(keyword =>
                                                            act.action.toLowerCase().includes(keyword) ||
                                                            act.actionSlug.toLowerCase().includes(keyword)
                                                        )
                                                    );

                                                    const isAvailable = !!matchingAction;
                                                    const slug = matchingAction ? matchingAction.actionSlug : null;
                                                    const isChecked = slug ? selectedPermissions.includes(slug) : false;

                                                    return (
                                                        <div
                                                            key={stdAction.label}
                                                            className={`flex flex-col justify-between gap-2 p-3 rounded-lg border transition-all ${isAvailable
                                                                ? "border-slate-200"
                                                                : "opacity-50 cursor-not-allowed border-slate-100 bg-slate-50"
                                                                } ${isChecked ? `border border-${themeColor}-500 bg-${themeColor}-50` : ""}`}
                                                        >
                                                            {/* Top Row: Icon and Checkbox */}
                                                            <div className="flex justify-between w-full items-center">
                                                                <stdAction.icon className={`w-5 h-5 ${isChecked ? `text-${themeColor}-600` : "text-slate-500"}`} />
                                                                <div
                                                                    onClick={() => isAvailable && slug && handlePermissionChange(slug)}
                                                                    className={`cursor-pointer transition-colors ${!isAvailable && "pointer-events-none"}`}
                                                                >
                                                                    {isAvailable && (
                                                                        isChecked ? (
                                                                            <CheckSquare className={`w-5 h-5 text-${themeColor}-600`} />
                                                                        ) : (
                                                                            <Square className="w-5 h-5 text-slate-300 hover:text-slate-400" />
                                                                        )
                                                                    )}
                                                                </div>
                                                            </div>

                                                            {/* Second Row: Label and Info Icon */}
                                                            <div className="flex justify-between w-full items-center mt-1">
                                                                <span
                                                                    onClick={() => isAvailable && slug && handlePermissionChange(slug)}
                                                                    className={`text-xs font-medium cursor-pointer select-none ${isChecked ? `text-${themeColor}-700` : "text-slate-600"}`}
                                                                >
                                                                    {stdAction.label}
                                                                </span>
                                                                {isAvailable && (
                                                                    <Info
                                                                        className="w-4 h-4 text-slate-400 hover:text-blue-600 cursor-pointer"
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            setInfoModal({
                                                                                isOpen: true,
                                                                                title: `${stdAction.label} Permission`,
                                                                                description: stdAction.description
                                                                            });
                                                                        }}
                                                                    />
                                                                )}
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>

                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <Dialog open={infoModal.isOpen} onOpenChange={(val) => setInfoModal(prev => ({ ...prev, isOpen: val }))}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{infoModal.title}</DialogTitle>
                        <DialogDescription>
                            {infoModal.description}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-end mt-4">
                        <Button
                            onClick={() => setInfoModal(prev => ({ ...prev, isOpen: false }))}
                            className={`bg-gradient-to-r ${currentGradient} text-white`}
                        >
                            Close
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>





        </div>
    )
}

export default PermissionPage
