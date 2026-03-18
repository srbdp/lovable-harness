// Lovable-specific structural conventions.
// Enforces: no hardcoded colors, component size limits, security zone separation.

import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";

const PROJECT_ROOT = path.resolve(__dirname, "../..");

function findFiles(dir: string, ext: string[]): string[] {
  const results: string[] = [];
  const searchDir = path.join(PROJECT_ROOT, dir);
  if (!fs.existsSync(searchDir)) return results;

  function walk(d: string) {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const fullPath = path.join(d, entry.name);
      if (entry.isDirectory() && !entry.name.startsWith(".") && entry.name !== "node_modules") {
        walk(fullPath);
      } else if (entry.isFile() && ext.some((e) => entry.name.endsWith(e))) {
        results.push(fullPath);
      }
    }
  }

  walk(searchDir);
  return results;
}

// ─── Design Token Enforcement ────────────────────────────

describe("Design tokens", () => {
  it("no hardcoded colors in components or pages", () => {
    const files = [
      ...findFiles("src/components", [".tsx", ".jsx"]),
      ...findFiles("src/pages", [".tsx", ".jsx"]),
    ];

    const violations: { file: string; line: number; text: string; match: string }[] = [];

    // Patterns that indicate hardcoded colors
    const colorPatterns = [
      { regex: /#[0-9a-fA-F]{3,8}\b/, name: "hex color" },
      { regex: /\brgba?\s*\(/, name: "rgb/rgba" },
      { regex: /\bhsl\s*\(\s*\d/, name: "hsl with literal values" },
    ];

    for (const file of files) {
      const lines = fs.readFileSync(file, "utf-8").split("\n");
      lines.forEach((text, index) => {
        const trimmed = text.trim();
        // Skip comments
        if (trimmed.startsWith("//") || trimmed.startsWith("*") || trimmed.startsWith("/*")) return;

        for (const pattern of colorPatterns) {
          const match = text.match(pattern.regex);
          if (match) {
            // Allow hsl(var(...)) — that's using tokens correctly
            if (pattern.name === "hsl with literal values" && text.includes("hsl(var(")) continue;
            // Allow colors in comments
            if (trimmed.startsWith("//") || trimmed.startsWith("*")) continue;

            violations.push({
              file: path.relative(PROJECT_ROOT, file),
              line: index + 1,
              text: trimmed.substring(0, 80),
              match: `${pattern.name}: ${match[0]}`,
            });
          }
        }
      });
    }

    if (violations.length > 0) {
      const report = violations
        .map((v) => `  ${v.file}:${v.line} — ${v.match}\n    ${v.text}`)
        .join("\n");
      expect.fail(
        `Found ${violations.length} hardcoded color(s) in components/pages:\n${report}\n\n` +
        `Fix: Use CSS custom properties instead. Example: hsl(var(--primary)) or text-primary class.\n` +
        `See .claude/rules/design-system.md for details.`
      );
    }
  });
});

// ─── Component Size ──────────────────────────────────────

describe("Component size", () => {
  it("components should be under 150 lines", () => {
    const files = [
      ...findFiles("src/components", [".tsx", ".jsx"]),
      ...findFiles("src/pages", [".tsx", ".jsx"]),
    ];

    const oversized: { file: string; lines: number }[] = [];
    const MAX_LINES = 150;

    for (const file of files) {
      const content = fs.readFileSync(file, "utf-8");
      const lineCount = content.split("\n").length;

      if (lineCount > MAX_LINES) {
        oversized.push({
          file: path.relative(PROJECT_ROOT, file),
          lines: lineCount,
        });
      }
    }

    if (oversized.length > 0) {
      const report = oversized
        .map((v) => `  ${v.file}: ${v.lines} lines (max ${MAX_LINES})`)
        .join("\n");
      expect.fail(
        `Found ${oversized.length} oversized component(s):\n${report}\n\n` +
        `Fix: Split large components into smaller, focused components.\n` +
        `See .claude/rules/frontend.md for component guidelines.`
      );
    }
  });
});

// ─── Security Zone Separation ────────────────────────────

describe("Security zones", () => {
  it("Blue Zone (src/) must not reference service role key", () => {
    const files = [
      ...findFiles("src", [".ts", ".tsx", ".js", ".jsx"]),
    ];

    const violations: { file: string; line: number; text: string }[] = [];

    for (const file of files) {
      const lines = fs.readFileSync(file, "utf-8").split("\n");
      lines.forEach((text, index) => {
        if (text.includes("SUPABASE_SERVICE_ROLE_KEY") || text.includes("service_role")) {
          // Allow comments explaining the restriction
          const trimmed = text.trim();
          if (trimmed.startsWith("//") || trimmed.startsWith("*")) return;

          violations.push({
            file: path.relative(PROJECT_ROOT, file),
            line: index + 1,
            text: trimmed.substring(0, 80),
          });
        }
      });
    }

    if (violations.length > 0) {
      const report = violations
        .map((v) => `  ${v.file}:${v.line} — ${v.text}`)
        .join("\n");
      expect.fail(
        `Found ${violations.length} service role key reference(s) in Blue Zone (src/):\n${report}\n\n` +
        `SECURITY: The service role key bypasses RLS. It must ONLY be used in Red Zone (supabase/functions/).\n` +
        `Fix: Use the anon key (VITE_SUPABASE_ANON_KEY) in client code and rely on RLS policies.\n` +
        `See docs/ARCHITECTURE.md for zone separation details.`
      );
    }
  });

  it("Red Zone (supabase/functions/) must not import from src/", () => {
    const files = findFiles("supabase/functions", [".ts", ".tsx", ".js", ".jsx"]);

    const violations: { file: string; line: number; text: string }[] = [];

    for (const file of files) {
      const lines = fs.readFileSync(file, "utf-8").split("\n");
      lines.forEach((text, index) => {
        // Check for imports from src/ or @/ alias
        if (/from\s+['"].*(?:\.\.\/)+src\//.test(text) || /from\s+['"]@\//.test(text)) {
          const trimmed = text.trim();
          if (trimmed.startsWith("//")) return;

          violations.push({
            file: path.relative(PROJECT_ROOT, file),
            line: index + 1,
            text: trimmed.substring(0, 80),
          });
        }
      });
    }

    if (violations.length > 0) {
      const report = violations
        .map((v) => `  ${v.file}:${v.line} — ${v.text}`)
        .join("\n");
      expect.fail(
        `Found ${violations.length} cross-zone import(s) in Red Zone (supabase/functions/):\n${report}\n\n` +
        `SECURITY: Edge Functions run in Deno, not the browser. They cannot share code with src/.\n` +
        `Fix: Duplicate shared types if needed, or publish a shared package.\n` +
        `See docs/ARCHITECTURE.md for zone separation details.`
      );
    }
  });
});
