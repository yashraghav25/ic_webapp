import React from "react";
import { LucideIcon } from "lucide-react";

type FormRowProps = {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
  error?: string;
  suffix?: React.ReactNode;
};

export default function FormRow({
  icon: Icon,
  label,
  children,
  error,
  suffix,
}: FormRowProps) {
  return (
    <div className="space-y-1 group">
      <div className="flex gap-4 items-start">
        <Icon className="w-5 h-5 mt-5 text-black shrink-0" />
        <div className="flex-1 w-full">
          <p className="text-xs text-gray-500 uppercase mb-1 font-switzer">{label}</p>
          <div className="flex items-center">
            <div className="flex-1">{children}</div>
            {suffix}
          </div>
          {/* Line: turns black when child input is focused (using group-focus-within logic if possible, 
              but input is child of this div. To match perfectly, we might need state or :focus-within on the parent) 
          */}
          <div
            className={`h-px mt-2 transition-colors duration-200 ${
              error ? "bg-red-600" : "bg-gray-300 group-focus-within:bg-black"
            }`}
          />
           {/* Error Message */}
           {error && (
            <p className="text-xs text-red-600 mt-1 font-medium font-switzer">{error}</p>
          )}
        </div>
      </div>
     
    </div>
  );
}
