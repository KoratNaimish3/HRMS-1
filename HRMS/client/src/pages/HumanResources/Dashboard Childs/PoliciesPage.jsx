import { useState } from "react"
import { useOutletContext } from "react-router-dom"
import { gradientStyles } from "../../../utils/themeStyles.js"
import { FileText, Upload, File, Trash2 } from "lucide-react"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { Check, ChevronsUpDown } from "lucide-react"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

const countries = [
    { value: "us", label: "United States", flag: "🇺🇸", bgColor: "bg-blue-50", textColor: "text-blue-700", borderColor: "border-blue-200" },
    { value: "gb", label: "United Kingdom", flag: "🇬🇧", bgColor: "bg-red-50", textColor: "text-red-700", borderColor: "border-red-200" },
    { value: "ca", label: "Canada", flag: "🇨🇦", bgColor: "bg-red-50", textColor: "text-red-700", borderColor: "border-red-200" },
    { value: "au", label: "Australia", flag: "🇦🇺", bgColor: "bg-amber-50", textColor: "text-amber-700", borderColor: "border-amber-200" },
    { value: "de", label: "Germany", flag: "🇩🇪", bgColor: "bg-slate-50", textColor: "text-slate-700", borderColor: "border-slate-200" },
    { value: "fr", label: "France", flag: "🇫🇷", bgColor: "bg-blue-50", textColor: "text-blue-700", borderColor: "border-blue-200" },
    { value: "in", label: "India", flag: "🇮🇳", bgColor: "bg-orange-50", textColor: "text-orange-700", borderColor: "border-orange-200" },
    { value: "jp", label: "Japan", flag: "🇯🇵", bgColor: "bg-red-50", textColor: "text-red-700", borderColor: "border-red-200" },
    { value: "cn", label: "China", flag: "🇨🇳", bgColor: "bg-red-50", textColor: "text-red-700", borderColor: "border-red-200" },
    { value: "br", label: "Brazil", flag: "🇧🇷", bgColor: "bg-green-50", textColor: "text-green-700", borderColor: "border-green-200" },
    { value: "it", label: "Italy", flag: "🇮🇹", bgColor: "bg-green-50", textColor: "text-green-700", borderColor: "border-green-200" },
    { value: "ru", label: "Russia", flag: "🇷🇺", bgColor: "bg-blue-50", textColor: "text-blue-700", borderColor: "border-blue-200" },
    { value: "kr", label: "South Korea", flag: "🇰🇷", bgColor: "bg-gray-50", textColor: "text-gray-700", borderColor: "border-gray-200" },
    { value: "es", label: "Spain", flag: "🇪🇸", bgColor: "bg-yellow-50", textColor: "text-yellow-700", borderColor: "border-yellow-200" },
    { value: "mx", label: "Mexico", flag: "🇲🇽", bgColor: "bg-green-50", textColor: "text-green-700", borderColor: "border-green-200" },
]

const departments = [
    { value: "hr", label: "Human Resources" },
    { value: "it", label: "IT" },
    { value: "finance", label: "Finance" },
    { value: "marketing", label: "Marketing" },
    { value: "operations", label: "Operations" },
]

const categories = [
    { value: "policy", label: "Policy" },
    { value: "procedure", label: "Procedure" },
    { value: "guideline", label: "Guideline" },
    { value: "form", label: "Form" },
    { value: "handbook", label: "Handbook" },
]

export const PoliciesPage = () => {
    const { themeColor = "blue" } = useOutletContext() || {}
    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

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

    const [uploadedFiles, setUploadedFiles] = useState([])
    const [selectedFile, setSelectedFile] = useState(null)
    const [isUploadOpen, setIsUploadOpen] = useState(false)
    const [filesToUpload, setFilesToUpload] = useState([])

    // Form states
    const [openCountry, setOpenCountry] = useState(false)
    const [selectedCountry, setSelectedCountry] = useState("")
    const [selectedDepartment, setSelectedDepartment] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("")


    const handleFileChange = (e) => {
        if (e.target.files) {
            setFilesToUpload(Array.from(e.target.files))
        }
    }

    const handleUpload = () => {
        if (filesToUpload.length > 0) {
            const newFiles = filesToUpload.map(file => ({
                id: Date.now() + Math.random(),
                name: file.name,
                url: URL.createObjectURL(file),
                type: file.type,
                size: (file.size / 1024).toFixed(2) + " KB"
            }))
            setUploadedFiles([...uploadedFiles, ...newFiles])
            setFilesToUpload([])
            setIsUploadOpen(false)
            if (!selectedFile && newFiles.length > 0) {
                setSelectedFile(newFiles[0])
            }
        }
    }

    const removeFile = (e, id) => {
        e.stopPropagation()
        const newFiles = uploadedFiles.filter(f => f.id !== id)
        setUploadedFiles(newFiles)
        if (selectedFile?.id === id) {
            setSelectedFile(newFiles.length > 0 ? newFiles[0] : null)
        }
    }

    return (
        <div className="policies-page-content w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%]">
            <div className="policies-heading flex justify-between items-center md:pe-5">
                <div className="flex items-center gap-3 mt-3">
                    <div className={`p-2 ${headerBgColor} rounded-lg`}>
                        <FileText className={`w-5 h-5 ${headerTextColor}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">Policies</h1>
                </div>
                <div className="upload-policies-btn">
                    <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
                        <DialogTrigger className={`bg-gradient-to-r ${currentGradient} md:px-3 flex md:py-2 md:text-[16px] h-[40px] min-[250px]:px-2 min-[250px]:py-1 min-[250px]:text-sm text-white font-[600] rounded-lg transition-all shadow-md hover:shadow-lg items-center gap-2`}>
                            <Upload className="w-4 h-4" />
                            Upload Policies
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[800px] bg-white">
                            <DialogHeader>
                                <DialogTitle className="text-xl font-bold text-gray-800">Upload Policies</DialogTitle>
                            </DialogHeader>
                            <div className="grid gap-6 py-4">
                                <div className="flex flex-col gap-4">
                                    <div className="grid grid-cols-3 gap-4">
                                        {/* Country Selection */}
                                        <div className="flex flex-col gap-2">
                                            <Label>Country</Label>
                                            <Popover open={openCountry} onOpenChange={setOpenCountry} modal={true}>
                                                <PopoverTrigger asChild>
                                                    <Button
                                                        variant="outline"
                                                        role="combobox"
                                                        aria-expanded={openCountry}
                                                        className="w-full justify-between focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none border-gray-300"
                                                    >
                                                        {selectedCountry
                                                            ? (() => {
                                                                const country = countries.find((c) => c.value === selectedCountry)
                                                                return (
                                                                    <span className="flex items-center gap-2 truncate">
                                                                        <img
                                                                            src={`https://flagcdn.com/w20/${country?.value.toLowerCase()}.png`}
                                                                            srcSet={`https://flagcdn.com/w40/${country?.value.toLowerCase()}.png 2x`}
                                                                            alt={country?.label}
                                                                            className="w-5 h-[15px] object-cover rounded-[2px]"
                                                                        />
                                                                        <span className="truncate">{country?.label}</span>
                                                                    </span>
                                                                )
                                                            })()
                                                            : <span className="text-muted-foreground">Select country...</span>}
                                                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                                    </Button>
                                                </PopoverTrigger>
                                                <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                                                    <Command>
                                                        <CommandInput placeholder="Search country..." className="focus:ring-0 border-none outline-none focus:outline-none shadow-none" />
                                                        <CommandList className="max-h-[200px]">
                                                            <CommandEmpty>No country found.</CommandEmpty>
                                                            <CommandGroup>
                                                                {countries.map((country) => (
                                                                    <CommandItem
                                                                        key={country.value}
                                                                        value={country.label}
                                                                        onSelect={(currentValue) => {
                                                                            const countryObj = countries.find(c => c.label.toLowerCase() === currentValue.toLowerCase())
                                                                            setSelectedCountry(countryObj ? countryObj.value : "")
                                                                            setOpenCountry(false)
                                                                        }}
                                                                    >
                                                                        <div className="flex items-center gap-2 w-full">
                                                                            <div className={cn(
                                                                                "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                                                                                selectedCountry === country.value ? "bg-primary text-primary-foreground" : "opacity-50 [&_svg]:invisible"
                                                                            )}>
                                                                                <Check className={cn("h-3 w-3")} />
                                                                            </div>
                                                                            <img
                                                                                src={`https://flagcdn.com/w20/${country.value.toLowerCase()}.png`}
                                                                                srcSet={`https://flagcdn.com/w40/${country.value.toLowerCase()}.png 2x`}
                                                                                alt={country.label}
                                                                                className="w-5 h-[15px] object-cover rounded-[2px]"
                                                                            />
                                                                            <span className="truncate">{country.label}</span>
                                                                        </div>
                                                                    </CommandItem>
                                                                ))}
                                                            </CommandGroup>
                                                        </CommandList>
                                                    </Command>
                                                </PopoverContent>
                                            </Popover>
                                        </div>

                                        {/* Department Selection */}
                                        <div className="flex flex-col gap-2">
                                            <Label>Department</Label>
                                            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                                                <SelectTrigger className="w-full focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none border-gray-300">
                                                    <SelectValue placeholder="Select department" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {departments.map((dept) => (
                                                        <SelectItem key={dept.value} value={dept.value}>
                                                            {dept.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        {/* Category Selection */}
                                        <div className="flex flex-col gap-2">
                                            <Label>Category</Label>
                                            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                                                <SelectTrigger className="w-full focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none border-gray-300">
                                                    <SelectValue placeholder="Select category" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {categories.map((cat) => (
                                                        <SelectItem key={cat.value} value={cat.value}>
                                                            {cat.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>


                                    <Label htmlFor="file-upload" className="font-semibold text-gray-700">Select Files</Label>
                                    <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-50 transition-colors bg-gray-50/50">
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <Upload className="w-8 h-8 mb-3 text-blue-500" />
                                            <p className="mb-2 text-sm text-gray-500"><span className="font-semibold text-blue-600">Click to upload</span> or drag and drop</p>
                                            <p className="text-xs text-gray-400">PDF currently supported</p>
                                        </div>
                                        <input
                                            id="file-upload"
                                            type="file"
                                            className="hidden"
                                            multiple
                                            accept=".pdf"
                                            onChange={handleFileChange}
                                        />
                                    </label>

                                    {filesToUpload.length > 0 && (
                                        <div className="bg-blue-50 p-3 rounded-md border border-blue-100">
                                            <p className="text-sm font-semibold text-blue-800 mb-1">Selected files ({filesToUpload.length}):</p>
                                            <ul className="list-disc pl-5 text-sm text-blue-700 max-h-24 overflow-y-auto">
                                                {filesToUpload.map((file, index) => (
                                                    <li key={index}>{file.name}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                </div>
                            </div>
                            <div className="flex justify-end gap-3 pt-2 border-t mt-2">
                                <Button variant="outline" onClick={() => setIsUploadOpen(false)} className="border-gray-300 hover:bg-gray-100">Cancel</Button>
                                <Button className={`bg-gradient-to-r ${currentGradient} text-white hover:opacity-90`} onClick={handleUpload}>Upload</Button>
                            </div>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            <div className="flex flex-1 gap-4 overflow-hidden mb-2 h-full">
                {/* Left Side: File List */}
                <div className="w-1/3 min-w-[250px] bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col h-full">
                    <div className="p-4 border-b border-gray-100 bg-gray-50/50 rounded-t-xl">
                        <h2 className="font-bold text-gray-700 flex items-center gap-2">
                            <FileText className="w-4 h-4" /> Documents
                        </h2>
                    </div>
                    <div className="overflow-y-auto flex-1 p-2 space-y-2">
                        {uploadedFiles.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-48 text-gray-400 p-4 text-center">
                                <File className="w-10 h-10 mb-2 opacity-20" />
                                <p className="text-sm">No policies uploaded yet.</p>
                            </div>
                        ) : (
                            uploadedFiles.map((file) => (
                                <div
                                    key={file.id}
                                    className={`group p-3 rounded-lg cursor-pointer transition-all border ${selectedFile?.id === file.id
                                        ? "bg-blue-50 border-blue-200 shadow-sm"
                                        : "bg-white border-transparent hover:bg-gray-50 hover:border-gray-200"
                                        }`}
                                    onClick={() => setSelectedFile(file)}
                                >
                                    <div className="flex items-start gap-3">
                                        <div className={`p-2 rounded-lg shrink-0 ${selectedFile?.id === file.id ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-500"}`}>
                                            <FileText className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className={`font-medium text-sm truncate ${selectedFile?.id === file.id ? "text-blue-900" : "text-gray-700"}`}>
                                                {file.name}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-0.5">{file.size}</p>
                                        </div>
                                        <button
                                            onClick={(e) => removeFile(e, file.id)}
                                            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md opacity-0 group-hover:opacity-100 transition-all"
                                            title="Remove file"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Right Side: File Viewer */}
                <div className="w-2/3 flex-1 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col h-full overflow-hidden">
                    {selectedFile ? (
                        <>
                            <div className="p-2 border-b border-gray-100 bg-gray-50/50 flex justify-between items-start gap-4">
                                <div>
                                    <h2 className="font-bold text-gray-800 text-lg">{selectedFile.name}</h2>
                                </div>
                            </div>
                            <div className="flex-1 bg-gray-100/50 relative p-1 overflow-hidden">
                                {selectedFile.url && (
                                    <iframe
                                        src={selectedFile.url}
                                        className="w-full h-full rounded-b-lg border-none"
                                        title={selectedFile.name}
                                    />
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-gray-400 bg-gray-50/30">
                            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                <FileText className="w-10 h-10 text-gray-300" />
                            </div>
                            <h3 className="text-lg font-medium text-gray-600">Select a policy</h3>
                            <p className="text-sm text-gray-400 mt-1">Click on a document from the list to view it here</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
