import { DrawerRoot as SharedDrawerRoot } from "__UI_PKG__/drawer";
import type { ComponentProps } from "react";

import { keepHeader } from "#/layout";

export * from "__UI_PKG__/drawer";

/** The shared drawer, with the app's header kept usable while it's open (`keepHeader`). */
export function DrawerRoot(props: ComponentProps<typeof SharedDrawerRoot>) {
  return <SharedDrawerRoot persistentElements={keepHeader} {...props} />;
}
