import React from "react";

interface StatCardProps {
  title: string;
  value: number;
  color?: string;
  bg?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, color}) => {
  return (
    <div className={`{"bg-white"} p-6 rounded shadow-2xl text-center`}>
      <h2 className="text-lg font-bold text-gray-500">{title}</h2>
      <p className={`text-2xl font-bold ${color || "text-gray-800"}`}>
        {value} MGA
      </p>
    </div>
  );
};

export default StatCard;
