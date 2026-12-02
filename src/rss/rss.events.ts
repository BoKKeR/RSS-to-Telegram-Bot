// "failures": auto-disabled after too many fetch errors, re-checked periodically
// "chat": the bot can no longer post to the chat
export type DisabledReason = "failures" | "chat";

export interface RssEvents {
  disableAllFeeds: {
    chatId: number;
    disable: boolean;
    reason?: DisabledReason;
  };
  disableFeed: {
    chatId: number;
    name: string;
    disable: boolean;
    reason?: DisabledReason;
  };
  migrateChat: { chatId: number; newChatId: number };
}
