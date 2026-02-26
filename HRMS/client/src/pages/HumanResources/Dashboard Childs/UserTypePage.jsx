import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom"
import { CreateUserTypeDialogBox } from "../../../components/common/Dashboard/dialogboxes";
import { Loading } from "../../../components/common/loading.jsx";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";

import { UserTypeTable } from "../../../components/common/Dashboard/UserTypeTable.jsx";
import { useToast } from "../../../hooks/use-toast.js";
import { clearToast } from "../../../redux/Slices/HRUserTypeSlice.js";
import { HandleGetHRUserType } from "../../../redux/Thunks/HRUserTypeThunk.js";
import { themeStyles } from "../../../utils/themeStyles.js"


export const UserTypePage = () => {

    const { themeColor = "blue" } = useOutletContext() || {}

    const dispatch = useDispatch();
    const { toast } = useToast();

    const HRUserTypeState = useSelector(
        (state) => state.HRUserTypePageReducer
    );

    const [globalFilter, setGlobalFilter] = useState("");

    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [sortBy, setSortBy] = useState("createdAt");
    const [sortOrder, setSortOrder] = useState("desc");

    const currentTheme = themeStyles[themeColor] || themeStyles.blue

    const handleSortChange = (filed) => {
        if (filed === sortBy) {
            setSortOrder(prev => (prev === "asc" ? "desc" : "asc"))
        } else {
            setSortBy(filed)
            setSortOrder("asc")
        }
    }


    useEffect(() => {
        if (HRUserTypeState.fetchData) {
            dispatch(HandleGetHRUserType({ apiroute: "GETALL" }));
        }
    }, [HRUserTypeState.fetchData, dispatch]);


    useEffect(() => {
        dispatch(
            HandleGetHRUserType({
                apiroute: "GETALL",
                query: {
                    page,
                    limit,
                    search: globalFilter,
                    sortBy,
                    sortOrder,
                },
            })
        );
    }, [page, globalFilter, sortBy, sortOrder]);

    const handlePageChange = (newPage) => {
        setPage(newPage);
    };

    useEffect(() => {
        if (HRUserTypeState.success.status) {
            toast({
                title: "Success",
                description: HRUserTypeState.success.message,
                className:
                    "border border-green-500 bg-green-50 text-green-800",
            });

            dispatch(clearToast());
        }

        if (HRUserTypeState.error.status) {
            toast({
                variant: "destructive",
                title: "Error",
                description: HRUserTypeState.error.message,
            });

            dispatch(clearToast());
        }
    }, [
        HRUserTypeState.success.status,
        HRUserTypeState.error.status,
        dispatch,
        toast,
    ]);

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

    return (
        <div className="department-page-content w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%]">

            {/* Header */}
            <div className="departments-heading flex justify-between items-center md:pe-5">
                <div className="flex items-center gap-3 mt-3">
                    <div className={`p-2 ${headerBgColor} rounded-lg`}>
                        <Users className={`w-5 h-5 ${headerTextColor}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">User Type</h1>
                </div>

                <CreateUserTypeDialogBox themeColor={themeColor} />
            </div>

            {/* Search Bar */}
            <div className="search-filter-bar flex flex-col md:flex-row gap-4 md:pe-5">
                <div className="search-container flex-1">
                    <Input
                        type="text"
                        placeholder="Search by User Type"
                        value={globalFilter}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        className={`border-2 ${currentTheme.input} w-full h-full rounded-md px-3 focus:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-none`}
                    />
                </div>

                {globalFilter && (
                    <Button
                        variant="outline"
                        onClick={() => setGlobalFilter("")}
                        className="border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white"
                    >
                        Clear Search
                    </Button>
                )}
            </div>

            {/* User Type Table */}
            <div className="departments-data overflow-auto md:pe-5">
                <UserTypeTable
                    data={HRUserTypeState.data}
                    pagination={HRUserTypeState.pagination}
                    onPageChange={handlePageChange}
                    onSortChange={handleSortChange}
                    sortBy={sortBy}
                    sortOrder={sortOrder}
                    themeColor={themeColor}
                />
            </div>
        </div>
    );
};
