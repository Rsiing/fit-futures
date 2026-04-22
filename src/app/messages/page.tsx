'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Send, ChevronLeft } from 'lucide-react';
import { USERS, LISTINGS } from '@/data/listings';

const CONVERSATIONS = [
  {
    id: 'c1',
    participant: USERS[4],
    listing: { id: 'l1', title: 'Nike Air Jordan 1 Retro High OG "Chicago"', price: 420, image: LISTINGS[0].images[0] },
    messages: [
      { id: 'm1', senderId: USERS[4].id, text: 'Hey, is the Chicago still available?', timestamp: '2026-04-22T10:30:00', read: true },
      { id: 'm2', senderId: 'me', text: 'Yes it is! Just listed it yesterday.', timestamp: '2026-04-22T10:35:00', read: true },
      { id: 'm3', senderId: USERS[4].id, text: 'Would you take £400?', timestamp: '2026-04-22T10:38:00', read: false },
    ],
    unread: 1,
  },
  {
    id: 'c2',
    participant: USERS[1],
    listing: { id: 'l7', title: 'Off-White x Nike Air Force 1 "The Ten"', price: 750, image: LISTINGS[6].images[0] },
    messages: [
      { id: 'm4', senderId: USERS[1].id, text: 'Can you provide more photos of the toe box?', timestamp: '2026-04-21T16:00:00', read: true },
      { id: 'm5', senderId: 'me', text: 'Sure! No creasing at all, like new.', timestamp: '2026-04-21T16:15:00', read: true },
      { id: 'm6', senderId: USERS[1].id, text: 'Perfect, I\'ll take them. Sending payment now.', timestamp: '2026-04-21T16:30:00', read: true },
    ],
    unread: 0,
  },
  {
    id: 'c3',
    participant: USERS[2],
    listing: { id: 'l2', title: 'Supreme Box Logo Hoodie FW23 – Black', price: 380, image: LISTINGS[1].images[0] },
    messages: [
      { id: 'm7', senderId: USERS[2].id, text: 'Is this a Large or a fitting large?', timestamp: '2026-04-20T09:00:00', read: true },
      { id: 'm8', senderId: 'me', text: 'Fits true to size, standard Supreme L.', timestamp: '2026-04-20T09:10:00', read: true },
    ],
    unread: 0,
  },
];

export default function MessagesPage() {
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [conversations, setConversations] = useState(CONVERSATIONS);
  const [newMessage, setNewMessage] = useState('');
  const [showList, setShowList] = useState(true);

  const activeConv = conversations.find((c) => c.id === activeConvId) ?? null;

  function openConv(id: string) {
    setActiveConvId(id);
    setShowList(false);
    setConversations((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, unread: 0, messages: c.messages.map((m) => ({ ...m, read: true })) }
          : c
      )
    );
  }

  function sendMessage() {
    if (!newMessage.trim() || !activeConvId) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConvId
          ? {
              ...c,
              messages: [
                ...c.messages,
                {
                  id: `m${Date.now()}`,
                  senderId: 'me',
                  text: newMessage.trim(),
                  timestamp: new Date().toISOString(),
                  read: true,
                },
              ],
            }
          : c
      )
    );
    setNewMessage('');
  }

  function formatTime(iso: string) {
    const d = new Date(iso);
    return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  }

  function formatDate(iso: string) {
    const d = new Date(iso);
    const today = new Date();
    if (d.toDateString() === today.toDateString()) return 'Today';
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  }

  const totalUnread = conversations.reduce((sum, c) => sum + c.unread, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        Messages
        {totalUnread > 0 && (
          <span className="text-sm font-semibold bg-[#00FF40] text-[#111] px-2 py-0.5 rounded-full">
            {totalUnread} new
          </span>
        )}
      </h1>

      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl overflow-hidden flex h-[70vh]">
        {/* Conversation list */}
        <div
          className={`w-full sm:w-80 border-r border-[#2a2a2a] flex-shrink-0 flex flex-col overflow-hidden ${
            !showList ? 'hidden sm:flex' : 'flex'
          }`}
        >
          <div className="p-4 border-b border-[#2a2a2a]">
            <p className="text-xs font-bold uppercase tracking-widest text-[#555]">Conversations</p>
          </div>
          <div className="overflow-y-auto flex-1">
            {conversations.map((conv) => {
              const last = conv.messages[conv.messages.length - 1];
              return (
                <button
                  key={conv.id}
                  onClick={() => openConv(conv.id)}
                  className={`w-full text-left p-4 border-b border-[#1e1e1e] hover:bg-[#222] transition-colors ${
                    activeConvId === conv.id ? 'bg-[#222] border-l-2 border-l-[#00FF40]' : ''
                  }`}
                >
                  <div className="flex gap-3">
                    <div className="relative flex-shrink-0">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-[#2a2a2a]">
                        <Image src={conv.participant.avatar} alt="" width={40} height={40} />
                      </div>
                      {conv.unread > 0 && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#00FF40] text-[#111] text-[9px] font-bold rounded-full flex items-center justify-center">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <p className="text-sm font-semibold text-white truncate">@{conv.participant.username}</p>
                        <p className="text-[10px] text-[#444] ml-2 flex-shrink-0">{formatDate(last.timestamp)}</p>
                      </div>
                      <p className="text-xs text-[#555] truncate mt-0.5">{conv.listing.title}</p>
                      <p className={`text-xs truncate mt-0.5 ${conv.unread > 0 ? 'text-white font-medium' : 'text-[#444]'}`}>
                        {last.senderId === 'me' ? 'You: ' : ''}{last.text}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chat area */}
        <div className={`flex-1 flex flex-col min-w-0 ${showList && !activeConv ? 'hidden sm:flex' : 'flex'}`}>
          {activeConv ? (
            <>
              {/* Chat header */}
              <div className="p-4 border-b border-[#2a2a2a] flex items-center gap-3">
                <button
                  onClick={() => setShowList(true)}
                  className="sm:hidden p-1 text-[#555] hover:text-white"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="w-9 h-9 rounded-full overflow-hidden bg-[#2a2a2a] flex-shrink-0">
                  <Image src={activeConv.participant.avatar} alt="" width={36} height={36} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm">@{activeConv.participant.username}</p>
                  <p className="text-[11px] text-[#555] truncate">{activeConv.listing.title}</p>
                </div>
                <Link
                  href={`/listings/${activeConv.listing.id}`}
                  className="flex items-center gap-2 bg-[#111] border border-[#2a2a2a] rounded-xl p-2 hover:border-[#00FF40]/50 transition-colors flex-shrink-0"
                >
                  <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-[#2a2a2a]">
                    <Image src={activeConv.listing.image} alt="" fill className="object-cover" sizes="32px" />
                  </div>
                  <span className="text-xs font-bold text-white hidden sm:block">£{activeConv.listing.price}</span>
                </Link>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {activeConv.messages.map((msg) => {
                  const isMe = msg.senderId === 'me';
                  return (
                    <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                          isMe
                            ? 'bg-[#00FF40] text-[#111] rounded-tr-sm'
                            : 'bg-[#2a2a2a] text-white rounded-tl-sm'
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{msg.text}</p>
                        <p className={`text-[10px] mt-1 ${isMe ? 'text-[#111]/60 text-right' : 'text-[#555]'}`}>
                          {formatTime(msg.timestamp)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Message input */}
              <div className="p-4 border-t border-[#2a2a2a]">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Type a message…"
                    className="flex-1 bg-[#111] border border-[#2a2a2a] rounded-full px-4 py-2.5 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#00FF40] transition-colors"
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!newMessage.trim()}
                    className="w-10 h-10 rounded-full bg-[#00FF40] hover:bg-[#00e639] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors flex-shrink-0"
                  >
                    <Send className="w-4 h-4 text-[#111]" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <p className="text-4xl mb-4">💬</p>
              <p className="font-semibold text-white mb-2">Select a conversation</p>
              <p className="text-sm text-[#555]">Choose a conversation from the left to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
