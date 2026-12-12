import IconButton from "../IconButton";
import { lazy, Suspense } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, Globe, Menu, Search, X } from "lucide-react";

import useHeader from "./index.function";
import { navItems } from "../../config";
import { logo } from "../../assets/images";
import MobileDropdown from "./components/MobileDropdown";

import { navigationMenus } from "../../config/navigationMenus";
import NavigationDropdown from "./components/NavigationDropdown";
import DesktopDropdown from "./components/DesktopDropdown";
const SiteSearch = lazy(() => import("./components/SiteSearch"));

const Header = () => {
    const {
        isSearchOpen,
        hasOpenedSearch,
        openSearch,
        closeSearch,
        activeDropdown,
        openDropdown,
        closeDropdown,
        activeMobileDropdown,
        toggleMobileDropdown,
        handleKeyDown,
        headerRef,
        isMenuOpen,
        handleToggleMenu,
        handleCloseMenu,
    } = useHeader();

    return (
        <header
            ref={headerRef}
            onKeyDown={handleKeyDown}
            onClickCapture={(event) => { if (event.target.closest("a")) closeSearch(); }}
            className={`${isSearchOpen ? "fixed" : "absolute"} top-0 left-0 z-50 w-full border-b border-white/15 text-white backdrop-blur-sm ${activeDropdown ? "bg-header-active" : isSearchOpen ? "bg-[#25293d]" : "bg-black/20"}`}
        >
            {/* Desktop Header */}
            <div className="mx-auto flex h-16 md:h-22 max-w-360 items-center justify-between px-6 lg:px-10 xl:px-14">
                {/* Logo */}
                <Link to="/">
                    <img src={logo} alt="Ignotec" className="cursor-pointer w-30 md:w-35" />
                </Link>

                {/* Main Navigation */}
                <nav className="hidden h-full items-center gap-7 xl:flex 2xl:gap-10">
                    {navItems.map((item) =>
                        navigationMenus[item.path] ? (
                            <DesktopDropdown
                                key={item.id}
                                path={item.path}
                                label={item.label}
                                isOpen={activeDropdown === item.path}
                                onOpen={openDropdown}
                                onClose={closeDropdown}
                            />
                        ) : (
                            <NavLink
                                key={item.id}
                                to={item.path}
                                className="group flex items-center gap-1.5 text-sm font-medium whitespace-nowrap text-white/90 transition-colors hover:text-white"
                            >
                                {item.label}

                                {item.hasDropdown && (
                                    <ChevronDown
                                        className="size-4 transition-transform duration-300 group-hover:rotate-180"
                                        strokeWidth={4}
                                    />
                                )}
                            </NavLink>
                        ),
                    )}
                </nav>

                {/* Right Navigation */}
                <div className="hidden h-full items-center xl:flex">
                    <div className="flex h-full items-center gap-8">
                        <DesktopDropdown
                            path="/insights"
                            label="Insights"
                            isOpen={activeDropdown === "/insights"}
                            onOpen={openDropdown}
                            onClose={closeDropdown}
                        />
                        <DesktopDropdown
                            path="/about"
                            label="About Us"
                            isOpen={activeDropdown === "/about"}
                            onOpen={openDropdown}
                            onClose={closeDropdown}
                        />
                    </div>

                    <div className="ml-8 flex h-22 items-center border-l border-white/15">
                        <IconButton
                            aria-label="Search"
                            onClick={openSearch}
                            aria-haspopup="dialog"
                            aria-expanded={isSearchOpen}
                            aria-controls={hasOpenedSearch ? "site-search" : undefined}
                            className="flex h-full w-16 cursor-pointer items-center justify-center border-r border-white/15 transition-colors hover:bg-white/10"
                            icon={Search}
                            iconClassName="size-5"
                            strokeWidth={2}
                        />

                        <IconButton
                            aria-label="Change language"
                            className="flex h-full w-16 cursor-pointer items-center justify-center transition-colors hover:bg-white/10"
                            icon={Globe}
                            iconClassName="size-5"
                            strokeWidth={2}
                        />
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={handleToggleMenu}
                    aria-label="Toggle navigation"
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                    className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10 xl:hidden"
                >
                    {isMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
                </button>
            </div>

            {/* Mobile / Tablet Menu */}
            <div
                id="mobile-navigation"
                inert={!isMenuOpen}
                className={`overflow-hidden border-t border-white/15 bg-black/95 transition-all duration-300 xl:hidden ${
                    isMenuOpen
                        ? "max-h-[calc(100dvh-64px)] overflow-y-auto opacity-100 md:max-h-[calc(100dvh-88px)]"
                        : "max-h-0 opacity-0"
                }`}
            >
                <nav className="flex flex-col px-6 py-6">
                    {navItems.map((item) =>
                        navigationMenus[item.path] ? (
                            <MobileDropdown
                                key={item.id}
                                label={item.label}
                                isOpen={activeMobileDropdown === item.path}
                                onToggle={() => toggleMobileDropdown(item.path)}
                            >
                                <NavigationDropdown path={item.path} mobile onNavigate={handleCloseMenu} />
                            </MobileDropdown>
                        ) : (
                            <NavLink
                                key={item.id}
                                to={item.path}
                                onClick={handleCloseMenu}
                                className="flex items-center justify-between border-b border-white/10 py-4 text-base font-medium text-white/90"
                            >
                                {item.label}

                                {item.hasDropdown && <ChevronDown className="size-5" />}
                            </NavLink>
                        ),
                    )}

                    <MobileDropdown
                        label="Insights"
                        isOpen={activeMobileDropdown === "/insights"}
                        onToggle={() => toggleMobileDropdown("/insights")}
                    >
                        <NavigationDropdown path="/insights" mobile onNavigate={handleCloseMenu} />
                    </MobileDropdown>

                    <MobileDropdown
                        label="About Us"
                        isOpen={activeMobileDropdown === "/about"}
                        onToggle={() => toggleMobileDropdown("/about")}
                    >
                        <NavigationDropdown path="/about" mobile onNavigate={handleCloseMenu} />
                    </MobileDropdown>

                    {/* Mobile Actions */}
                    <div className="mt-6 flex items-center gap-3">
                        <IconButton
                            aria-label="Search"
                            onClick={openSearch}
                            aria-haspopup="dialog"
                            aria-expanded={isSearchOpen}
                            aria-controls={hasOpenedSearch ? "site-search" : undefined}
                            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20"
                            icon={Search}
                            iconClassName="size-5"
                        />

                        <IconButton
                            aria-label="Change language"
                            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20"
                            icon={Globe}
                            iconClassName="size-5"
                        />
                    </div>
                </nav>
            </div>
            {hasOpenedSearch && <Suspense fallback={null}><SiteSearch isOpen={isSearchOpen} onClose={closeSearch} /></Suspense>}
        </header>
    );
};

export default Header;
