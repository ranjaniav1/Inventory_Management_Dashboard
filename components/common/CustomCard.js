"use client";

import { Card, CardContent } from "@/components/ui/card";
import { User } from "lucide-react"; // You can change this icon


const CustomStatCard = ({
    title,
    count,
    iconPosition = "left",
}) => {
    return (
        <Card className="w-full shadow-md">
            <CardContent className="flex items-center justify-between">
                {iconPosition === "left" && (
                    <div className="mr-4 text-blue-500">
                        <User size={32} />
                    </div>
                )}

                <div className="flex-1">
                    <p className="text-sm text-gray-500">{title}</p>
                    <p className="text-2xl font-bold mt-1">{count}</p>
                </div>

                {iconPosition === "right" && (
                    <div className="ml-4 text-blue-500">
                        <User size={32} />
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

export default CustomStatCard;
