import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { navigationMenus } from "../../../config/navigationMenus";
import Button from "../../Button";
import Text from "../../Text";

const NavigationGroup = ({ group, basePath, onNavigate }) => (
    <div>
        <Text as="h3" className="text-base font-medium text-menu-title 2xl:text-lg">
            {group.path ? (
                <Link to={group.path} onClick={onNavigate} className="hover:underline">
                    {group.title}
                </Link>
            ) : (
                group.title
            )}
        </Text>
        {group.items && (
            <ul className="mt-2 space-y-1.5 xl:mt-3 xl:space-y-2">
                {group.items.map(([label, destination]) => (
                    <li key={destination}>
                        <Link
                            to={basePath ? `${basePath}/${destination}` : destination}
                            onClick={onNavigate}
                            className="group/link inline-flex items-center gap-2 text-[13px] leading-5 text-brand-copy hover:text-purple-700 focus-visible:underline 2xl:text-base"
                        >
                            {label}
                            <ArrowRight
                                aria-hidden="true"
                                className="size-4 shrink-0 transition-transform group-hover/link:translate-x-1"
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        )}
    </div>
);

const NavigationDropdown = ({ path, mobile = false, onNavigate }) => {
    const menu = navigationMenus[path];
    const groupedColumns = path === "/services";
    const serviceColumns = [menu.groups.slice(0, 2), menu.groups.slice(2)];
    const groupList = (groups) =>
        groups.map((group) => (
            <NavigationGroup
                key={group.title}
                group={group}
                basePath={menu.relativeLinks ? path : ""}
                onNavigate={onNavigate}
            />
        ));
    const desktopHeight = {
        "/about": "min-h-130 2xl:min-h-170",
        "/digital-assets": "min-h-130 2xl:min-h-162",
        "/industries": "min-h-130 2xl:min-h-162",
        "/startup-enablement": "min-h-130 2xl:min-h-162",
    }[path];

    if (mobile) {
        const groups = groupList(menu.groups);
        return (
            <div className="space-y-3 rounded-lg bg-white p-4">
                <Link
                    to={path}
                    onClick={onNavigate}
                    className="font-semibold text-menu-title hover:underline"
                >
                    {menu.mobileTitle} →
                </Link>
                {groupedColumns || path === "/about" ? groups : <div className="space-y-3">{groups}</div>}
            </div>
        );
    }

    return (
        <div
            className={`grid grid-cols-[28%_1fr] bg-white text-black shadow-xl ${desktopHeight ?? ""}`.trimEnd()}
        >
            <aside className="bg-menu-background p-8 2xl:p-14">
                <Link to={path} onClick={onNavigate} className="text-2xl font-medium hover:underline">
                    {menu.title}
                </Link>
                <img src={menu.image} alt="" className="mt-8 aspect-3/2 w-full object-cover" />
                <Text as="h3" className="mt-7 text-lg font-medium leading-relaxed 2xl:text-xl">
                    {menu.heading}
                </Text>
                <Text className="mt-3 text-sm leading-6 text-brand-copy">{menu.description}</Text>
                <Button to={path} onClick={onNavigate} variant="text" className="mt-7 hover:underline">
                    {menu.buttonLabel}
                </Button>
            </aside>
            <div
                className={`grid grid-cols-2 gap-8 px-10 py-8 2xl:gap-12 2xl:px-24 ${groupedColumns ? "" : "content-start"}`.trimEnd()}
            >
                {groupedColumns
                    ? serviceColumns.map((column) => (
                          <div key={column[0].title} className="space-y-6">
                              {groupList(column)}
                          </div>
                      ))
                    : groupList(menu.groups)}
            </div>
        </div>
    );
};

export default NavigationDropdown;
