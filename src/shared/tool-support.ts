import type { CallToolResult } from '@modelcontextprotocol/server';
import type { ToolMetadata } from 'xmcp';

/** Build the shared non-mutating annotation contract for WHOOP read tools. */
export function readOnlyAnnotations(
  title: string,
): NonNullable<ToolMetadata['annotations']> {
  return {
    title,
    readOnlyHint: true,
    destructiveHint: false,
    idempotentHint: true,
  };
}

/** Build a fresh MCP text envelope for either response path. */
function textResponse(text: string): CallToolResult {
  return {
    content: [
      {
        type: 'text',
        text,
      },
    ],
  };
}

/** Wrap a JSON-serializable object in the MCP text response shape. */
export function jsonTextResponse(value: object): CallToolResult {
  return textResponse(JSON.stringify(value, null, 2)!);
}

/** Preserve the tools' existing error response wording and fallback. */
export function errorTextResponse(error: unknown): CallToolResult {
  return {
    ...textResponse(
      `Error: ${error instanceof Error ? error.message : 'Unknown error occurred'}`,
    ),
    isError: true,
  };
}
