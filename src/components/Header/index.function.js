import { useCallback, useEffect, useRef, useState } from "react";

const useHeader = () => {
    const headerRef = useRef(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [activeMobileDropdown, setActiveMobileDropdown] = useState(null);

    const handleToggleMenu = () => {
        setIsMenuOpen((prev) => !prev);
    };

    const handleCloseMenu = useCallback(() => {
        setIsMenuOpen(false);
    }, []);

    useEffect(() => {
        if (!isMenuOpen) return;

        const handleOutsidePointer = (event) => {
            if (!headerRef.current?.contains(event.target)) handleCloseMenu();
        };

        // Page scrolls reach window; submenu scrolls do not bubble here.
        document.addEventListener("pointerdown", handleOutsidePointer);
        window.addEventListener("scroll", handleCloseMenu, { passive: true });

        return () => {
            document.removeEventListener("pointerdown", handleOutsidePointer);
            window.removeEventListener("scroll", handleCloseMenu);
        };
    }, [isMenuOpen, handleCloseMenu]);

    const closeDropdown = () => setActiveDropdown(null);
    const toggleMobileDropdown = (path) => {
        setActiveMobileDropdown((active) => (active === path ? null : path));
    };

    const handleKeyDown = (event) => {
        if (event.key === "Escape") {
            closeDropdown();
            handleCloseMenu();
        }
    };

    return {
        activeDropdown,
        openDropdown: setActiveDropdown,
        closeDropdown,
        activeMobileDropdown,
        toggleMobileDropdown,
        handleKeyDown,
        headerRef,
        isMenuOpen,
        handleToggleMenu,
        handleCloseMenu,
    };
};

export default useHeader;
