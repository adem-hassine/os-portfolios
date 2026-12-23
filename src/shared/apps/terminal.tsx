import React, { useState, useRef, useEffect } from 'react'
import $ from 'jquery';
import ReactGA from 'react-ga4';
import profile from './config/profile';
import { projects as sharedProjects } from './config/content';

const AVAILABLE_COMMANDS = "[ cd, ls, pwd, echo, clear, exit, mkdir, code, spotify, chrome, about-me, todoist, trash, settings, sendmsg ]";

function xss(str: string | undefined): string | undefined {
    if (!str) return;
    return str.split('').map(char => {
        switch (char) {
            case '&':
                return '&amp';
            case '<':
                return '&lt';
            case '>':
                return '&gt';
            case '"':
                return '&quot';
            case "'":
                return '&#x27';
            case '/':
                return '&#x2F';
            default:
                return char;
        }
    }).join('');
}

interface TerminalProps {
    addFolder: (name: string) => void;
    openApp: (id: string) => void;
}

export function Terminal({ addFolder, openApp }: TerminalProps) {
    const [terminal, setTerminal] = useState<React.ReactNode[]>([]);

    const cursor = useRef<number | undefined>(undefined);
    const terminalRows = useRef(1);
    const currentDirectory = useRef("~");
    const currDirName = useRef("root");
    const prevCommands = useRef<string[]>([]);
    const commandsIndex = useRef(-1);
    const childDirectories = useRef<Record<string, string[]>>({
        root: ["projects", "skills", "languages", "education", "interests"],
        education: profile.education.map(e => e.school.replace(/\s+/g, '-')),
        skills: [...profile.skills.frameworks],
        projects: sharedProjects.map(p => p.projectName.replace(/\s+/g, '-')),
        interests: ["Software Engineering", "Backend", "Frontend", "DevOps"],
        languages: [...profile.skills.languages],
    });

    const startCursor = (id: number) => {
        clearInterval(cursor.current);
        $(`input#terminal-input-${id}`).trigger("focus");
        // On input change, set current text in span
        $(`input#terminal-input-${id}`).on("input", function () {
            $(`#cmd span#show-${id}`).text(String($(this).val() ?? ""));
        });
        cursor.current = window.setInterval(function () {
            if ($(`#cursor-${id}`).css('visibility') === 'visible') {
                $(`#cursor-${id}`).css({ visibility: 'hidden' });
            } else {
                $(`#cursor-${id}`).css({ visibility: 'visible' });
            }
        }, 500);
    }

    const stopCursor = (id: number) => {
        clearInterval(cursor.current);
        $(`#cursor-${id}`).css({ visibility: 'visible' });
    }

    const removeCursor = (id: number) => {
        stopCursor(id);
        $(`#cursor-${id}`).css({ display: 'none' });
    }

    const clearInput = (id: number) => {
        $(`input#terminal-input-${id}`).trigger("blur");
    }

    const focusCursor = (e: React.MouseEvent<HTMLDivElement>) => {
        clearInterval(cursor.current);
        startCursor($(e.target).data("row-id"));
    }

    const unFocusCursor = (e: React.FocusEvent<HTMLInputElement>) => {
        stopCursor($(e.target).data("row-id"));
    }

    const terminalRow = (id: number) => {
        return (
            <React.Fragment key={id}>
                <div className="flex w-full min-h-[1.4em] items-center">
                    <div className="flex">
                        <div className=" text-ubt-green">{profile.username}@ubuntu</div>
                        <div className="text-white mx-px font-medium">:</div>
                        <div className=" text-ubt-blue">{currentDirectory.current}</div>
                        <div className="text-white mx-px font-medium mr-1">$</div>
                    </div>
                    <div id="cmd" onClick={focusCursor} className=" bg-transperent relative flex-1 overflow-hidden">
                        <span id={`show-${id}`} className=" float-left whitespace-pre pb-1 opacity-100"></span>
                        <div id={`cursor-${id}`} className=" float-left mt-[0.1em] w-[3px] h-[1.1em] bg-white"></div>
                        <input id={`terminal-input-${id}`} data-row-id={id} onKeyDown={checkKey} onBlur={unFocusCursor} className=" absolute top-0 left-0 w-full opacity-0 outline-none bg-transparent" spellCheck={false} autoFocus={true} autoComplete="off" type="text" />
                    </div>
                </div>
                <div id={`row-result-${id}`} className={"my-2"}></div>
            </React.Fragment>
        );
    }

    const appendTerminalRow = () => {
        setTerminal(prev => [...prev, terminalRow(terminalRows.current)]);
        terminalRows.current += 2;
    }

    const reStartTerminal = () => {
        clearInterval(cursor.current);
        $('#terminal-body').empty();
        appendTerminalRow();
    }

    const closeTerminal = () => {
        $("#close-terminal").trigger('click');
    }

    const childDirectoriesHtml = (parent: string) => {
        const files: string[] = [];
        files.push(`<div class="flex justify-start flex-wrap">`)
        childDirectories.current[parent].forEach(file => {
            files.push(
                `<span class="font-bold mr-2 text-ubt-blue">'${file}'</span>`
            )
        });
        files.push(`</div>`)
        return files;
    }

    const handleCommands = (command: string, rowId: number) => {
        const words = command.split(' ').filter(Boolean);
        const main = words[0];
        words.shift()
        let result = "";
        let rest = words.join(" ");
        rest = rest.trim();
        switch (main) {
            case "cd":
                if (words.length === 0 || rest === "") {
                    currentDirectory.current = "~";
                    currDirName.current = "root"
                    break;
                }
                if (words.length > 1) {
                    result = "too many arguments, arguments must be <1.";
                    break;
                }

                if (rest === "personal-documents") {
                    result = `bash /${currDirName.current} : Permission denied 😏`;
                    break;
                }

                if (childDirectories.current[currDirName.current].includes(rest)) {
                    currentDirectory.current += "/" + rest;
                    currDirName.current = rest;
                }
                else if (rest === "." || rest === ".." || rest === "../") {
                    result = "Type 'cd' to go back 😅";
                    break;
                }
                else {
                    result = `bash: cd: ${words}: No such file or directory`;
                }
                break;
            case "ls": {
                let target = words[0];
                if (target === "" || target === undefined || target === null) target = currDirName.current;

                if (words.length > 1) {
                    result = "too many arguments, arguments must be <1.";
                    break;
                }
                if (target in childDirectories.current) {
                    result = childDirectoriesHtml(target).join("");
                }
                else if (target === "personal-documents") {
                    result = "Nope! 🙃";
                    break;
                }
                else {
                    result = `ls: cannot access '${words}': No such file or directory                    `;
                }
                break;
            }
            case "mkdir":
                if (words[0] !== undefined && words[0] !== "") {
                    addFolder(words[0]);
                    result = "";
                } else {
                    result = "mkdir: missing operand";
                }
                break;
            case "pwd": {
                let str = currentDirectory.current;
                result = str.replace("~", `/home/${profile.username}`)
                break;
            }
            case "code":
                if (words[0] === "." || words.length === 0) {
                    openApp("vscode");
                } else {
                    result = "Command '" + main + "' not found, or not yet implemented.<br>Available Commands:" + AVAILABLE_COMMANDS;
                }
                break;
            case "echo":
                result = xss(words.join(" ")) ?? "";
                break;
            case "spotify":
                if (words[0] === "." || words.length === 0) {
                    openApp("spotify");
                } else {
                    result = "Command '" + main + "' not found, or not yet implemented.<br>Available Commands: " + AVAILABLE_COMMANDS;
                }
                break;
            case "chrome":
                if (words[0] === "." || words.length === 0) {
                    openApp("chrome");
                } else {
                    result = "Command '" + main + "' not found, or not yet implemented.<br>Available Commands: " + AVAILABLE_COMMANDS;
                }
                break;
            case "todoist":
                if (words[0] === "." || words.length === 0) {
                    openApp("todo-ist");
                } else {
                    result = "Command '" + main + "' not found, or not yet implemented.<br>Available Commands: " + AVAILABLE_COMMANDS;
                }
                break;
            case "trash":
                if (words[0] === "." || words.length === 0) {
                    openApp("trash");
                } else {
                    result = "Command '" + main + "' not found, or not yet implemented.<br>Available Commands: " + AVAILABLE_COMMANDS;
                }
                break;
            case "about-me":
                if (words[0] === "." || words.length === 0) {
                    openApp("about-me");
                } else {
                    result = "Command '" + main + "' not found, or not yet implemented.<br>Available Commands: " + AVAILABLE_COMMANDS;
                }
                break;
            case "terminal":
                if (words[0] === "." || words.length === 0) {
                    openApp("terminal");
                } else {
                    result = "Command '" + main + "' not found, or not yet implemented.<br>Available Commands: " + AVAILABLE_COMMANDS;
                }
                break;
            case "settings":
                if (words[0] === "." || words.length === 0) {
                    openApp("settings");
                } else {
                    result = "Command '" + main + "' not found, or not yet implemented.<br>Available Commands: " + AVAILABLE_COMMANDS;
                }
                break;
            case "sendmsg":
                if (words[0] === "." || words.length === 0) {
                    openApp("gedit");
                } else {
                    result = "Command '" + main + "' not found, or not yet implemented.<br>Available Commands: " + AVAILABLE_COMMANDS;
                }
                break;
            case "clear":
                reStartTerminal();
                return;
            case "exit":
                closeTerminal();
                return;
            case "sudo":

                ReactGA.event({
                    category: "Sudo Access",
                    action: "lol",
                });

                result = "<img class=' w-2/5' src='/shared/apps/memes/used-sudo-command.webp' />";
                break;
            default:
                result = "Command '" + main + "' not found, or not yet implemented.<br>Available Commands: " + AVAILABLE_COMMANDS;
        }
        const resultRow = document.getElementById(`row-result-${rowId}`);
        if (resultRow) resultRow.innerHTML = result;
        appendTerminalRow();
    }

    const checkKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            let terminal_row_id = $(e.target).data("row-id");
            let command = String($(`input#terminal-input-${terminal_row_id}`).val() ?? "").trim();
            if (command.length !== 0) {
                removeCursor(terminal_row_id);
                handleCommands(command, terminal_row_id);
            }
            else return;
            // push to history
            prevCommands.current.push(command);
            commandsIndex.current = prevCommands.current.length - 1;

            clearInput(terminal_row_id);
        }
        else if (e.key === "ArrowUp") {
            let prev_command;

            if (commandsIndex.current <= -1) prev_command = "";
            else prev_command = prevCommands.current[commandsIndex.current];

            let terminal_row_id = $(e.target).data("row-id");

            $(`input#terminal-input-${terminal_row_id}`).val(prev_command);
            $(`#show-${terminal_row_id}`).text(prev_command);

            commandsIndex.current--;
        }
        else if (e.key === "ArrowDown") {
            let prev_command;

            if (commandsIndex.current >= prevCommands.current.length) return;
            if (commandsIndex.current <= -1) commandsIndex.current = 0;

            if (commandsIndex.current === prevCommands.current.length) prev_command = "";
            else prev_command = prevCommands.current[commandsIndex.current];

            let terminal_row_id = $(e.target).data("row-id");

            $(`input#terminal-input-${terminal_row_id}`).val(prev_command);
            $(`#show-${terminal_row_id}`).text(prev_command);

            commandsIndex.current++;
        }
    }

    const isFirstRender = useRef(true);
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        clearInterval(cursor.current);
        startCursor(terminalRows.current - 2);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [terminal]);

    // Guards against React 18 StrictMode's dev-only double-invoke of mount
    // effects: reStartTerminal only clears the *actual* DOM (jQuery), not the
    // `terminal` state array, so running it twice would duplicate rows.
    const hasMounted = useRef(false);
    useEffect(() => {
        if (hasMounted.current) return;
        hasMounted.current = true;
        reStartTerminal();
        return () => clearInterval(cursor.current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div
            style={{
                backgroundColor: '#3E3E3E',
                fontFamily: "'Source Code Pro', monospace",
                fontSize: '26.88px',
                lineHeight: 1,
                letterSpacing: 0,
            }}
            className="h-full w-full overflow-auto text-white font-bold"
            id="terminal-body"
        >
            {terminal}
        </div>
    )
}

export default Terminal

export const displayTerminal = (addFolder: (name: string) => void, openApp: (id: string) => void) => {
    return <Terminal addFolder={addFolder} openApp={openApp} />;
}
