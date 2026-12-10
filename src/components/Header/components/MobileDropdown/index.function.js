import { useId } from "react";

export default function useMobileDropdown() {
    return { panelId: useId() };
}
