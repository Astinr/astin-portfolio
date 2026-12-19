"use client";

import {
  useState,
  useRef,
  useEffect,
  type FormEvent,
  type KeyboardEvent,
} from "react";

import { motion } from "framer-motion";

import {
  Terminal as TerminalIcon,
  Code2,
  Sparkles,
  Trash2,
  ChevronRight,
  Command,
} from "lucide-react";

import { portfolio } from "@/data/portfolio";

type TerminalLine = {
  type: "command" | "output" | "error" | "success";
  text: string;
};

const initialLines: TerminalLine[] = [
  {
    type: "success",
    text: "Astin Portfolio Terminal [Version 1.0.0]",
  },
  {
    type: "output",
    text: "Welcome to my interactive developer workspace.",
  },
  {
    type: "output",
    text: 'Type "help" to see available commands.',
  },
  {
    type: "output",
    text: "",
  },
];

const quickCommands = [
  "help",
  "whoami",
  "skills",
  "projects",
  "resume",
  "contact",
  "clear",
];

const lineColors = {
  command: "text-purple-300",
  output: "text-gray-300",
  error: "text-red-400",
  success: "text-green-400",
};

export default function Terminal() {
  const [input, setInput] = useState("");

  const [lines, setLines] =
    useState<TerminalLine[]>(initialLines);

  const [history, setHistory] =
    useState<string[]>([]);

  const [historyIndex, setHistoryIndex] =
    useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);

  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop =
        terminalRef.current.scrollHeight;
    }
  }, [lines]);

  const executeCommand = (rawCommand: string) => {
    const command = rawCommand.trim().toLowerCase();

    if (!command) return;

    setHistory((previous) => [
      ...previous,
      rawCommand,
    ]);

    setHistoryIndex(-1);
    setInput("");

    if (command === "clear") {
      setLines([]);
      return;
    }

    const response: TerminalLine[] = [
      {
        type: "command",
        text: `visitor@astin:~$ ${rawCommand}`,
      },
    ];

    const output = (
      text: string,
      type: TerminalLine["type"] = "output"
    ) => {
      response.push({ type, text });
    };

    switch (command) {

      case "help":

        output("AVAILABLE COMMANDS", "success");

        output("------------------------------");

        output("help           Show available commands");
        output("whoami         Developer profile");
        output("about          About me");
        output("skills         Technical skills");
        output("projects       Featured projects");
        output("experience     Work experience");
        output("education      Academic qualifications");
        output("certifications Professional certificates");
        output("resume         Open Resume Center");
        output("contact        Contact information");
        output("github         Open GitHub profile");
        output("linkedin       Open LinkedIn profile");
        output("date           Current date and time");
        output("clear          Clear terminal");
        output("sudo           Try something fun");

        break;

      case "whoami":

        output("DEVELOPER PROFILE", "success");

        output(`Name: ${portfolio.name}`);
        output(`Role: ${portfolio.title}`);
        output(`Location: ${portfolio.location}`);
        output(`Status: ${portfolio.availability}`);

        break;

      case "about":

        output("ABOUT ME", "success");

        output(portfolio.about);

        break;

      case "skills":

        output("TECHNICAL SKILLS", "success");

        portfolio.skills.forEach((skill) => {
          output("");
          output(`[${skill.category}]`, "success");
          output(skill.technologies.join(" · "));
        });

        break;

      case "projects":

        output("FEATURED PROJECTS", "success");

        portfolio.projects.forEach((project, index) => {
          output("");
          output(
            `${index + 1}. ${project.title}`,
            "success"
          );

          output(project.description);

          output(
            `Stack: ${project.technologies.join(", ")}`
          );
        });

        break;

      case "experience":

        output("PROFESSIONAL EXPERIENCE", "success");

        portfolio.experience.forEach((item) => {
          output("");
          output(item.company, "success");
          output(item.role);
          output(item.duration);
          output(item.location);

          item.responsibilities.forEach((task) => {
            output(`• ${task}`);
          });
        });

        break;

      case "education":

        output("ACADEMIC QUALIFICATIONS", "success");

        portfolio.education.forEach((item) => {
          output("");
          output(item.degree, "success");
          output(item.institution);
          output(item.duration);
          output(`Percentage: ${item.percentage}`);
        });

        break;

      case "certifications":

        output("CERTIFICATIONS", "success");

        portfolio.certifications.forEach((item) => {
          output("");
          output(item.title, "success");
          output(item.organization);
          output(item.date);
        });

        break;

      case "resume":

        output(
          "Opening Resume Center...",
          "success"
        );

        document
          .getElementById("resumes")
          ?.scrollIntoView({ behavior: "smooth" });

        break;

      case "contact":

        output("CONTACT INFORMATION", "success");

        output(`Email: ${portfolio.email}`);
        output(`GitHub: ${portfolio.github}`);
        output(`LinkedIn: ${portfolio.linkedin}`);
        output(`Location: ${portfolio.location}`);

        break;

      case "github":

        output(
          "Opening GitHub profile...",
          "success"
        );

        window.open(
          portfolio.github,
          "_blank",
          "noopener,noreferrer"
        );

        break;

      case "linkedin":

        if (portfolio.linkedin) {
          output(
            "Opening LinkedIn profile...",
            "success"
          );

          window.open(
            portfolio.linkedin,
            "_blank",
            "noopener,noreferrer"
          );
        } else {
          output(
            "LinkedIn profile unavailable.",
            "error"
          );
        }

        break;

      case "date":

        output(new Date().toLocaleString());

        break;

      case "sudo":

        output(
          "Permission granted: Creativity unlocked!",
          "success"
        );

        output(
          "Keep learning. Keep building. Keep innovating."
        );

        break;

      default:

        output(
          `Command not found: ${rawCommand}`,
          "error"
        );

        output(
          'Type "help" for available commands.'
        );

    }

    output("");

    setLines((previous) => [
      ...previous,
      ...response,
    ]);
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>
  ) => {

    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (history.length === 0) return;

      const nextIndex =
        historyIndex === -1
          ? history.length - 1
          : Math.max(0, historyIndex - 1);

      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (historyIndex === -1) return;

      const nextIndex = historyIndex + 1;

      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    }

    if (event.ctrlKey && event.key === "l") {
      event.preventDefault();
      setLines([]);
    }
  };

  return (
    <section
      id="terminal"
      className="relative py-24 px-6 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="flex items-center gap-2
          text-purple-400 mb-4">

            <TerminalIcon size={18} />

            <span className="text-sm tracking-widest">
              08 / INTERACTIVE TERMINAL
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold">
            Explore Through{" "}

            <span className="gradient-text">
              Code.
            </span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl">
            A different way to explore my portfolio.
            Type a command and discover more about me.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* Main Terminal */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass-card
            rounded-3xl overflow-hidden min-w-0
            shadow-[0_0_50px_#7c3aed15]"
          >

            {/* Terminal Header */}

            <div className="flex items-center
            justify-between gap-3 px-5 py-4
            bg-white/5 border-b border-white/10">

              <div className="flex gap-2">

                <span className="w-3 h-3 rounded-full bg-red-500" />

                <span className="w-3 h-3 rounded-full bg-yellow-500" />

                <span className="w-3 h-3 rounded-full bg-green-500" />

              </div>

              <div className="flex items-center gap-2
              text-xs text-gray-400">

                <TerminalIcon size={16} />

                visitor@astin:~
              </div>

              <button
                onClick={() => setLines([])}
                aria-label="Clear terminal"
                className="text-gray-500 hover:text-red-400
                transition cursor-pointer"
              >
                <Trash2 size={17} />
              </button>
            </div>

            {/* Terminal Output */}

            <div
              ref={terminalRef}
              role="log"
              aria-live="polite"
              className="h-[400px] overflow-y-auto
              bg-[#05050d]/90 p-5 md:p-7
              font-mono text-xs md:text-sm leading-7
              terminal-scrollbar"
            >

              {lines.map((line, index) => (
                <div
                  key={index}
                  className={`whitespace-pre-wrap
                  break-words ${lineColors[line.type]}`}
                >
                  {line.text || "\u00A0"}
                </div>
              ))}

            </div>

            {/* Terminal Input */}

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-3
              px-5 py-5 bg-[#080812]
              border-t border-white/10"
            >

              <span className="text-green-400
              font-mono text-sm shrink-0">

                ~$
              </span>

              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) =>
                  setInput(event.target.value)
                }
                onKeyDown={handleKeyDown}
                placeholder="Type a command..."
                aria-label="Terminal command"
                autoComplete="off"
                spellCheck={false}
                className="flex-1 min-w-0 bg-transparent
                outline-none text-purple-300
                font-mono text-sm
                placeholder:text-gray-600"
              />

              <button
                type="submit"
                aria-label="Execute command"
                className="p-2 rounded-lg
                bg-purple-500/15 text-purple-400
                hover:bg-purple-500/25 cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>

            </form>
          </motion.div>

          {/* Quick Commands Panel */}

          <div className="space-y-6">

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-7"
            >

              <div className="flex items-center gap-3 mb-6">

                <div className="w-11 h-11 rounded-xl
                bg-purple-500/10 flex items-center justify-center">

                  <Command
                    size={22}
                    className="text-purple-400"
                  />

                </div>

                <h3 className="text-lg font-semibold">
                  Quick Commands
                </h3>

              </div>

              <div className="flex flex-wrap gap-3">

                {quickCommands.map((command) => (
                  <motion.button
                    key={command}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      executeCommand(command);

                      if (command !== "resume") {
                        inputRef.current?.focus({
                          preventScroll: true,
                        });
                      }
                    }}
                    className="px-4 py-2 rounded-xl
                    bg-purple-500/10
                    border border-purple-500/20
                    text-purple-300 font-mono text-sm
                    hover:bg-purple-500/20
                    cursor-pointer"
                  >
                    {command}
                  </motion.button>
                ))}

              </div>

              <div className="mt-6 pt-5
              border-t border-white/10">

                <p className="text-xs text-gray-500
                leading-relaxed">
                  Use ↑ and ↓ to navigate command history.
                  Press Enter to execute a command.
                </p>

              </div>

            </motion.div>

            {/* Developer Status Card */}

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-7"
            >

              <Code2
                size={30}
                className="text-cyan-400 mb-5"
              />

              <h3 className="text-lg font-semibold">
                System Status
              </h3>

              <div className="space-y-4 mt-5 text-sm">

                <div className="flex justify-between">

                  <span className="text-gray-400">
                    Developer
                  </span>

                  <span className="text-green-400">
                    Online
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-gray-400">
                    Creativity
                  </span>

                  <span className="text-purple-400">
                    Active
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-gray-400">
                    Learning
                  </span>

                  <span className="text-cyan-400">
                    Continuous
                  </span>

                </div>

              </div>

              <div className="flex items-center gap-2
              mt-6 text-xs text-green-400">

                <Sparkles size={15} />

                All portfolio systems operational

              </div>

            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}