import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"
import { cn } from "@/lib/utils"

const Tabs = TabsPrimitive.Root

const CustomTabsContext = React.createContext({ themeColor: "blue" })

const TabsList = React.forwardRef(({ className, themeColor, children, ...props }, ref) => (
    <TabsPrimitive.List
        ref={ref}
        className={cn(
            "flex w-full items-center justify-start border-b border-slate-200 bg-transparent p-0",
            className
        )}
        {...props}
    >
        <CustomTabsContext.Provider value={{ themeColor }}>
            {children}
        </CustomTabsContext.Provider>
    </TabsPrimitive.List>
))
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef(({ className, ...props }, ref) => {
    const { themeColor } = React.useContext(CustomTabsContext) || { themeColor: "blue" }

    const colorClasses = {
        red: "data-[state=active]:border-red-500 data-[state=active]:text-red-700 data-[state=active]:bg-red-50/80",
        orange: "data-[state=active]:border-orange-500 data-[state=active]:text-orange-700 data-[state=active]:bg-orange-50/80",
        yellow: "data-[state=active]:border-yellow-500 data-[state=active]:text-yellow-700 data-[state=active]:bg-yellow-50/80",
        green: "data-[state=active]:border-green-500 data-[state=active]:text-green-700 data-[state=active]:bg-green-50/80",
        blue: "data-[state=active]:border-blue-500 data-[state=active]:text-blue-700 data-[state=active]:bg-blue-50/80",
        indigo: "data-[state=active]:border-indigo-500 data-[state=active]:text-indigo-700 data-[state=active]:bg-indigo-50/80",
        violet: "data-[state=active]:border-violet-500 data-[state=active]:text-violet-700 data-[state=active]:bg-violet-50/80",
    }

    const activeClass = colorClasses[themeColor] || colorClasses.blue

    return (
        <TabsPrimitive.Trigger
            ref={ref}
            className={cn(
                "relative -mb-[1px] inline-flex items-center justify-center whitespace-nowrap border-b-2 border-transparent px-4 py-2 text-sm font-medium text-slate-500 transition-all hover:text-slate-700 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:font-semibold rounded-t-lg",
                activeClass,
                className
            )}
            {...props}
        />
    )
})
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef(({ className, ...props }, ref) => (
    <TabsPrimitive.Content
        ref={ref}
        className={cn(
            "mt-2 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2",
            className
        )}
        {...props}
    />
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }
