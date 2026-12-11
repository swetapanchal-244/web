import { useId } from "react";

export default function Input({
    label,
    type = "text",
    className = "",
    ...props
}) {
    const id = useId();

    return (
        <div className="flex w-full flex-col gap-1">
            {label && (
                <label htmlFor={id} className="text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}
            <input
                id={id}
                type={type}
                className={`w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 ${className}`}
                {...props}
            />
        </div>
    );
}