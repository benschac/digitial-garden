"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react";
import { createContext, useContext } from "react";
import { tv } from "tailwind-variants";
import type { VariantProps } from "tailwind-variants";

import type { StyledComponentProps } from "./types";

const tabsVariants = tv({
  defaultVariants: {
    size: "md",
  },
  slots: {
    list: ["flex", "border-b border-border"],
    panel: [
      "min-w-0",
      "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
    ],
    root: "flex flex-col",
    tab: [
      "-mb-px",
      "border-b-2 border-transparent bg-transparent",
      "font-medium text-muted-foreground",
      "cursor-pointer transition-colors hover:text-foreground",
      "data-[active]:border-current data-[active]:text-foreground",
      "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
    ],
  },
  variants: {
    size: {
      md: { list: "gap-6", root: "gap-8", tab: "pb-3 text-base" },
      sm: { list: "gap-4", root: "gap-5", tab: "pb-2 text-sm" },
    },
  },
});

type TabsVariantProps = VariantProps<typeof tabsVariants>;

const TabsSizeContext = createContext<TabsVariantProps["size"]>(undefined);

const useTabsSlots = () => tabsVariants({ size: useContext(TabsSizeContext) });

const TabsRoot = ({
  className,
  size,
  ...props
}: StyledComponentProps<typeof TabsPrimitive.Root> & TabsVariantProps) => (
  <TabsSizeContext value={size}>
    <TabsPrimitive.Root
      data-slot="tabs"
      className={tabsVariants({ size }).root({ className })}
      {...props}
    />
  </TabsSizeContext>
);

const TabsList = ({
  className,
  ...props
}: StyledComponentProps<typeof TabsPrimitive.List>) => (
  <TabsPrimitive.List
    data-slot="tabs-list"
    className={useTabsSlots().list({ className })}
    {...props}
  />
);

const TabsTab = ({
  className,
  ...props
}: StyledComponentProps<typeof TabsPrimitive.Tab>) => (
  <TabsPrimitive.Tab
    data-slot="tabs-tab"
    className={useTabsSlots().tab({ className })}
    {...props}
  />
);

const TabsPanel = ({
  className,
  ...props
}: StyledComponentProps<typeof TabsPrimitive.Panel>) => (
  <TabsPrimitive.Panel
    data-slot="tabs-panel"
    className={useTabsSlots().panel({ className })}
    {...props}
  />
);

const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Panel: TabsPanel,
  Tab: TabsTab,
});

export { Tabs, tabsVariants };
