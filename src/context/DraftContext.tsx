import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";
import { getCurrentWorkspaceId } from "../types/workspace";

export type DraftStatus = "draft" | "approved" | "scheduled";

export type PlatformType = "tiktok" | "youtube";

export type ContentType =
  | "video_script"
  | "caption"
  | "hook_ideas"
  | "top_5_list";

export interface Draft {
  id: string;
  title: string;
  platform: PlatformType;
  contentType: ContentType;
  tone: string;
  creativity: number;
  body: string;
  status: DraftStatus;
  createdAt: string;
  updatedAt: string;
  workspaceId: string; // workspaceId prepares this entity for multi-workspace support
}

export interface DraftContextValue {
  drafts: Draft[];
  currentDraft: Draft | null;
  createDraft(input: {
    platform: PlatformType;
    contentType: ContentType;
    tone: string;
    creativity: number;
    body: string;
  }): Draft;
  setCurrentDraftById(id: string): void;
  updateCurrentDraft(
    partial: Partial<
      Pick<Draft, "title" | "body" | "tone" | "contentType" | "platform" | "status">
    >
  ): void;
  setStatusForCurrent(status: DraftStatus): void;
  discardCurrent(): void;
}

const DraftContext = createContext<DraftContextValue | undefined>(undefined);

interface DraftProviderProps {
  children: ReactNode;
}

export const DraftProvider: React.FC<DraftProviderProps> = ({ children }) => {
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [currentDraft, setCurrentDraft] = useState<Draft | null>(null);

  const createDraft: DraftContextValue["createDraft"] = ({
    platform,
    contentType,
    tone,
    creativity,
    body,
  }) => {
    const id = Date.now().toString();
    const now = new Date().toISOString();
    const defaultTitle = body.trim().slice(0, 40) || "Untitled draft";
    const workspaceId = getCurrentWorkspaceId();

    const draft: Draft = {
      id,
      title: defaultTitle,
      platform,
      contentType,
      tone,
      creativity,
      body,
      status: "draft",
      createdAt: now,
      updatedAt: now,
      workspaceId,
    };

    setDrafts((prev) => [...prev, draft]);
    setCurrentDraft(draft);

    return draft;
  };

  const setCurrentDraftById: DraftContextValue["setCurrentDraftById"] = (id) => {
    setCurrentDraft((prevCurrent) => {
      if (prevCurrent?.id === id) return prevCurrent;
      return drafts.find((draft) => draft.id === id) ?? null;
    });
  };

  const updateCurrentDraft: DraftContextValue["updateCurrentDraft"] = (partial) => {
    setCurrentDraft((prev) => {
      if (!prev) return prev;

      const updated: Draft = {
        ...prev,
        ...partial,
        updatedAt: new Date().toISOString(),
      };

      setDrafts((prevDrafts) =>
        prevDrafts.map((draft) => (draft.id === updated.id ? updated : draft))
      );

      return updated;
    });
  };

  const setStatusForCurrent: DraftContextValue["setStatusForCurrent"] = (
    status
  ) => {
    updateCurrentDraft({ status });
  };

  const discardCurrent: DraftContextValue["discardCurrent"] = () => {
    setCurrentDraft((prev) => {
      if (!prev) return prev;

      setDrafts((prevDrafts) =>
        prevDrafts.filter((draft) => draft.id !== prev.id)
      );

      return null;
    });
  };

  return (
    <DraftContext.Provider
      value={{
        drafts,
        currentDraft,
        createDraft,
        setCurrentDraftById,
        updateCurrentDraft,
        setStatusForCurrent,
        discardCurrent,
      }}
    >
      {children}
    </DraftContext.Provider>
  );
};

export const useDraftContext = (): DraftContextValue => {
  const ctx = useContext(DraftContext);

  if (!ctx) {
    throw new Error("useDraftContext must be used within a DraftProvider");
  }

  return ctx;
};


