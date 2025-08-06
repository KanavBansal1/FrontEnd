import { useEffect, useState, useRef, useCallback } from 'react';
import socket from '../socket';
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt, FaPaperPlane, FaSmile } from 'react-icons/fa';
import { IoMdSend } from 'react-icons/io';
import EmojiPicker from 'emoji-picker-react';
import { supabase } from '../lib/supabase';
import { motion } from 'framer-motion';

export default function Chat() {
  const [user, setUser] = useState(null);
  const [msg, setMsg] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const emojiButtonRef = useRef(null);
  const emojiPickerRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  // Creme theme
  const chatThemes = {
    bff: {
      bg: 'from-creme-accent to-pink-200',
      button: 'bg-creme-accent hover:bg-pink-300',
      bubble: 'bg-white/90',
      text: 'text-creme-brown',
    },
    bf: {
      bg: 'from-creme-accent to-rose-200',
      button: 'bg-creme-accent hover:bg-rose-300',
      bubble: 'bg-white/90',
      text: 'text-creme-brown',
    },
    gf: {
      bg: 'from-creme-accent to-creme-rose',
      button: 'bg-creme-accent hover:bg-creme-rose',
      bubble: 'bg-white/90',
      text: 'text-creme-brown',
    },
    other: {
      bg: 'from-creme-accent to-creme-dark',
      button: 'bg-creme-accent hover:bg-creme-dark',
      bubble: 'bg-white/90',
      text: 'text-creme-brown',
    },
  };

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (!userData) {
      navigate('/');
      return;
    }
    setUser(userData);
  }, [navigate]);

  const currentTheme = chatThemes[user?.chatType || 'other'] || chatThemes.other;

 
  const fetchMessages = useCallback(async () => {
    if (!user?.room) {
      console.log('No room specified');
      return;
    }
    
    try {
      console.log('Fetching messages for room:', user.room);
      setLoading(true);
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('room', user.room)
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error fetching messages:', error);
        throw error;
      }
      
      console.log('Messages from database:', data);
      setMessages(data || []);
      console.log('Messages state updated. Current messages:', messages);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  }, [user?.room]);

  useEffect(() => {
    if (!user) return;

   
    const loadMessages = async () => {
      try {
        await fetchMessages();
      } catch (error) {
        console.error('Error loading messages:', error);
      }
    };
    
    loadMessages();

    const waitForSocketConnection = () => {
      if (socket.connected) {
        joinRoom();
      } else {
        socket.once('connect', () => {
          console.log('Socket connected, joining room...');
          joinRoom();
        });
      }
    };

    const joinRoom = () => {
      socket.emit('join_room', { 
        room: user.room,
        username: user.username 
      });
    };

    waitForSocketConnection();
    const handleNewMessage = (newMessage) => {
      console.log('New message received:', newMessage);
      
   
      if (newMessage.isLocal) return;
      
     
      if (newMessage.id) {
        const exists = messages.some(msg => msg.id === newMessage.id);
        if (exists) return;
      }
      
  
      const existsByContent = messages.some(msg => 
        msg.created_at === newMessage.created_at && 
        msg.user_name === newMessage.user_name &&
        msg.text === newMessage.text
      );
      
      if (existsByContent) return;
      
    
      setMessages(prev => {
        const updated = [...prev, newMessage].sort((a, b) => 
          new Date(a.created_at) - new Date(b.created_at)
        );
        return updated;
      });
    };

    
    const setupSocketListeners = () => {
    
      socket.on('receive_message', (newMessage) => {
        console.log('New message received from WebSocket:', newMessage);
        handleNewMessage(newMessage);
      });
      
    
      const handleReconnect = () => {
        console.log('Reconnecting to room...');
        joinRoom();
        loadMessages();
      };
      
      socket.on('reconnect', handleReconnect);
 
      return () => {
        socket.off('receive_message', handleNewMessage);
        socket.off('reconnect', handleReconnect);
      };
    };

    const cleanupSocket = setupSocketListeners();

 
    return () => {
      cleanupSocket();
    };
  }, [user?.room, user?.username]);

  useEffect(() => {
    if (!user?.room) return;

   
    const subscription = supabase
      .channel('messages')
      .on('postgres_changes', 
        { 
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `room=eq.${user.room}`
        }, 
        (payload) => {
          console.log('New message from Supabase:', payload.new);
          handleNewMessage(payload.new);
        }
      )
      .subscribe();
    
    // Cleanup function
    return () => {
      if (subscription) {
        supabase.removeChannel(subscription);
      }
    };
  }, [user?.room]);

  useEffect(() => {
    // Scroll to bottom when messages update
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

 
  const sentMessageIds = useRef(new Set());

  
  const onEmojiClick = (emojiData) => {
    setMsg(prevMsg => prevMsg + emojiData.emoji);
  };

  
  useEffect(() => {
    function handleClickOutside(event) {
      if (emojiButtonRef.current && !emojiButtonRef.current.contains(event.target) &&
          emojiPickerRef.current && !emojiPickerRef.current.contains(event.target)) {
        setShowEmojiPicker(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const sendMessage = async () => {
    if (msg.trim() === '' || !user) return;

    const messageText = msg.trim();
    const tempId = `temp_${Date.now()}`;
    const timestamp = new Date().toISOString();
    
   
    const tempMsg = { 
      id: tempId,
      user_name: user.username,
      room: user.room, 
      text: messageText,
      created_at: timestamp,
      updated_at: timestamp,
      isSending: true
    };
    
    try {
      // 1. Optimistic UI update
      setMessages(prev => [...prev, tempMsg]);
      setMsg('');
      
      // 2. Send via WebSocket first for instant delivery
      socket.emit('send_message', {
        ...tempMsg,
        isLocal: true // Mark as local to handle differently if needed
      });
      
      // 3. Save to Supabase for persistence
      const { data, error } = await supabase
        .from('messages')
        .insert([{
          user_name: user.username,
          room: user.room,
          text: messageText,
          created_at: timestamp
        }])
        .select();

      if (error) throw error;
      
      // 4. Update local message with real ID from database
      if (data && data[0]) {
        const savedMessage = data[0];
        
        // Update the message in local state
        setMessages(prev => 
          prev.map(msg => 
            msg.id === tempId 
              ? { ...savedMessage, isSending: false }
              : msg
          )
        );
        
        // Broadcast the saved message to other clients
        socket.emit('broadcast_message', savedMessage);
      }
      
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Mark as failed in UI
      setMessages(prev => 
        prev.map(msg => 
          msg.id === tempId 
            ? { ...msg, isSending: 'failed', error: 'Failed to send' }
            : msg
        )
      );
      
      // Optionally: Show error to user
      alert('Failed to send message. Please try again.');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') sendMessage();
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-creme">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-creme-brown"></div>
      </div>
    );
  }
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-creme">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-creme-brown mx-auto mb-4"></div>
          <p className="text-creme-brown">Loading messages...</p>
        </div>
      </div>
    );
  }


  return (
    <div className={`min-h-screen flex flex-col bg-gradient-to-br ${currentTheme.bg} to-creme-light transition-colors duration-500`}>
      {/* Header */}
      <motion.header
        className="bg-white/80 backdrop-blur-md border-b border-creme-accent/30 sticky top-0 z-10 shadow"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <button
              onClick={handleLogout}
              className="p-2 rounded-full hover:bg-creme-accent/30 transition-all duration-200 text-creme-brown hover:text-creme-brown/80"
              aria-label="Logout"
              title="Logout"
            >
              <FaSignOutAlt className="h-5 w-5" />
            </button>
            <div className="h-10 w-px bg-creme-accent/30 mx-1"></div>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-creme-accent to-creme-brown flex items-center justify-center text-white font-bold shadow-lg">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-400 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h1 className="text-lg font-bold text-creme-brown">
                  {user?.username || 'Chat'}
                </h1>
                <p className="text-xs text-creme-brown/60 flex items-center">
                  <span className="h-2 w-2 rounded-full bg-green-400 mr-1.5"></span>
                  Active now
                </p>
              </div>
            </div>
          </div>
          <div className="px-3 py-1 bg-creme-accent/20 rounded-full text-xs text-creme-brown">
            Room: <span className="font-mono text-creme-brown font-bold">{user?.room}</span>
          </div>
        </div>
      </motion.header>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-gradient-to-b from-creme-light/60 to-creme/80">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 text-creme-brown/60">
            <div className="h-20 w-20 bg-creme-accent/30 rounded-full flex items-center justify-center mb-4">
              <FaPaperPlane className="h-8 w-8 text-creme-brown/40" />
            </div>
            <h3 className="text-xl font-medium text-creme-brown mb-1">No messages yet</h3>
            <p className="text-sm max-w-md">Send a message to start the conversation!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((m, i) => {
              const isCurrentUser = m.user_name === user?.username;
              const showHeader = i === 0 || messages[i - 1]?.user_name !== m.user_name;
              return (
                <motion.div
                  key={i}
                  className={`group ${showHeader ? 'mt-6 first:mt-0' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.03, duration: 0.4, type: 'spring' }}
                >
                  {showHeader && !isCurrentUser && (
                    <div className="flex items-center space-x-2 mb-1.5 px-1">
                      <div className="h-6 w-6 rounded-full bg-creme-accent flex items-center justify-center text-xs text-white">
                        {m.user_name?.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-xs font-medium text-creme-brown/70">{m.user_name}</span>
                    </div>
                  )}
                  <div className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                    <motion.div
                      className={`relative max-w-xs md:max-w-md lg:max-w-lg px-4 py-2.5 rounded-2xl shadow-xl ${
                        isCurrentUser
                          ? 'bg-gradient-to-r from-creme-accent to-creme-brown text-white rounded-br-sm'
                          : 'bg-white/90 text-creme-brown rounded-bl-sm'
                      }`}
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="break-words">
                        {m.text}
                        {m.isSending === 'failed' && (
                          <span className="text-red-400 text-xs ml-2">(Failed to send)</span>
                        )}
                        {m.isSending === true && (
                          <span className="text-creme-brown/50 text-xs ml-2">(Sending...)</span>
                        )}
                      </div>
                      <div className="flex items-center justify-end mt-1.5 space-x-1.5">
                        <span className="text-xs opacity-70 text-creme-brown/60">
                          {new Date(m.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                        {isCurrentUser && (
                          <span className="text-xs opacity-70 text-creme-brown/60">
                            ✓✓
                          </span>
                        )}
                      </div>
                      {/* Message tail */}
                      {isCurrentUser ? (
                        <div className="absolute -right-1.5 bottom-0 w-3 h-3 bg-creme-brown transform -rotate-45 origin-bottom-left rounded-sm"></div>
                      ) : (
                        <div className="absolute -left-1.5 bottom-0 w-3 h-3 bg-white/90 transform rotate-45 origin-bottom-right rounded-sm"></div>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Message Input */}
      <motion.div
        className="bg-white/80 backdrop-blur-md border-t border-creme-accent/30 p-4"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <form 
          onSubmit={(e) => { e.preventDefault(); sendMessage(); }} 
          className="flex items-end space-x-3 max-w-5xl mx-auto"
        >
          <div className="flex-1 relative">
            <input
              type="text"
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Type a message..."
              className="w-full bg-white/80 border border-creme-accent text-creme-brown px-5 py-3 pr-14 rounded-full focus:outline-none focus:ring-2 focus:ring-creme-accent focus:border-transparent placeholder-creme-brown/40 transition-all text-sm md:text-base shadow-lg"
              onKeyDown={handleKeyDown}
              autoComplete="off"
            />
            <div className="absolute right-0 top-0 h-full flex items-center pr-3">
              <button
                type="button"
                ref={emojiButtonRef}
                className="text-creme-brown/60 hover:text-creme-brown p-2 rounded-full hover:bg-creme-accent/30 transition-colors"
                aria-label="Add emoji"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowEmojiPicker(!showEmojiPicker);
                }}
              >
                <FaSmile className="h-5 w-5" />
              </button>
            </div>
            {showEmojiPicker && (
              <div 
                ref={emojiPickerRef}
                className="absolute bottom-16 right-0 z-50 shadow-2xl rounded-lg overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <EmojiPicker 
                  onEmojiClick={(emojiData) => {
                    onEmojiClick(emojiData);
                    setShowEmojiPicker(false);
                  }}
                  width={300}
                  height={350}
                  searchDisabled={false}
                  skinTonesDisabled={true}
                  previewConfig={{ showPreview: false }}
                  native
                />
              </div>
            )}
          </div>
          <motion.button
            type="submit"
            disabled={!msg.trim()}
            className={`p-3.5 rounded-full flex-shrink-0 shadow-lg transform transition-all duration-200 ${
              msg.trim()
                ? 'bg-gradient-to-r from-creme-accent to-creme-brown text-white hover:from-creme-brown hover:to-creme-accent hover:scale-105 active:scale-95'
                : 'bg-creme-accent/30 text-creme-brown/40 cursor-not-allowed'
            }`}
            aria-label="Send message"
            whileHover={msg.trim() ? { scale: 1.08 } : {}}
            whileTap={msg.trim() ? { scale: 0.95 } : {}}
          >
            <FaPaperPlane className="h-5 w-5" />
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
