export default function InputField({ label, type, placeholder, icon }) {
    const id = label.toLowerCase().replace(/\s+/g, "-");

    return (
        <div className="flex flex-col gap-2">
            <label
                htmlFor={id}
                className="text-[18px] font-medium text-[#f0f0f0]"
            >
                {label}
            </label>
            <div
                className="flex items-center gap-2 px-6 py-3 rounded-md
             border-[0.7px] border-[#B2B2B2] bg-transparent
             focus-within:border-[0.5px] focus-within:border-[#673AB7]
             transition-all duration-200"
            >
                <input
                    id={id}
                    type={type}
                    placeholder={placeholder}
                    className="flex-1 bg-transparent text-[#f0f0f0]/80 placeholder-[#f0f0f0]/50 text-[14px] focus:outline-none caret-[#F0F0F0] cursor-text"
                />
                {icon && <span>{icon}</span>}
            </div>

        </div>
    );
}
