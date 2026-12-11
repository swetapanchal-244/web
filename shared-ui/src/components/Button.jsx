export default function Button({
    label,
    type = "button",
    className = "",
    ...props
}) {
    return (
        <button
            type={type}
            className={`cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
            {...props}
        >
            {label}
        </button>
    );
}