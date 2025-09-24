'use client';
export function ProductCardSkeleton({ count }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array(count).fill(0).map((_, index) => (
                <div key={index} className="relative flex flex-col rounded-lg shadow-md overflow-hidden p-3 bg-purple-800 animate-pulse">
                    <div className="flex justify-between items-center p-4 bg-purple-900">
                        <div className="h-6 bg-purple-700 rounded w-1/2"></div>
                        <div className="w-6 h-6 rounded-full bg-purple-700"></div>
                    </div>
                    <div className="w-full h-40 flex items-center justify-center">
                        <div className="h-20 w-20 bg-purple-700 rounded"></div>
                    </div>

                    <div className="p-4">
                        <div className="h-4 bg-purple-700 rounded w-4/5 mx-auto mb-4"></div>

                        <div className="flex justify-between items-center mt-4">
                            <div className="h-6 bg-purple-700 rounded w-8"></div>
                            <div className="h-10 w-20 bg-pink-500 rounded-md"></div>
                        </div>
                    </div>
                </div>
            ))}
        </div>

    );
}
export function ProductCarouselSkeleton() {
    return (
        <div className="relative flex flex-col rounded-lg shadow-md overflow-hidden p-5 items-center  bg-purple-900 animate-pulse">
            <div className="flex flex-col md:flex-row h-64 w-2/3 p-6">
                <div className="md:w-3/5 flex flex-col justify-center gap-3">
                    <div className="h-8 bg-purple-800 rounded w-3/5"></div>
                    <div className="h-5 bg-purple-800 rounded w-4/5"></div>
                    <div className="flex items-center space-x-4">
                        <div className="h-12 w-32 bg-pink-500 rounded-md"></div>
                        <div className="w-8 h-8 rounded-full bg-purple-800"></div>
                    </div>
                </div>
                <div className="md:w-2/5 flex items-center justify-center">
                    <div className="h-32 w-32 bg-purple-800 rounded"></div>
                </div>
            </div>

            <div className="flex justify-center pb-4 space-x-2">
                <div className="h-2 w-2 rounded-full bg-gray-400"></div>
                <div className="h-2 w-2 rounded-full bg-pink-500"></div>
            </div>

            <div className="absolute inset-y-0 left-0 flex items-center">
                <div className="h-10 w-10 rounded-full bg-gray-200 ml-2"></div>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center">
                <div className="h-10 w-10 rounded-full bg-gray-200 mr-2"></div>
            </div>
        </div>
    );
}