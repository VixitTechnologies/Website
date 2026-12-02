import { useEffect, useRef, useState } from "react";

type Message = {
  text: string;
  sender: "bot" | "user";
};

const welcomeMessage: Message = {
  text: "Hello! Welcome. I'm here to help answer your questions. Feel free to ask about our services, solutions, technologies, or how we can help with your requirements.",
  sender: "bot",
};

const faqAnswers: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["service", "services", "offer", "what do you do"],
    answer:
      "We provide digital solutions such as web development, custom software, application development, data and business intelligence, automation, cloud solutions, and technical support. Feel free to explore our Services section to learn more.",
  },
  {
    keywords: ["technology", "technologies", "tools", "stack", "framework"],
    answer:
      "We use modern technologies, frameworks, and development tools to build digital solutions based on project requirements. You can explore our Technologies section to learn more.",
  },
  {
    keywords: ["project", "portfolio", "projects", "experience"],
    answer:
      "Every project has different goals and requirements. You can explore our Work section to learn about the types of solutions we focus on.",
  },
  {
    keywords: ["contact", "email", "reach", "phone", "talk", "connect"],
    answer:
      "We'd be happy to hear from you! Visit our Contact page or use the Get a Quote option to share your requirements with our team.",
  },
  {
    keywords: ["quote", "price", "pricing", "cost", "budget", "estimate"],
    answer:
      "Project costs depend on factors such as scope, features, complexity, and requirements. Share your project details through our Get a Quote form so we can understand your needs.",
  },
  {
    keywords: ["about", "company", "vixit", "who are you"],
    answer:
      "Vixit Technologies focuses on creating practical technology solutions that help businesses improve their digital presence, processes, and operations. Visit our About page to learn more.",
  },
  {
    keywords: ["support", "maintenance", "bug", "update", "technical help"],
    answer:
      "We also provide ongoing technical support, website updates, bug fixes, performance improvements, and maintenance to help keep digital solutions running smoothly.",
  },
  {
    keywords: ["website", "web development", "web design"],
    answer:
      "We help build modern, responsive websites designed around business goals, user experience, and specific project requirements.",
  },
  {
    keywords: ["software", "application", "app"],
    answer:
      "We develop software and applications tailored to different business requirements, workflows, and operational needs.",
  },
  {
    keywords: ["automation", "workflow", "process"],
    answer:
      "Business process automation can help reduce repetitive tasks, connect workflows, and improve operational efficiency. We explore automation solutions based on individual business needs.",
  },
  {
    keywords: [
      "cloud",
      "integration",
      "integrations",
      "api",
      "apis",
      "third party",
    ],
    answer:
      "We work with cloud solutions, APIs, and third-party integrations to help connect applications, services, and business systems.",
  },
  {
    keywords: ["hello", "hi", "hey"],
    answer: "Hello! Welcome. How can I help you today?",
  },
];

const suggestedQuestions = [
  "What services do you provide?",
  "What technologies do you work with?",
  "How does your project process work?",
  "How can I discuss my requirements?",
];

const HelpChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [pendingResponse, setPendingResponse] = useState<string | null>(null);

  const [messages, setMessages] = useState<Message[]>([welcomeMessage]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const greetingText = "Have a question? We're here to help.";
  const [typedGreeting, setTypedGreeting] = useState("");
  const [showGreeting, setShowGreeting] = useState(false);

  useEffect(() => {
    if (isOpen) return;

    setShowGreeting(true);
    setTypedGreeting("");

    let index = 0;

    const typingInterval = window.setInterval(() => {
      index++;
      setTypedGreeting(greetingText.slice(0, index));

      if (index >= greetingText.length) {
        window.clearInterval(typingInterval);
      }
    }, 65);

    return () => window.clearInterval(typingInterval);
  }, [isOpen]);

  // Automatically scroll to the latest message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }
  }, [messages, isOpen]);

  // Display the bot response gradually
  useEffect(() => {
    if (!isTyping || pendingResponse === null) return;

    let currentIndex = 0;

    const typingInterval = window.setInterval(() => {
      currentIndex++;

      setMessages((previous) => {
        const updatedMessages = [...previous];
        const lastMessageIndex = updatedMessages.length - 1;

        if (
          lastMessageIndex >= 0 &&
          updatedMessages[lastMessageIndex].sender === "bot"
        ) {
          updatedMessages[lastMessageIndex] = {
            ...updatedMessages[lastMessageIndex],
            text: pendingResponse.slice(0, currentIndex),
          };
        }

        return updatedMessages;
      });

      if (currentIndex >= pendingResponse.length) {
        window.clearInterval(typingInterval);
        setIsTyping(false);
        setPendingResponse(null);
      }
    }, 25);

    return () => window.clearInterval(typingInterval);
  }, [isTyping, pendingResponse]);

  const getBotResponse = (question: string) => {
    const normalizedQuestion = question
      .toLowerCase()
      .replace(/[^\w\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    const matchedFaq = faqAnswers
      .map((faq) => ({
        ...faq,
        score: faq.keywords.reduce((total, keyword) => {
          const normalizedKeyword = keyword.toLowerCase();

          const keywordPattern = new RegExp(
            `\\b${normalizedKeyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
          );

          return total + (keywordPattern.test(normalizedQuestion) ? 1 : 0);
        }, 0),
      }))
      .filter((faq) => faq.score > 0)
      .sort((a, b) => b.score - a.score)[0];

    return (
      matchedFaq?.answer ||
      "I'm sorry, I don't have enough information to answer that question right now. Could you try asking about our services, technologies, projects, or support? You can also contact our team for further assistance."
    );
  };

  const sendMessage = (question: string) => {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || isTyping) return;

    const botResponse = getBotResponse(trimmedQuestion);

    setMessages((previous) => [
      ...previous,
      { text: trimmedQuestion, sender: "user" },
      { text: "", sender: "bot" },
    ]);

    setInput("");
    setPendingResponse(botResponse);
    setIsTyping(true);
  };

  const showSuggestions =
    messages.length > 0 &&
    messages[messages.length - 1].sender === "bot" &&
    !isTyping;

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen && (
        <div className="mb-4 flex h-[480px] w-[350px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-2xl">
          {/* HEADER */}
          <div className="flex items-center justify-between bg-ink px-5 py-4 text-white">
            <div>
              <h3 className="text-sm font-semibold">Vixit Help Assistant</h3>
              <p className="mt-1 text-xs text-slate-300">
                Here to answer your questions
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
              className="rounded-full px-2 py-1 text-xl text-white transition hover:bg-white/10"
            >
              ×
            </button>
          </div>

          {/* MESSAGES */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.sender === "user"
                      ? "rounded-br-sm bg-brand text-white"
                      : "rounded-bl-sm border border-border bg-white text-ink"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {/* TYPING INDICATOR */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-border bg-white px-4 py-3">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
                </div>
              </div>
            )}

            {/* COMPACT SUGGESTIONS */}
            {showSuggestions && (
              <div className="space-y-2 pt-1">
                <p className="text-xs text-ink">
                  Is there anything else I can help you with?
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => sendMessage(question)}
                      className="rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-[10px] leading-4 text-slate-600 transition hover:border-brand hover:bg-brand/5 hover:text-brand"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* INPUT */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-border bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={
                isTyping ? "Assistant is typing..." : "Type your question..."
              }
              disabled={isTyping}
              className="min-w-0 flex-1 rounded-full border border-border px-4 py-3 text-xs outline-none transition focus:border-brand disabled:bg-slate-100"
            />

            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="rounded-full bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* GREETING MESSAGE */}
      {!isOpen && showGreeting && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="mb-3 ml-auto block rounded-xl border border-border bg-white px-4 py-3 text-left text-sm text-ink shadow-lg transition hover:shadow-xl"
        >
          <span className="block font-semibold">Hi! 👋</span>
          <span className="mt-1 block text-xs text-muted">
            {typedGreeting}
            <span className="ml-0.5 animate-pulse">|</span>
          </span>
        </button>
      )}

      {/* FLOATING BUTTON */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-label={isOpen ? "Close help chat" : "Open help chat"}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-2xl text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-brand-dark"
        >
          {isOpen ? "×" : "💬"}
        </button>
      </div>
    </div>
  );
};

export default HelpChatbot;
