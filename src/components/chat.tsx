"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useMemo, useState } from "react";

// The panel pulls in a markdown renderer, so load it only when someone asks.
const ChatPanel = dynamic(() => import("@/components/chat-panel"), { ssr: false });

const ChatContext = createContext({ openChat: () => {} });

export const useChat = () => useContext(ChatContext);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [wasOpened, setWasOpened] = useState(false);

  const openChat = useCallback(() => {
    setWasOpened(true);
    setIsOpen(true);
  }, []);
  const closeChat = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ openChat }), [openChat]);

  return (
    <ChatContext.Provider value={value}>
      {children}
      {/* Stays mounted once opened, so closing it keeps the conversation. */}
      {wasOpened && <ChatPanel isOpen={isOpen} onClose={closeChat} />}
    </ChatContext.Provider>
  );
}
