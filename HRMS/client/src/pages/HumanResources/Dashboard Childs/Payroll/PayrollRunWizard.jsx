import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, ChevronRight, PlayCircle, FileSearch, Banknote, Scroll, CheckSquare, ShieldCheck, AlertCircle } from "lucide-react"
import { gradientStyles, themeStyles } from "../../../../utils/themeStyles"

export const PayrollRunWizardTab = ({ themeColor = "blue" }) => {
    const [activeStep, setActiveStep] = useState(1)
    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue
    const currentThemeClass = themeStyles[themeColor]?.buttonOutline || themeStyles.blue.buttonOutline

    const steps = [
        { id: 1, title: "Select Period", icon: PlayCircle },
        { id: 2, title: "Validate Prerequisites", icon: CheckSquare },
        { id: 3, title: "Generate Snapshots", icon: FileSearch },
        { id: 4, title: "Compute Payroll", icon: Calculator },
        { id: 5, title: "Integrate Expenses", icon: Banknote },
        { id: 6, title: "Review Exceptions", icon: Scroll },
        { id: 7, title: "Finalize & Lock", icon: ShieldCheck },
    ]

    const handleNext = () => {
        if (activeStep < 7) setActiveStep(activeStep + 1)
    }

    const handleBack = () => {
        if (activeStep > 1) setActiveStep(activeStep - 1)
    }

    return (
        <div className="flex flex-col lg:flex-row gap-6 h-full p-2">
            <Card className="lg:w-1/3 border-0 bg-slate-50 shadow-inner flex flex-col pt-2 shadow-none overflow-y-auto">
                <CardContent className="pt-0 p-2 flex flex-col gap-2">
                    <h2 className="text-lg font-bold text-slate-800 border-b pb-2">Run Wizard Steps</h2>
                    {steps.map((step, index) => {
                        const Icon = step.icon
                        const isActive = activeStep === step.id
                        const isCompleted = activeStep > step.id

                        return (
                            <div key={step.id} className={`flex items-center gap-1.5 p-1.5 rounded-lg border transition-all ${isActive ? 'bg-white shadow-md border-blue-200' : isCompleted ? 'bg-green-50/50 border-green-100 opacity-80' : 'bg-transparent border-transparent opacity-50'}`}>
                                <div className={`p-2 rounded-full ${isActive ? 'bg-blue-100 text-blue-600' : isCompleted ? 'bg-green-100 text-green-600' : 'bg-slate-200 text-slate-500'}`}>
                                    {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                                </div>
                                <div className="flex-1">
                                    <p className={`text-sm font-semibold flex items-center gap-2 ${isActive ? 'text-blue-700' : isCompleted ? 'text-green-700' : 'text-slate-600'}`}>
                                        Step {step.id}: {step.title}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                </CardContent>
            </Card>

            <Card className="flex-1 lg:w-2/3 shadow-sm border border-slate-200 flex flex-col h-full bg-white">
                <CardContent className="p-6 flex-1 flex flex-col relative overflow-y-auto">
                    {/* STEP 1 */}
                    {activeStep === 1 && (
                        <div className="flex-1 flex flex-col gap-4 animate-in fade-in slide-in-from-right-4">
                            <h2 className="text-xl font-bold text-slate-800">Select Payroll Period</h2>
                            <p className="text-sm text-slate-500">Choose the open payroll period you intend to run computation for.</p>
                            <Select defaultValue="pr-nov">
                                <SelectTrigger className="w-full md:w-[300px] mt-4">
                                    <SelectValue placeholder="Select period" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="pr-nov">PR-2023-11 (November 2023)</SelectItem>
                                    <SelectItem value="pr-oct">PR-2023-10 (October 2023) - Closed</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    {/* STEP 2 */}
                    {activeStep === 2 && (
                        <div className="flex-1 flex flex-col gap-4 animate-in fade-in slide-in-from-right-4">
                            <h2 className="text-xl font-bold text-slate-800">Validate Prerequisites</h2>
                            <p className="text-sm text-slate-500">Ensuring all attendance and policies are locked before proceeding.</p>

                            <div className="mt-4 flex flex-col gap-3">
                                <div className="p-4 rounded-lg bg-green-50 border border-green-100 flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                                    <div>
                                        <h4 className="font-semibold text-green-800">Attendance Locked</h4>
                                        <p className="text-sm text-green-600">All timesheets and leaves have been frozen for this period.</p>
                                    </div>
                                </div>
                                <div className="p-4 rounded-lg bg-green-50 border border-green-100 flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                                    <div>
                                        <h4 className="font-semibold text-green-800">Policy Snapshots Validated</h4>
                                        <p className="text-sm text-green-600">No changing configurations detected mid-period.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3 */}
                    {activeStep === 3 && (
                        <div className="flex-1 flex flex-col gap-4 animate-in fade-in slide-in-from-right-4">
                            <h2 className="text-xl font-bold text-slate-800">Generate Payroll Rate Snapshots</h2>
                            <p className="text-sm text-slate-500">Locking in current employee salaries, tax brackets, and basic deductions for history.</p>

                            <div className="mt-8 flex justify-center">
                                <Button className={`bg-gradient-to-r ${currentGradient} text-white hover:text-white shadow-md border-0`}>Generate Snapshots Now</Button>
                            </div>
                        </div>
                    )}

                    {/* Step 4 */}
                    {activeStep === 4 && (
                        <div className="flex-1 flex flex-col gap-4 animate-in fade-in slide-in-from-right-4">
                            <h2 className="text-xl font-bold text-slate-800">Compute Payroll (Base + Adjustments)</h2>
                            <p className="text-sm text-slate-500">Calculating base pay based on attendance, applying overtime and automated bonuses.</p>

                            <div className="mt-8 flex justify-center">
                                <Button className={`bg-gradient-to-r ${currentGradient} text-white hover:text-white shadow-md border-0`}>Run Base Computations</Button>
                            </div>
                        </div>
                    )}

                    {/* Step 5 */}
                    {activeStep === 5 && (
                        <div className="flex-1 flex flex-col gap-4 animate-in fade-in slide-in-from-right-4">
                            <h2 className="text-xl font-bold text-slate-800">Integrate Approved Expenses</h2>
                            <p className="text-sm text-slate-500">Pulling in all approved expense claims verified within this period boundaries.</p>

                            <div className="mt-8 flex justify-center">
                                <Button className={`bg-gradient-to-r ${currentGradient} text-white hover:text-white shadow-md border-0`}>Fetch & Integrate Expenses</Button>
                            </div>
                        </div>
                    )}

                    {/* Step 6 */}
                    {activeStep === 6 && (
                        <div className="flex-1 flex flex-col gap-4 animate-in fade-in slide-in-from-right-4">
                            <h2 className="text-xl font-bold text-slate-800">Review Exceptions</h2>
                            <p className="text-sm text-slate-500">Check for mismatches between recorded time and expected pay. If anomalies exist, jump to the Review Tab before final lock.</p>

                            <div className="mt-4 p-4 rounded-lg bg-yellow-50 border border-yellow-200 flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                                <div>
                                    <h4 className="font-semibold text-yellow-800">2 Anomalies Detected</h4>
                                    <p className="text-sm text-yellow-600">Please review the "Exceptions" tab for employees with negative pay or missing attendance.</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 7 */}
                    {activeStep === 7 && (
                        <div className="flex-1 flex flex-col gap-4 flex-center items-center justify-center animate-in fade-in slide-in-from-right-4 text-center">
                            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
                                <ShieldCheck className="w-10 h-10 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-800">Finalize & Lock Payroll</h2>
                            <p className="text-sm text-slate-500 max-w-sm">You are about to irreversibly lock the payroll for November 2023. This will generate payslips and statutory filings.</p>

                            <div className="mt-4">
                                <Button className={`bg-gradient-to-r ${currentGradient} text-white hover:text-white w-[200px] h-12 text-lg shadow-xl border-0`}>Commit Lock</Button>
                            </div>
                        </div>
                    )}

                    <div className="mt-auto pt-4 border-t border-slate-200 flex justify-between items-center">
                        <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-100" onClick={handleBack} disabled={activeStep === 1}>Back</Button>
                        <Button className={`bg-gradient-to-r ${currentGradient} text-white hover:text-white shadow-md border-0`} onClick={handleNext} disabled={activeStep === 7}>
                            {activeStep === 6 ? "Proceed to Final Step" : "Next Step"}
                            <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

function Calculator(props) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="16" height="20" x="4" y="2" rx="2" />
            <line x1="8" x2="16" y1="6" y2="6" />
            <line x1="16" x2="16" y1="14" y2="18" />
            <path d="M16 10h.01" />
            <path d="M12 10h.01" />
            <path d="M8 10h.01" />
            <path d="M12 14h.01" />
            <path d="M8 14h.01" />
            <path d="M12 18h.01" />
            <path d="M8 18h.01" />
        </svg>
    )
}
