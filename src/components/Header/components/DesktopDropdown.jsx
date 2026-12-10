import { ChevronDown } from "lucide-react";
import NavigationDropdown from "./NavigationDropdown";

const DesktopDropdown = ({ path, label, isOpen, onOpen, onClose }) => {
    const panelId = `${path.slice(1)}-dropdown`;
    const open = () => onOpen(path);
    const closeOnBlur = (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) onClose();
    };

    return (
        <div
            className="flex h-full items-center"
            onMouseEnter={open}
            onMouseLeave={onClose}
            onBlur={closeOnBlur}
        >
            <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onFocus={open}
                onClick={open}
                className="flex h-full cursor-pointer items-center gap-1.5 text-sm font-medium text-white/90 hover:text-white"
            >
                {label}
                <ChevronDown
                    aria-hidden="true"
                    className={`size-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    strokeWidth={4}
                />
            </button>
            {isOpen && (
                <div
                    id={panelId}
                    className="services-dropdown absolute top-full left-0 max-h-[calc(100dvh-88px)] w-full overflow-y-auto"
                >
                    <NavigationDropdown path={path} onNavigate={onClose} />
                </div>
            )}
        </div>
    );
};

export default DesktopDropdown;
