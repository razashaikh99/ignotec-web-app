import { Bot, Code2, Layers3, Palette, Search, TrendingUp, ShoppingBag, LifeBuoy, Megaphone } from "lucide-react";

const icons = { code: Code2, layers: Layers3, design: Palette, ai: Bot, search: Search, chart: TrendingUp, commerce: ShoppingBag, support: LifeBuoy, marketing: Megaphone };
const colors = {
    blue: "bg-sky-50 text-sky-600", purple: "bg-violet-50 text-violet-600", pink: "bg-pink-50 text-pink-600",
    green: "bg-emerald-50 text-emerald-600", orange: "bg-orange-50 text-orange-600",
};

export default function RoleIcon({ role }) {
    const Icon = icons[role.icon] || Code2;
    return <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${colors[role.color] || colors.blue}`}><Icon aria-hidden="true" className="size-6" strokeWidth={1.6} /></span>;
}
