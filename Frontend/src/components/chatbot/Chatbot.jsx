import React, { useState, useRef, useEffect } from "react";

const MindGarden = () => {
  // State
  const [chats, setChats] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);
  const [messages, setMessages] = useState([
    {
      text: "Hi 👋 I'm here to support you. How are you feeling today?",
      type: "bot",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [searchTerm, setSearchTerm] = useState("");
  const [emotionScore, setEmotionScore] = useState(50);
  const [positiveEmotions, setPositiveEmotions] = useState([]);
  const [negativeEmotions, setNegativeEmotions] = useState([]);

  // Refs
  const chatContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  // Focus input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Function to get current time
  const getCurrentTime = () => {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Send message
  const sendMessage = () => {
    const message = inputMessage.trim();
    if (!message) return;

    // Add user message
    const newMessage = { text: message, type: "user", time: getCurrentTime() };
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    setInputMessage("");

    // Update current chat or create new one
    if (!currentChat) {
      const newChat = {
        id: Date.now(),
        title: message.slice(0, 25) + (message.length > 25 ? "..." : ""),
        messages: [newMessage],
      };
      setCurrentChat(newChat);
      setChats((prev) => [newChat, ...prev]);
    } else {
      const updatedChat = {
        ...currentChat,
        messages: [...currentChat.messages, newMessage],
      };
      setCurrentChat(updatedChat);
      setChats((prev) =>
        prev.map((chat) => (chat.id === currentChat.id ? updatedChat : chat))
      );
    }

    // Simulate AI typing and response
    setIsTyping(true);
    setTimeout(() => {
      const botResponses = [
        "I understand. Tell me more about how you're feeling.",
        "Thank you for sharing that with me. How can I support you today?",
        "That sounds challenging. Remember, it's okay to feel this way.",
        "I'm here to listen. What else is on your mind?",
        "Let's explore that feeling together. What do you think might help?",
        "I appreciate you opening up. Your feelings are valid.",
        "Would you like to talk about what might be causing these feelings?",
      ];

      const randomResponse =
        botResponses[Math.floor(Math.random() * botResponses.length)];
      const botMessage = {
        text: randomResponse,
        type: "bot",
        time: getCurrentTime(),
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);

      // Update current chat with bot response
      if (currentChat) {
        const updatedChatWithBot = {
          ...currentChat,
          messages: [...(currentChat.messages || []), newMessage, botMessage],
        };
        setCurrentChat(updatedChatWithBot);
        setChats((prev) =>
          prev.map((chat) =>
            chat.id === currentChat.id ? updatedChatWithBot : chat
          )
        );
      }

      // Simulate emotion analysis
      analyzeEmotions(message);
    }, 1000 + Math.random() * 1000);
  };

  // Analyze emotions from message
  const analyzeEmotions = (message) => {
    const positiveKeywords = [
      "happy",
      "good",
      "great",
      "excited",
      "joy",
      "love",
      "peace",
      "calm",
      "grateful",
      "thankful",
    ];
    const negativeKeywords = [
      "sad",
      "bad",
      "angry",
      "anxious",
      "stress",
      "worried",
      "tired",
      "lonely",
      "frustrated",
      "overwhelmed",
    ];

    const words = message.toLowerCase().split(/\W+/);
    const foundPositive = words.filter((word) =>
      positiveKeywords.includes(word)
    );
    const foundNegative = words.filter((word) =>
      negativeKeywords.includes(word)
    );

    setPositiveEmotions(
      foundPositive.length > 0 ? [...new Set(foundPositive)] : []
    );
    setNegativeEmotions(
      foundNegative.length > 0 ? [...new Set(foundNegative)] : []
    );

    // Calculate emotion score (simple heuristic)
    let score = 50;
    if (foundPositive.length > 0) score += foundPositive.length * 5;
    if (foundNegative.length > 0) score -= foundNegative.length * 5;
    score = Math.max(0, Math.min(100, score));
    setEmotionScore(score);
  };

  // Start new chat
  const startNewChat = () => {
    setCurrentChat(null);
    setMessages([
      {
        text: "Hi 👋 I'm here to support you. How are you feeling today?",
        type: "bot",
        time: getCurrentTime(),
      },
    ]);
    setPositiveEmotions([]);
    setNegativeEmotions([]);
    setEmotionScore(50);
  };

  // Load existing chat
  const loadChat = (chat) => {
    setCurrentChat(chat);
    setMessages(chat.messages);

    // Re-analyze emotions for the loaded chat
    const allMessages = chat.messages.map((m) => m.text).join(" ");
    analyzeEmotions(allMessages);
  };

  // Filter chats based on search
  const filteredChats = chats.filter((chat) =>
    chat.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Toggle theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === "dark"
          ? "bg-gray-900 text-gray-100"
          : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="grid grid-cols-12 h-screen max-w-screen-2xl mx-auto">
        {/* LEFT PANEL - CHATS */}
        <div
          className={`col-span-3 border-r ${
            theme === "dark"
              ? "bg-gray-800 border-gray-700"
              : "bg-white border-gray-200"
          }`}
        >
          <div className="p-4 h-full flex flex-col">
            <h3 className="text-lg font-semibold mb-4">Chats</h3>

            <button
              onClick={startNewChat}
              className={`w-full py-2 px-4 rounded-lg mb-4 font-medium transition-colors ${
                theme === "dark"
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-blue-500 hover:bg-blue-600"
              } text-white`}
            >
              ＋ New Chat
            </button>

            <input
              type="text"
              placeholder="Search chats..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full p-2 rounded-lg mb-4 ${
                theme === "dark"
                  ? "bg-gray-700 border-gray-600"
                  : "bg-gray-100 border-gray-300"
              } border focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />

            <div className="flex-1 overflow-y-auto">
              {filteredChats.length === 0 ? (
                <p
                  className={`text-center py-4 ${
                    theme === "dark" ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {searchTerm ? "No matching chats" : "No chats yet"}
                </p>
              ) : (
                <ul className="space-y-2">
                  {filteredChats.map((chat) => (
                    <li
                      key={chat.id}
                      onClick={() => loadChat(chat)}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        currentChat?.id === chat.id
                          ? theme === "dark"
                            ? "bg-blue-900/30"
                            : "bg-blue-100"
                          : theme === "dark"
                          ? "bg-gray-700 hover:bg-gray-600"
                          : "bg-gray-100 hover:bg-gray-200"
                      }`}
                    >
                      <div className="font-medium truncate">{chat.title}</div>
                      <div
                        className={`text-sm ${
                          theme === "dark" ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        {chat.messages.length} messages
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* CENTER PANEL - CHAT */}
        <div className="col-span-6 flex flex-col p-4">
          <div
            className={`flex-1 rounded-2xl overflow-hidden flex flex-col max-w-2xl mx-auto w-full ${
              theme === "dark" ? "bg-gray-800" : "bg-white"
            } shadow-lg`}
          >
            {/* Header */}
            <div
              className={`p-4 border-b ${
                theme === "dark" ? "border-gray-700" : "border-gray-200"
              } flex items-center justify-between`}
            >
              <div className="flex items-center">
                <span className="text-xl font-bold">🌱 The Mind Garden</span>
                <span
                  className={`ml-2 px-2 py-1 rounded text-xs font-medium ${
                    theme === "dark"
                      ? "bg-blue-900/50 text-blue-300"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  AI Assistant
                </span>
              </div>
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-full ${
                  theme === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-100"
                }`}
              >
                {theme === "dark" ? "🌙" : "🌞"}
              </button>
            </div>

            {/* Messages */}
            <div
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto p-4 space-y-4"
            >
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`max-w-[85%] p-4 rounded-2xl ${
                    message.type === "user"
                      ? "ml-auto bg-blue-600 text-white"
                      : theme === "dark"
                      ? "bg-gray-700"
                      : "bg-gray-100"
                  }`}
                >
                  <div>{message.text}</div>
                  <div
                    className={`text-xs mt-2 ${
                      message.type === "user"
                        ? "text-blue-200"
                        : theme === "dark"
                        ? "text-gray-400"
                        : "text-gray-500"
                    }`}
                  >
                    {message.time}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div
                  className={`max-w-[85%] p-4 rounded-2xl ${
                    theme === "dark" ? "bg-gray-700" : "bg-gray-100"
                  }`}
                >
                  <div className="flex items-center">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                    <span className="ml-2">AI is thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div
              className={`p-4 border-t ${
                theme === "dark" ? "border-gray-700" : "border-gray-200"
              }`}
            >
              <div className="flex space-x-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your feelings..."
                  className={`flex-1 p-3 rounded-xl ${
                    theme === "dark"
                      ? "bg-gray-700 border-gray-600"
                      : "bg-gray-100 border-gray-300"
                  } border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
                <button
                  onClick={sendMessage}
                  disabled={!inputMessage.trim()}
                  className={`px-6 rounded-xl font-medium ${
                    !inputMessage.trim()
                      ? theme === "dark"
                        ? "bg-gray-700 text-gray-400"
                        : "bg-gray-200 text-gray-400"
                      : theme === "dark"
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-blue-500 hover:bg-blue-600"
                  } text-white transition-colors`}
                >
                  ➤
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL - RESULTS */}
        <div
          className={`col-span-3 border-l ${
            theme === "dark"
              ? "bg-gray-800 border-gray-700"
              : "bg-white border-gray-200"
          }`}
        >
          <div className="p-4 h-full flex flex-col">
            <h3 className="text-lg font-semibold mb-6">Results</h3>

            {/* Emotion Scale */}
            <div className="mb-8">
              <div className="flex justify-between text-sm mb-2">
                <span className="flex items-center">
                  <span className="mr-1">😔</span> Sad
                </span>
                <span className="flex items-center">
                  <span className="mr-1">😊</span> Happy
                </span>
              </div>
              <div
                className={`h-2 rounded-full ${
                  theme === "dark" ? "bg-gray-700" : "bg-gray-200"
                } overflow-hidden`}
              >
                <div
                  className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"
                  style={{ width: `${emotionScore}%` }}
                ></div>
              </div>
              <div className="text-center text-sm mt-2">
                Current mood:{" "}
                <span className="font-medium">
                  {emotionScore >= 70
                    ? "Positive"
                    : emotionScore <= 30
                    ? "Negative"
                    : "Neutral"}
                </span>
              </div>
            </div>

            {/* Positive Emotions */}
            <div className="mb-6">
              <h4 className="font-medium mb-3 text-green-600">
                Positive Emotions
              </h4>
              {positiveEmotions.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {positiveEmotions.map((emotion, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                    >
                      {emotion}
                    </span>
                  ))}
                </div>
              ) : (
                <div
                  className={`p-3 rounded-lg ${
                    theme === "dark" ? "bg-gray-700" : "bg-gray-100"
                  }`}
                >
                  <span
                    className={
                      theme === "dark" ? "text-gray-400" : "text-gray-500"
                    }
                  >
                    None detected
                  </span>
                </div>
              )}
            </div>

            {/* Negative Emotions */}
            <div>
              <h4 className="font-medium mb-3 text-red-600">
                Negative Emotions
              </h4>
              {negativeEmotions.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {negativeEmotions.map((emotion, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-red-100 text-red-800 rounded-full text-sm font-medium"
                    >
                      {emotion}
                    </span>
                  ))}
                </div>
              ) : (
                <div
                  className={`p-3 rounded-lg ${
                    theme === "dark" ? "bg-gray-700" : "bg-gray-100"
                  }`}
                >
                  <span
                    className={
                      theme === "dark" ? "text-gray-400" : "text-gray-500"
                    }
                  >
                    None detected
                  </span>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="mt-8 pt-6 border-t border-gray-700">
              <h4 className="font-medium mb-3">Session Stats</h4>
              <div className="grid grid-cols-2 gap-3">
                <div
                  className={`p-3 rounded-lg ${
                    theme === "dark" ? "bg-gray-700" : "bg-gray-100"
                  }`}
                >
                  <div className="text-2xl font-bold">{messages.length}</div>
                  <div className="text-sm text-gray-500">Total Messages</div>
                </div>
                <div
                  className={`p-3 rounded-lg ${
                    theme === "dark" ? "bg-gray-700" : "bg-gray-100"
                  }`}
                >
                  <div className="text-2xl font-bold">{chats.length}</div>
                  <div className="text-sm text-gray-500">Saved Chats</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MindGarden;
