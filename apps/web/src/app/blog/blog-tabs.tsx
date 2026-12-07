"use client";

import { Tabs } from "@personal-site/ui/components/tabs";
import { cn } from "@personal-site/ui/lib/utils";
import type { ReactNode } from "react";

export const BlogTabs = ({
  articles,
  shortPosts,
}: {
  articles: ReactNode;
  shortPosts: ReactNode;
}) => (
  <Tabs
    defaultValue="articles"
    className={cn(
      "min-w-0",
      "[--foreground:var(--color-ink)] [--muted-foreground:var(--blog-supporting-text)]",
      "[--border:var(--blog-rule)] [--ring:var(--blog-accent)]"
    )}
    id="post-types"
    tabIndex={-1}
  >
    <Tabs.List aria-label="Post type" className="max-w-[42rem]">
      <Tabs.Tab value="articles">Articles</Tabs.Tab>
      <Tabs.Tab value="short-posts">Short posts</Tabs.Tab>
    </Tabs.List>
    <Tabs.Panel value="articles" keepMounted>
      {articles}
    </Tabs.Panel>
    <Tabs.Panel value="short-posts" keepMounted>
      {shortPosts}
    </Tabs.Panel>
  </Tabs>
);
