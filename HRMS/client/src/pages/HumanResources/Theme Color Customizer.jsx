import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Settings } from "lucide-react"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"

export const ThemeColorCustomizer = ({
    themeColor,
    setThemeColor,
    primaryFont,
    setPrimaryFont,
    bodyFont,
    setBodyFont,
    sidebarGradient,
    setSidebarGradient
}) => {
    const rainbowColors = [
        { value: "red", label: "Red", class: "bg-red-500 border-red-500 focus:ring-red-500 data-[state=checked]:ring-red-500" },
        { value: "orange", label: "Orange", class: "bg-orange-500 border-orange-500 focus:ring-orange-500 data-[state=checked]:ring-orange-500" },
        { value: "yellow", label: "Yellow", class: "bg-yellow-500 border-yellow-500 focus:ring-yellow-500 data-[state=checked]:ring-yellow-500" },
        { value: "green", label: "Green", class: "bg-green-500 border-green-500 focus:ring-green-500 data-[state=checked]:ring-green-500" },
        { value: "blue", label: "Blue", class: "bg-blue-500 border-blue-500 focus:ring-blue-500 data-[state=checked]:ring-blue-500" },
        { value: "indigo", label: "Indigo", class: "bg-indigo-500 border-indigo-500 focus:ring-indigo-500 data-[state=checked]:ring-indigo-500" },
        { value: "violet", label: "Violet", class: "bg-violet-500 border-violet-500 focus:ring-violet-500 data-[state=checked]:ring-violet-500" },
    ]

    const gradients = [
        { value: "ocean", label: "Ocean", class: "bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900" },
        { value: "sunset", label: "Sunset", class: "bg-gradient-to-br from-slate-900 via-orange-900 to-slate-900" },
        { value: "forest", label: "Forest", class: "bg-gradient-to-br from-slate-900 via-green-900 to-slate-900" },
        { value: "royal", label: "Royal", class: "bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" },
        { value: "crimson", label: "Crimson", class: "bg-gradient-to-br from-slate-900 via-red-900 to-slate-900" },
        { value: "midnight", label: "Midnight", class: "bg-gradient-to-br from-gray-900 via-slate-900 to-black" },
    ]

    return (
        <Sheet>
            <SheetTrigger asChild>
                <button
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-all duration-300 border border-transparent hover:border-slate-200"
                    title="Customizer"
                >
                    <Settings className="w-5 h-5" />
                </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px] flex flex-col">
                <SheetHeader>
                    <SheetTitle className="text-2xl">Customizer</SheetTitle>
                    <SheetDescription>
                        Customize your view settings.
                    </SheetDescription>
                </SheetHeader>
                <div className="py-6 space-y-8 flex-1 overflow-y-auto">
                    {/* Theme Color */}
                    <div className="space-y-4">
                        <Label className="text-base font-medium">Theme Color</Label>
                        <RadioGroup
                            defaultValue={themeColor}
                            onValueChange={setThemeColor}
                            className="flex flex-wrap gap-3"
                        >
                            <TooltipProvider>
                                {rainbowColors.map((color) => (
                                    <div key={color.value} className="flex items-center space-x-2">
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <RadioGroupItem
                                                    value={color.value}
                                                    id={`color-${color.value}`}
                                                    className={`h-8 w-8 text-white data-[state=checked]:ring-2 data-[state=checked]:ring-offset-2 ${color.class}`}
                                                />
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>{color.label}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </div>
                                ))}
                            </TooltipProvider>
                        </RadioGroup>
                    </div>

                    {/* Sidebar Gradient */}
                    <div className="space-y-4">
                        <Label className="text-base font-medium">Sidebar Gradient</Label>
                        <RadioGroup
                            defaultValue={sidebarGradient}
                            onValueChange={setSidebarGradient}
                            className="grid grid-cols-3 gap-3"
                        >
                            <TooltipProvider>
                                {gradients.map((gradient) => (
                                    <div key={gradient.value} className="flex items-center space-x-2">
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <RadioGroupItem
                                                    value={gradient.value}
                                                    id={`gradient-${gradient.value}`}
                                                    className={`h-12 w-full rounded-md border-2 border-transparent hover:border-slate-300 data-[state=checked]:border-blue-500 data-[state=checked]:ring-0 ${gradient.class}`}
                                                />
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>{gradient.label}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </div>
                                ))}
                            </TooltipProvider>
                        </RadioGroup>
                    </div>
                </div>
                <SheetFooter>
                    <SheetClose asChild>
                        <button className="w-full bg-slate-900 text-white hover:bg-slate-800 py-2 rounded-lg font-medium transition-colors">
                            Confirm
                        </button>
                    </SheetClose>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    )
}
