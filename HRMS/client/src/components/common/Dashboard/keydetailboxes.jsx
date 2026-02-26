import {
    Users,
    UserCheck,
    UserX,
    Calendar,
    TrendingUp,
    Award,
    Briefcase,
    Clock
} from 'lucide-react';

const iconMap = {
    users: Users,
    userCheck: UserCheck,
    userX: UserX,
    calendar: Calendar,
    trendingUp: TrendingUp,
    award: Award,
    briefcase: Briefcase,
    clock: Clock
};

export const KeyDetailsBox = ({ icon = 'users', dataname, data, gradient = 'from-blue-500 to-purple-600', borderColor = 'border-blue-500' }) => {
    const IconComponent = iconMap[icon] || Users;

    return (
        <div className="keydetail-box-container w-full group">
            <div className={`keydetails-content relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-2 ${borderColor}`}>

                {/* Gradient Background Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>

                {/* Content Container */}
                <div className="relative flex items-center justify-between p-6">

                    {/* Data Section */}
                    <div className="data-name-group flex flex-col gap-1 flex-1">
                        <div className="data">
                            <p className="text-2xl md:text-3xl xl:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                                {data}
                            </p>
                        </div>
                        <div className="dataname">
                            <p className="text-[10px] md:text-xs xl:text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                                {dataname}
                            </p>
                        </div>
                    </div>

                    {/* Icon Section */}
                    <div className="data-icon relative">
                        {/* Icon Background Glow */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-xl blur-lg opacity-60 group-hover:opacity-80 transition-opacity duration-300`}></div>

                        {/* Icon Container */}
                        <div className={`relative bg-gradient-to-br ${gradient} p-2 rounded-xl shadow-xl transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                            <IconComponent
                                className="w-6 h-6 md:w-7 md:h-7 xl:w-8 xl:h-8 text-white"
                                strokeWidth={2.5}
                            />
                        </div>
                    </div>

                </div>

                {/* Bottom Accent Line */}
                <div className={`h-1.5 bg-gradient-to-r ${gradient} transform scale-x-100 transition-transform duration-300 origin-left`}></div>
            </div>
        </div>
    );
};
