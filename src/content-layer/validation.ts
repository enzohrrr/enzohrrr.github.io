import type { ZodError } from "zod";

const ROOT_PATH_LABEL = "(root)";

export function describeSchemaIssues(error: ZodError): string {
  return error.issues
    .map((issue) => {
      const fieldPath = issue.path.join(".") || ROOT_PATH_LABEL;

      return `  - ${fieldPath}: ${issue.message}`;
    })
    .join("\n");
}
