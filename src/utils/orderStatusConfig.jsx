import { FaCheckDouble, FaCircle, FaClock, FaUtensils } from "react-icons/fa";

export const statusConfig = {
  Pending: {
    textColor: "text-yellow-500",
    bgColor: "bg-[#4a3f2e]",
    icon: <FaClock className="inline mr-2" />,
    dotColor: "text-yellow-500",
    subtext: "Waiting to be prepared",
  },
  "In Progress": {
    textColor: "text-orange-400",
    bgColor: "bg-[#4a3a2e]",
    icon: <FaUtensils className="inline mr-2" />,
    dotColor: "text-orange-400",
    subtext: "Being prepared",
  },
  Ready: {
    textColor: "text-blue-400",
    bgColor: "bg-[#2e3f4a]",
    icon: <FaCircle className="inline mr-2" />,
    dotColor: "text-blue-400",
    subtext: "Ready to serve",
  },
  Complete: {
    textColor: "text-green-600",
    bgColor: "bg-[#2e4a40]",
    icon: <FaCheckDouble className="inline mr-2" />,
    dotColor: "text-green-600",
    subtext: "Order completed",
  },
};
