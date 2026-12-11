import { readFile } from "node:fs/promises";
import path from "node:path";

import { parseDesignMd } from "agent-typography-inspector/design-md";
import type { DesignSpec } from "agent-typography-inspector/design-md";

import { TypographyDesignSource } from "./typography-design-context";
import { typographyInspectorConfig } from "./typography-inspector-config";

const designPath = path.join(process.cwd(), "..", "..", "design.md");

const loadTypographyDesign = async (): Promise<DesignSpec | undefined> => {
  let markdown = "";

  try {
    markdown = await readFile(designPath, "utf-8");
  } catch {
    return undefined;
  }

  const spec = parseDesignMd(markdown);

  return {
    ...spec,
    roles: spec.roles.filter((role) =>
      Object.hasOwn(typographyInspectorConfig.roles, role.id)
    ),
  };
};

export const ArticleTypographyDesign = async () => {
  const design = await loadTypographyDesign();

  return design ? <TypographyDesignSource design={design} /> : null;
};
