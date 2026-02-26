import { Card } from "@/components/ui/card"
import { Calendar } from "lucide-react"
import { ReusableTable } from "../ReusableTable"
import { useEffect, useState } from "react";
import { HandleGetCurrentYearHolidays } from "../../../../redux/Thunks/HRHolidayPageThunk";
import { useDispatch } from "react-redux";
import { getUserSession } from "../../../../utils/userStorage";
import { themeStyles } from "../../../../utils/themeStyles"

export const HolidayCalendarTab = () => {
    const dispatch = useDispatch();
    const [holidays, setHolidays] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const columns = [
        {
            accessorKey: "day",
            header: "Days",
            meta: { headerAlign: "left" },
        },
        {
            accessorKey: "date",
            header: "Date",
            meta: { headerAlign: "left" },
        },
        {
            accessorKey: "country",
            header: "Country (Holiday Location)",
            meta: { headerAlign: "left" },
        },
        {
            accessorKey: "state",
            header: "State (Holiday Location)",
            meta: { headerAlign: "left" },
        }
    ];

    // Format date to MM/DD/YYYY
    const formatDate = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return "";
        const month = date.getMonth() + 1;
        const day = date.getDate();
        const year = date.getFullYear();
        return `${month}/${day}/${year}`;
    };

    useEffect(() => {
        let cancelled = false;

        const fetchHolidays = async () => {
            try {
                setIsLoading(true);

                // Get current user's country and state (HR) from localStorage session
                const session = getUserSession();
                const currentCountryId = session?.currentCountryId;
                const currentStateId = session?.currentStateId;

                // Build query object
                const query = {};
                if (currentCountryId) query.countryId = currentCountryId;
                if (currentStateId) query.stateId = currentStateId;

                const result = await dispatch(
                    HandleGetCurrentYearHolidays({
                        apiroute: "GETCURRENTYEARHOLIDAYS",
                        query: Object.keys(query).length > 0 ? query : undefined
                    })
                ).unwrap();

                if (cancelled) return;

                if (result?.success && Array.isArray(result.data)) {
                    const mappedHolidays = result.data.map((holiday) => ({
                        id: holiday._id || holiday.id,
                        day: holiday.holidayName || "",
                        date: formatDate(holiday.date),
                        country: holiday.countryId?.countryName || "N/A",
                        state: holiday.stateId?.stateName || "N/A",
                        rawDate: holiday.date
                    }));

                    setHolidays(mappedHolidays);
                } else {
                    setHolidays([]);
                }

            } catch (error) {
                if (!cancelled) {
                    console.error("Error fetching holidays:", error);
                    setHolidays([]);
                }
            } finally {
                if (!cancelled) {
                    setIsLoading(false);
                }
            }
        };

        fetchHolidays();

        return () => {
            cancelled = true;
        };

    }, [dispatch]);


    return (
        <div className="holiday-calendar-content">
            <div className="mb-6">
                <h2 className="text-[18px] font-bold text-gray-800 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-blue-700" />
                    Holidays List
                </h2>
            </div>

            {/* Holidays Table */}
            {isLoading ? (
                <Card className="overflow-hidden">
                    <div className="text-center py-8 text-gray-500">
                        Loading holidays...
                    </div>
                </Card>
            ) : (
                <ReusableTable data={holidays} columns={columns} />
            )}

            {/* Summary */}
            <div className="mt-4 text-sm text-gray-600">
                Total Holidays: <span className="font-bold text-blue-700">{holidays.length}</span>
            </div>
        </div>
    )
}
