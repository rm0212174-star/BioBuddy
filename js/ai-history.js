/**
 * ==============================================================================
 * BioBuddy - Persistent AI Chat History Manager
 * File: js/ai-history.js
 *
 * Features:
 * - Persistent conversation threads & history management.
 * - Automatic semantic title generation from the student's initial question.
 * - Dual-layer storage: Supabase Cloud Database (with Row Level Security)
 *   when authenticated, with immediate fallback to localStorage for guests.
 * - ZERO Daily Allowance Cost: Browsing, switching, and reopening conversations
 *   never makes requests to generative tutor chat endpoints or decrements student question limits.
 * - Fully isolated by authenticated user_id with privacy protection.
 * ==============================================================================
 */

(function (root) {
  'use strict';

  const GUEST_CONV_KEY = 'biobuddy_guest_ai_conversations';
  const GUEST_MSG_PREFIX = 'biobuddy_guest_ai_msgs_';

  class BioBuddyAiHistory {
    constructor() {
      this.activeConversationId = null;
      this.conversationsCache = [];
      this.messagesCache = new Map();
      this.cloudSyncSucceeded = false;
    }

    /**
     * Resolves the active user ID from Supabase Auth or falls back to 'guest'.
     */
    getUserId() {
      if (typeof window !== 'undefined' && window.BioBuddyAuth) {
        if (typeof window.BioBuddyAuth.getUser === 'function') {
          const user = window.BioBuddyAuth.getUser();
          if (user && user.id) return user.id;
        }
      }
      return 'guest';
    }

    /**
     * Checks if authenticated with a working Supabase client.
     */
    isCloudSyncAvailable() {
      if (typeof window !== 'undefined' && window.BioBuddyAuth) {
        return Boolean(window.BioBuddyAuth.configured && window.BioBuddyAuth.client && this.getUserId() !== 'guest');
      }
      return false;
    }

    /**
     * Provides a truthful status description of active storage mode.
     * Failsafe: never claims cloud sync unless a cloud query genuinely succeeded.
     * @returns {string}
     */
    getStorageStatusDescription() {
      if (this.cloudSyncSucceeded) {
        return 'Cloud Synced with Scholar Account';
      }
      if (this.getUserId() !== 'guest') {
        return 'Saved Locally (Cloud sync unavailable)';
      }
      return 'Saved Locally in Guest Mode';
    }

    /**
     * Generates a concise, readable conversation title from the first question.
     * Truncates at natural word boundaries up to ~38 characters with ellipsis.
     * @param {string} prompt
     * @returns {string}
     */
    generateTitle(prompt) {
      if (!prompt || typeof prompt !== 'string') return 'New Conversation';
      let raw = prompt;
      if (typeof window !== 'undefined' && window.BioBuddyScientific && typeof window.BioBuddyScientific.cleanPlainText === 'function') {
        raw = window.BioBuddyScientific.cleanPlainText(raw);
      }
      const clean = raw
        .replace(/^[#*>\-\s`]+/, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (!clean) return 'New Conversation';

      const maxLen = 38;
      if (clean.length <= maxLen) {
        return clean.charAt(0).toUpperCase() + clean.slice(1);
      }

      const sliced = clean.slice(0, maxLen);
      const lastSpace = sliced.lastIndexOf(' ');
      const boundary = (lastSpace > 20) ? lastSpace : maxLen;
      return (sliced.slice(0, boundary).trim() + '...').replace(/^./, str => str.toUpperCase());
    }

    /**
     * Loads conversation list for the active user.
     * Prioritizes Supabase RLS query with offline localStorage fallback.
     * @returns {Promise<Array<{id: string, title: string, created_at: string, updated_at: string}>>}
     */
    async loadConversations() {
      const userId = this.getUserId();
      const localKey = userId === 'guest' ? GUEST_CONV_KEY : `biobuddy_ai_convs_${userId}`;

      // 1. Try Supabase Cloud query if authenticated
      if (this.isCloudSyncAvailable()) {
        try {
          const { data, error } = await window.BioBuddyAuth.client
            .from('ai_chat_conversations')
            .select('id, user_id, title, created_at, updated_at')
            .order('updated_at', { ascending: false });

          if (!error && Array.isArray(data)) {
            this.cloudSyncSucceeded = true;
            this.conversationsCache = data;
            try {
              localStorage.setItem(localKey, JSON.stringify(data));
            } catch (_) {}
            return data;
          } else {
            this.cloudSyncSucceeded = false;
          }
        } catch (_) {
          this.cloudSyncSucceeded = false;
        }
      } else {
        this.cloudSyncSucceeded = false;
      }

      // 2. Fall back to localStorage
      try {
        const raw = localStorage.getItem(localKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            this.conversationsCache = parsed;
            return parsed;
          }
        }
      } catch (_) {}

      this.conversationsCache = [];
      return [];
    }

    /**
     * Loads thread messages for a specific conversation.
     * @param {string} conversationId
     * @returns {Promise<Array<{id: string, conversation_id: string, role: string, content: string, created_at: string}>>}
     */
    async loadMessages(conversationId) {
      if (!conversationId) return [];
      const userId = this.getUserId();
      const localKey = userId === 'guest'
        ? `${GUEST_MSG_PREFIX}${conversationId}`
        : `biobuddy_ai_msgs_${userId}_${conversationId}`;

      // 1. Try Supabase Cloud query if authenticated
      if (this.isCloudSyncAvailable()) {
        try {
          const { data, error } = await window.BioBuddyAuth.client
            .from('ai_chat_messages')
            .select('id, conversation_id, user_id, role, content, created_at')
            .eq('conversation_id', conversationId)
            .order('created_at', { ascending: true });

          if (!error && Array.isArray(data)) {
            this.cloudSyncSucceeded = true;
            this.messagesCache.set(conversationId, data);
            try {
              localStorage.setItem(localKey, JSON.stringify(data));
            } catch (_) {}
            return data;
          }
        } catch (_) {}
      }

      // 2. Fall back to localStorage
      try {
        const raw = localStorage.getItem(localKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            this.messagesCache.set(conversationId, parsed);
            return parsed;
          }
        }
      } catch (_) {}

      return [];
    }

    /**
     * Creates a new conversation thread using the first question prompt.
     * @param {string} firstPrompt
     * @returns {Promise<{id: string, title: string, created_at: string, updated_at: string}>}
     */
    async createConversation(firstPrompt) {
      const userId = this.getUserId();
      const title = this.generateTitle(firstPrompt);
      const now = new Date().toISOString();
      const newConv = {
        id: (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function')
          ? crypto.randomUUID()
          : `conv_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        user_id: userId === 'guest' ? null : userId,
        title,
        created_at: now,
        updated_at: now
      };

      // 1. Save in Supabase if authenticated
      if (this.isCloudSyncAvailable()) {
        try {
          const { data, error } = await window.BioBuddyAuth.client
            .from('ai_chat_conversations')
            .insert({
              id: newConv.id,
              user_id: userId,
              title: newConv.title,
              created_at: newConv.created_at,
              updated_at: newConv.updated_at
            })
            .select()
            .single();

          if (!error && data) {
            newConv.id = data.id;
          }
        } catch (_) {}
      }

      // 2. Update local cache & storage
      const localKey = userId === 'guest' ? GUEST_CONV_KEY : `biobuddy_ai_convs_${userId}`;
      this.conversationsCache = [newConv, ...this.conversationsCache.filter(c => c.id !== newConv.id)];
      try {
        localStorage.setItem(localKey, JSON.stringify(this.conversationsCache));
      } catch (_) {}

      this.activeConversationId = newConv.id;
      return newConv;
    }

    /**
     * Saves a message to the specified conversation thread.
     * @param {string} conversationId
     * @param {'user'|'model'|'assistant'} role
     * @param {string} content
     */
    async saveMessage(conversationId, role, content) {
      if (!conversationId || !content) return null;
      const userId = this.getUserId();
      const now = new Date().toISOString();
      const normalizedRole = (role === 'assistant') ? 'model' : role;

      const newMsg = {
        id: (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function')
          ? crypto.randomUUID()
          : `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        conversation_id: conversationId,
        user_id: userId === 'guest' ? null : userId,
        role: normalizedRole,
        content: content,
        created_at: now
      };

      // 1. Save in Supabase if authenticated
      if (this.isCloudSyncAvailable()) {
        try {
          await window.BioBuddyAuth.client
            .from('ai_chat_messages')
            .insert({
              id: newMsg.id,
              conversation_id: conversationId,
              user_id: userId,
              role: normalizedRole,
              content: content,
              created_at: now
            });

          // Touch conversation updated_at
          await window.BioBuddyAuth.client
            .from('ai_chat_conversations')
            .update({ updated_at: now })
            .eq('id', conversationId);
        } catch (_) {}
      }

      // 2. Update local storage
      const localKey = userId === 'guest'
        ? `${GUEST_MSG_PREFIX}${conversationId}`
        : `biobuddy_ai_msgs_${userId}_${conversationId}`;
      const existing = this.messagesCache.get(conversationId) || [];
      const updated = [...existing, newMsg];
      this.messagesCache.set(conversationId, updated);
      try {
        localStorage.setItem(localKey, JSON.stringify(updated));
      } catch (_) {}

      // Touch in conversations cache
      const conv = this.conversationsCache.find(c => c.id === conversationId);
      if (conv) {
        conv.updated_at = now;
        const convKey = userId === 'guest' ? GUEST_CONV_KEY : `biobuddy_ai_convs_${userId}`;
        try {
          localStorage.setItem(convKey, JSON.stringify(this.conversationsCache));
        } catch (_) {}
      }

      return newMsg;
    }

    /**
     * Deletes a conversation and its messages.
     * @param {string} conversationId
     */
    async deleteConversation(conversationId) {
      if (!conversationId) return false;
      const userId = this.getUserId();

      // 1. Delete in Supabase if authenticated (cascade deletes messages)
      if (this.isCloudSyncAvailable()) {
        try {
          await window.BioBuddyAuth.client
            .from('ai_chat_conversations')
            .delete()
            .eq('id', conversationId);
        } catch (_) {}
      }

      // 2. Remove from local storage
      const convKey = userId === 'guest' ? GUEST_CONV_KEY : `biobuddy_ai_convs_${userId}`;
      const msgKey = userId === 'guest'
        ? `${GUEST_MSG_PREFIX}${conversationId}`
        : `biobuddy_ai_msgs_${userId}_${conversationId}`;

      this.conversationsCache = this.conversationsCache.filter(c => c.id !== conversationId);
      this.messagesCache.delete(conversationId);

      try {
        localStorage.setItem(convKey, JSON.stringify(this.conversationsCache));
        localStorage.removeItem(msgKey);
      } catch (_) {}

      if (this.activeConversationId === conversationId) {
        this.activeConversationId = null;
      }

      return true;
    }

    /**
     * Clears all conversations and messages for current user.
     */
    async clearAll() {
      const userId = this.getUserId();

      if (this.isCloudSyncAvailable()) {
        try {
          await window.BioBuddyAuth.client
            .from('ai_chat_conversations')
            .delete()
            .eq('user_id', userId);
        } catch (_) {}
      }

      const convKey = userId === 'guest' ? GUEST_CONV_KEY : `biobuddy_ai_convs_${userId}`;
      this.conversationsCache.forEach(c => {
        const mKey = userId === 'guest' ? `${GUEST_MSG_PREFIX}${c.id}` : `biobuddy_ai_msgs_${userId}_${c.id}`;
        try { localStorage.removeItem(mKey); } catch (_) {}
      });

      this.conversationsCache = [];
      this.messagesCache.clear();
      this.activeConversationId = null;

      try {
        localStorage.removeItem(convKey);
      } catch (_) {}

      return true;
    }

    getActiveConversationId() {
      return this.activeConversationId;
    }

    setActiveConversationId(id) {
      this.activeConversationId = id;
    }
  }

  // Export singleton to global namespace
  root.BioBuddyAiHistory = new BioBuddyAiHistory();

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = BioBuddyAiHistory;
  }
})(typeof window !== 'undefined' ? window : global);
