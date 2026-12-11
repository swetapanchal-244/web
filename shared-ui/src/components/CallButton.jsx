export default function CallButton({ phone, label = "Call Now" }) {
    return (
        <a
            href={`tel:${phone}`}
            className="fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-full bg-green-600 px-5 py-3 font-medium text-white shadow-lg hover:bg-green-700"
        >
            <span aria-hidden="true">📞</span>
            {label}
        </a>
    );
}