import { TrendingUp, TrendingDown, IndianRupee, Calendar } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"

export const SalaryChart = ({ balancedata }) => {
    const chartData = []

    if (balancedata) {
        for (let index = 0; index < balancedata.balance.length; index++) {
            chartData.push(
                {
                    month: balancedata.balance[index]["expensemonth"],
                    SalriesPaid: balancedata.balance[index]["totalexpenses"],
                    AvailableAmount: balancedata.balance[index]["availableamount"]
                }
            )
        }
    }
    const chartConfig = {
        desktop: {
            label: "Salaries Paid",
            color: "hsl(var(--chart-1))",
        },
        mobile: {
            label: "Available Balance",
            color: "hsl(var(--chart-2))",
        },
    }

    let trendingUp = 0

    if (balancedata && chartData.length >= 2) {
        const difference = chartData[chartData.length - 1]["AvailableAmount"] - chartData[chartData.length - 2]["AvailableAmount"]
        trendingUp += Math.round((difference * 100) / chartData[chartData.length - 2]["AvailableAmount"])
    }

    const isPositiveTrend = trendingUp >= 0

    return (
        <div className="salary-container flex flex-col h-auto group">
            {/* Main Card */}
            <Card className="mx-0 bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden relative border-0">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-600 opacity-5 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div>

                <CardHeader className="relative pb-6">
                    {/* Header Section with Icon */}
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-xl shadow-lg">
                                <IndianRupee className="w-6 h-6 text-white" strokeWidth={2.5} />
                            </div>
                            <div>
                                <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                                    Balance Chart
                                </h1>
                                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1">
                                    Salaries Overview
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Available Balance Display */}
                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950 dark:to-teal-950 p-2 rounded-lg border border-emerald-200 dark:border-emerald-800">
                        <div className="flex items-center justify-between">
                            <p className="text-sm md:text-base font-semibold text-gray-700 dark:text-gray-300">
                                Available Balance
                            </p>
                            <div className="flex items-center gap-2">
                                <IndianRupee className="w-4 h-4 md:w-5 md:h-5 text-emerald-600 dark:text-emerald-400" strokeWidth={2.5} />
                                <span className="text-sm md:text-base font-semibold text-emerald-600 dark:text-emerald-400">
                                    {chartData.length > 0 ? chartData[chartData.length - 1]["AvailableAmount"].toLocaleString('en-IN') : 0}
                                </span>
                            </div>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="relative">
                    <ChartContainer config={chartConfig}>
                        <AreaChart
                            accessibilityLayer
                            data={chartData}
                            margin={{
                                left: 12,
                                right: 12,
                            }}
                        >
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="month"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                tickFormatter={(value) => value.slice(0, 3)}
                            />
                            <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent indicator="line" className="p-2" />}
                                className="p-[2px] flex gap-1 items-center min-[250px]:text-xs sm:text-xs"
                            />
                            <Area
                                dataKey="SalriesPaid"
                                type="natural"
                                fill="var(--color-mobile)"
                                fillOpacity={0.4}
                                stroke="var(--color-mobile)"
                                stackId="a"
                            />
                            <Area
                                dataKey="AvailableAmount"
                                type="natural"
                                fill="var(--color-desktop)"
                                fillOpacity={0.4}
                                stroke="var(--color-desktop)"
                                stackId="a"
                            />
                            <ChartLegend content={<ChartLegendContent />} />
                        </AreaChart>
                    </ChartContainer>
                </CardContent>

                <CardFooter className="relative pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex w-full items-start gap-2 text-sm">
                        <div className="grid gap-2">
                            <div className="flex items-center gap-2 font-medium leading-none">
                                Trending {isPositiveTrend ? 'up' : 'down'} by {Math.abs(trendingUp)} % this month
                                {isPositiveTrend ? (
                                    <TrendingUp className="h-4 w-4 text-green-600" />
                                ) : (
                                    <TrendingDown className="h-4 w-4 text-red-600" />
                                )}
                            </div>
                            <div className="flex items-center gap-2 leading-none text-muted-foreground">
                                <Calendar className="w-4 h-4" />
                                {chartData.length > 0 ? `${chartData[0]["month"]} 2024 - ${chartData[chartData.length - 1]["month"]} 2024` : null}
                            </div>
                        </div>
                    </div>
                </CardFooter>
            </Card>
        </div>
    )
}
