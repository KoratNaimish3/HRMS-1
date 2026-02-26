import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { HandleDeleteHRLeaveBalance, HandlePatchHRLeaveBalance } from "../../../redux/Thunks/HRLeaveBalanceThunk"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

import { useToast } from "../../../hooks/use-toast.js"

export const EditLeaveBalanceDialogBox = ({
    leaveBalanceID,
    icon,
    buttonClass
}) => {

    const dispatch = useDispatch()
    const LeaveBalanceState = useSelector(
        (state) => state.HRLeaveBalanceReduceer
    )

    const balanceData = LeaveBalanceState?.data?.find(
        lb => lb._id === leaveBalanceID
    )

    const [open, setOpen] = useState(false)
    const [year, setYear] = useState("")
    const [leaveBalances, setLeaveBalances] = useState({})
    
    const LeaveTypeState = useSelector(
        (state) => state.HRLeaveTypePageReducer
    );

    const { toast } = useToast();

    const getLeaveName = (id) => {
        const found = LeaveTypeState?.data?.find(l => l._id === id);
        return found?.leaveTypeName || "Unknown";
    };

    const isValid =
        year &&
        Object.values(leaveBalances).every(val => val !== undefined && val !== null);

    useEffect(() => {
        if (balanceData) {
            setYear(balanceData.year)
            const obj = {}
            balanceData.leaveBalances.forEach(lb => {
                obj[lb.leaveId] = lb.balance
            })
            setLeaveBalances(obj)
        }
    }, [balanceData, leaveBalanceID])

    const UpdateLeaveBalance = () => {

        if (!isValid) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "All fields are required",
            });
            return;
        }

        const formattedBalances = Object.keys(leaveBalances).map(key => ({
            leaveId: key,
            balance: Number(leaveBalances[key])
        }));

        dispatch(
            HandlePatchHRLeaveBalance({
                apiroute: `UPDATE.${leaveBalanceID}`,
                data: {
                    year: Number(year),
                    leaveBalances: formattedBalances
                }
            })
        );

        setOpen(false);
    };

    if (!balanceData) return null

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    size="sm"
                    variant="outline"
                    className={buttonClass}
                >
                    {icon}
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-[520px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-indigo-800">
                        Edit Leave Balance
                    </DialogTitle>
                </DialogHeader>

                <input
                    type="number"
                    value={year}
                    readOnly
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full border-2 px-4 py-2 rounded-lg"
                />

                <div className="space-y-3 mt-4">
                    {Object.keys(leaveBalances).map(id => (
                        <div key={id}>
                            <label className="font-semibold">
                                {getLeaveName(id)}
                            </label>

                            <input
                                type="number"
                                value={leaveBalances[id]}
                                onChange={(e) =>
                                    setLeaveBalances(prev => ({
                                        ...prev,
                                        [id]: Number(e.target.value)
                                    }))
                                }
                                className="w-full border-2 px-3 py-2 rounded-lg"
                            />
                        </div>
                    ))}
                </div>

                <div className="flex justify-end gap-3 mt-5">
                    <Button variant="outline" onClick={() => setOpen(false)}>
                        Cancel
                    </Button>
                    <Button
                        onClick={UpdateLeaveBalance}
                        className="bg-indigo-600 text-white"
                    >
                        Update
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export const DeleteLeaveBalanceDialogBox = ({
    leaveBalanceID,
    year,
    icon,
    buttonClass
}) => {

    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const isValid = !!leaveBalanceID;

    const { toast } = useToast();
    
    const DeleteLeaveBalance = async () => {

        if (!isValid) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Invalid Leave Balance ID",
            });
            return;
        }

        try {
            setLoading(true);

            await dispatch(
                HandleDeleteHRLeaveBalance({
                    apiroute: `DELETE.${leaveBalanceID}`
                })
            );

            toast({
                title: "Success",
                description: `Leave balance for year ${year} deleted`,
            });

            setOpen(false);

        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to delete leave balance",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    size="sm"
                    variant="outline"
                    className={buttonClass}
                >
                    {icon}
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-[400px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-red-700">
                        Delete Leave Balance
                    </DialogTitle>
                    <DialogDescription>
                        This action cannot be undone
                    </DialogDescription>
                </DialogHeader>

                <p className="text-center font-semibold">
                    Delete leave balance for year{" "}
                    <span className="text-red-700">{year}</span>?
                </p>

                <div className="flex justify-center gap-3 mt-4">
                    <Button
                        variant="outline"
                        onClick={() => setOpen(false)}
                        disabled={loading}
                    >
                        Cancel
                    </Button>

                    <Button
                        onClick={DeleteLeaveBalance}
                        disabled={loading}
                        className="bg-red-600 text-white"
                    >
                        {loading ? "Deleting..." : "Delete"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};
