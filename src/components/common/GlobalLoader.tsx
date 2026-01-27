import { useAuth } from "../../context/AuthContext";
import SpinnerIcon from "../icons/Spinner.svg?react";

const GlobalLoader = () => {
    const { isLoading } = useAuth();

    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white/80 backdrop-blur-md transition-all duration-300">
            <div className="flex flex-col items-center gap-4">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-indigo-100 rounded-full"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <SpinnerIcon className="w-10 h-10 text-indigo-600 animate-spin" />
                    </div>
                </div>
                <div className="flex flex-col items-center">
                    <p className="text-lg font-bold text-gray-900 tracking-tight">Loading...</p>
                    <p className="text-sm text-gray-500 font-medium">Please wait a moment</p>
                </div>
            </div>
        </div>
    );
};

export default GlobalLoader;
