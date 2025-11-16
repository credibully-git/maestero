export type Workspace = {
  id: string;
  name: string;
  createdAt?: string;
};

// For now the app behaves as a single-workspace app using this default id.
// TODO: Derive workspaceId from authenticated user and workspace switcher.
export const DEFAULT_WORKSPACE_ID = "default-workspace";

export function getCurrentWorkspaceId(): string {
  return DEFAULT_WORKSPACE_ID;
}



