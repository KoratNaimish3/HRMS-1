import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Umbrella, Scale, Stethoscope, Plane, BookOpen } from "lucide-react"
import { useEffect, useState } from "react";
import { HandleGetHRActiveLeaveType } from "../../../../redux/Thunks/HRLeaveTypePageThunk";
import { useDispatch } from "react-redux";

export const LeaveTypesTab = () => {
    const dispatch = useDispatch();
    const [leaveTypeList, setLeaveTypeList] = useState([]);

    useEffect(() => {
        let cancelled = false;

        const fetchLeaveTypes = async () => {
            try {
                const result = await dispatch(
                    HandleGetHRActiveLeaveType({
                        apiroute: "GETACTIVE"
                    })
                ).unwrap();

                if (cancelled) return;

                if (result?.success && Array.isArray(result.data)) {
                    const mappedLeaveTypes = result.data.map((leaveType) => ({
                        type: leaveType.leaveTypeName || "",
                        description: leaveType.leaveTypeDescription || ""
                    }));

                    setLeaveTypeList(mappedLeaveTypes);
                } else {
                    setLeaveTypeList([]);
                }

            } catch (error) {
                if (!cancelled) {
                    console.error("Error fetching leave types:", error);
                    setLeaveTypeList([]);
                }
            }
        };

        fetchLeaveTypes();

        return () => {
            cancelled = true;
        };

    }, [dispatch]);

    return (
        <div className="leave-types-content">
            <div className="mb-6">
                <h2 className="text-[18px] font-bold text-gray-800 flex items-start gap-2">
                    <Umbrella className="w-5 h-5 text-blue-700" />
                    Leave Types
                </h2>
            </div>

            {/* Leave Types Cards */}
            <div className="space-y-6">
                {leaveTypeList.length > 0 ? (
                    leaveTypeList.map((leave) => {
                        const Icon = leave.icon
                        return (
                            <Card key={leave.type} className="hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <div className="flex items-center gap-4">
                                        <CardTitle className="text-xl font-bold text-gray-800">
                                            {leave.type}
                                        </CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-600 leading-relaxed text-justify">
                                        {leave.description}
                                    </p>
                                </CardContent>
                            </Card>
                        )
                    })
                ) : (
                    <div className="text-center py-8 text-gray-500">
                        <p>No leave types available</p>
                    </div>
                )}
            </div>
        </div>
    )
}
