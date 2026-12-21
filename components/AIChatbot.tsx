"use client";

import {
  useState,
  useEffect,
  useRef,
  type FormEvent,
} from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  Bot,
  X,
  Send,
  Sparkles,
  MessageCircle,
  RotateCcw,
  User,
  Minus,
  BrainCircuit,
  Code2,
  FileText,
  Briefcase,
} from "lucide-react";

type Message = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

const welcomeMessage: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hello! 👋 I'm Astin AI, your portfolio assistant.\n\nAsk me about Astin's skills, projects, education, internship experience or career opportunities.",
};

const suggestedQuestions = [
  {
    icon: BrainCircuit,
    text: "What are his AI skills?",
  },
  {
    icon: Code2,
    text: "Tell me about his projects",
  },
  {
    icon: Briefcase,
    text: "What is his internship experience?",
  },
  {
    icon: FileText,
    text: "Show me his resumes",
  },
];

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    welcomeMessage,
  ]);

  const [input, setInput] = useState("");

  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  const requestRef = useRef<AbortController | null>(null);

  const busyRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    return () => {
      requestRef.current?.abort();
    };
  }, []);

  const sendMessage = async (text: string) => {
    const question = text.trim();

    if (!question || busyRef.current) return;

    busyRef.current = true;

    const controller = new AbortController();

    requestRef.current = controller;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: question,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
  message: question,

  history: messages
    .filter((message) => message.id !== "welcome")
    .slice(-10)
    .map((message) => ({
      role: message.role,
      content: message.content,
    })),
}),

        signal: controller.signal,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to generate a response."
        );
      }

      if (typeof data.message !== "string") {
        throw new Error("Invalid chatbot response.");
      }

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.message,
      };

      if (!controller.signal.aborted) {
        setMessages((previous) => [
          ...previous,
          assistantMessage,
        ]);
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        setMessages((previous) => [
          ...previous,
          {
            id: crypto.randomUUID(),
            role: "assistant",
            content:
                  error instanceof Error
                    ? error.message
                      : "Sorry, I couldn't process your question. Please try again.",
          },
        ]);
      }
    } finally {
      if (requestRef.current === controller) {
        setIsTyping(false);
        busyRef.current = false;
        requestRef.current = null;
      }
    }
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    sendMessage(input);
  };

  const resetChat = () => {
    requestRef.current?.abort();
    requestRef.current = null;
    busyRef.current = false;

    setMessages([welcomeMessage]);
    setInput("");
    setIsTyping(false);
  };

  return (
    <>
      {/* Floating Chatbot Button */}

      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed bottom-[max(0.5rem,env(safe-area-inset-bottom))] right-2 sm:bottom-6 sm:right-6 z-[100]"
          >
            <div className="relative">

              {/* Animated Glow */}

              <div className="absolute inset-0
              rounded-full bg-purple-500/30
              blur-xl animate-pulse pointer-events-none" />

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(true)}
                aria-label="Open Astin AI assistant"
                className="relative size-11 sm:size-16
                rounded-full
                bg-linear-to-br
                from-purple-600 to-blue-600
                border border-purple-400/40
                flex items-center justify-center
                shadow-[0_0_35px_#7c3aed66]
                cursor-pointer"
              >
                <Bot
                  size={30} className="size-6 sm:size-[30px] text-white"

                />

                <span className="absolute -top-1 -right-1
                size-3 sm:size-4 rounded-full bg-green-400
                border-2 border-[#050510]" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chatbot Window */}

      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 30,
              scale: 0.95,
            }}
            transition={{ duration: 0.25 }}
            aria-label="Astin AI portfolio assistant"
            className="fixed bottom-4 right-4
            sm:bottom-6 sm:right-6
            w-[calc(100%-2rem)]
            sm:w-[420px]
            h-[620px]
            max-h-[calc(100dvh-2rem)]
            z-[100]
            flex flex-col
            rounded-3xl overflow-hidden
            bg-[#090914]/95
            backdrop-blur-2xl
            border border-purple-500/30
            shadow-[0_0_70px_#7c3aed25]"
          >

            {/* Header */}

            <div className="flex items-center
            justify-between gap-1 p-3 sm:gap-3 sm:p-5
            bg-linear-to-r
            from-purple-600/15 to-cyan-500/5
            border-b border-white/10">

              <div className="flex items-center gap-3">

                <div className="relative max-sm:hidden w-12 h-12
                rounded-2xl
                bg-purple-500/15
                border border-purple-500/20
                flex items-center justify-center">

                  <Bot
                    size={27}
                    className="text-purple-400"
                  />

                  <span className="absolute -bottom-1
                  -right-1 w-3.5 h-3.5
                  rounded-full bg-green-400
                  border-2 border-[#090914]" />
                </div>

                <div>
                  <h3 className="font-bold text-lg">
                    Astin AI
                  </h3>

                  <div className="flex items-center gap-2">

                    <span className="w-1.5 h-1.5
                    rounded-full bg-green-400" />

                    <span className="text-xs text-green-400">
                      Portfolio Assistant
                    </span>

                  </div>
                </div>
              </div>

              {/* Header Buttons */}

              <div className="flex items-center gap-2">

                <button
                  onClick={resetChat}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="p-2 rounded-lg
                  text-gray-400 hover:text-purple-400
                  hover:bg-purple-500/10
                  transition cursor-pointer"
                >
                  <RotateCcw size={17} />
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Minimize chatbot"
                  className="p-2 rounded-lg
                  text-gray-400 hover:text-white
                  hover:bg-white/5 cursor-pointer"
                >
                  <Minus size={19} />
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chatbot"
                  className="p-2 rounded-lg
                  text-gray-400 hover:text-red-400
                  hover:bg-red-500/10 cursor-pointer"
                >
                  <X size={19} />
                </button>
              </div>
            </div>

            {/* Conversation Area */}

            <div
              role="log"
              aria-live="polite"
              className="flex-1 min-h-0 overflow-y-auto
              p-4 space-y-5 chatbot-scrollbar"
            >

              {/* AI Assistant Introduction */}

              <div className="flex justify-center py-2">

                <span className="flex items-center gap-2
                text-xs text-gray-500">

                  <Sparkles
                    size={13}
                    className="text-purple-400"
                  />

                  Explore Astin&apos;s Portfolio

                </span>
              </div>

              {/* Chat Messages */}

              {messages.map((message) => {
                const isAssistant =
                  message.role === "assistant";

                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-start gap-2
                    ${
                      isAssistant
                        ? "justify-start"
                        : "justify-end"
                    }`}
                  >

                    {isAssistant && (
                      <div className="w-8 h-8
                      rounded-xl shrink-0
                      bg-purple-500/15
                      border border-purple-500/20
                      flex items-center justify-center">

                        <Bot
                          size={18}
                          className="text-purple-400"
                        />

                      </div>
                    )}

                    <div
                      className={`max-w-[85%]
                      px-4 py-3 rounded-2xl
                      text-sm leading-relaxed
                      whitespace-pre-wrap break-words
                      ${
                        isAssistant
                          ? "bg-white/5 border border-white/10 text-gray-300 rounded-tl-sm"
                          : "bg-purple-600/25 border border-purple-500/20 text-white rounded-tr-sm"
                      }`}
                    >
                      {message.content}
                    </div>

                    {!isAssistant && (
                      <div className="w-8 h-8
                      rounded-xl shrink-0
                      bg-cyan-500/10
                      border border-cyan-500/20
                      flex items-center justify-center">

                        <User
                          size={17}
                          className="text-cyan-400"
                        />

                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Suggested Questions */}

              {messages.length === 1 && (
                <div className="space-y-3 pt-2">

                  <p className="text-xs text-gray-500
                  tracking-wider uppercase">

                    Suggested Questions

                  </p>

                  {suggestedQuestions.map((question) => {
                    const Icon = question.icon;

                    return (
                      <motion.button
                        key={question.text}
                        whileHover={{ x: 3 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() =>
                          sendMessage(question.text)
                        }
                        disabled={isTyping}
                        className="w-full flex items-center
                        gap-3 p-3 rounded-xl text-left
                        text-xs text-gray-300
                        bg-purple-500/5
                        border border-purple-500/15
                        hover:border-purple-500/40
                        hover:bg-purple-500/10
                        transition cursor-pointer"
                      >

                        <Icon
                          size={17}
                          className="text-purple-400 shrink-0"
                        />

                        {question.text}

                      </motion.button>
                    );
                  })}
                </div>
              )}

              {/* Typing Indicator */}

              {isTyping && (
                <div className="flex items-center gap-3">

                  <div className="w-8 h-8
                  rounded-xl bg-purple-500/10
                  flex items-center justify-center">

                    <Bot
                      size={18}
                      className="text-purple-400"
                    />

                  </div>

                  <div className="flex gap-1.5
                  px-5 py-4 rounded-2xl
                  bg-white/5 border border-white/10">

                    {[0, 1, 2].map((index) => (
                      <motion.span
                        key={index}
                        animate={{
                          opacity: [0.3, 1, 0.3],
                          y: [0, -4, 0],
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.8,
                          delay: index * 0.15,
                        }}
                        className="w-2 h-2
                        rounded-full bg-purple-400"
                      />
                    ))}

                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />

            </div>

            {/* Message Input */}

            <div className="p-4
            border-t border-white/10
            bg-[#090914]">

              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2
                rounded-2xl p-2
                bg-white/5 border border-white/10
                focus-within:border-purple-500/50
                transition"
              >

                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(event) =>
                    setInput(event.target.value)
                  }
                  maxLength={1000}
                  aria-label="Ask Astin AI a question"
                  placeholder="Ask me anything about Astin..."
                  className="flex-1 min-w-0
                  bg-transparent outline-none
                  px-2 text-sm text-white
                  placeholder:text-gray-600"
                />

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.9 }}
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                  className="w-10 h-10 rounded-xl
                  bg-linear-to-br
                  from-purple-600 to-blue-600
                  flex items-center justify-center
                  disabled:opacity-40
                  disabled:cursor-not-allowed
                  cursor-pointer"
                >

                  <Send size={18} />

                </motion.button>

              </form>

              {/* Chatbot Footer */}

              <div className="flex items-center
              justify-center gap-2 mt-3
              text-[10px] text-gray-500">

                <MessageCircle size={12} />

                AI-Powered Portfolio Assistant
              </div>

            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}