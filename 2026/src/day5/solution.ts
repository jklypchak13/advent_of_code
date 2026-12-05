import { getInput } from "../utils/input.ts";
import { Solution } from "../utils/solution.ts";

type Command = (value: string) => string;

/* Commands and Command Generators */
function backspace(value: string): string {
    if (value.length <= 1) {
        return "0";
    }
    return value.substring(0, value.length - 1);
}

function octal(value: string): string {
    return Number.parseInt(value, 10).toString(8);
}

function getTransform(value: string): Command {
    const operands = value.split("->");
    let old = operands[0] ?? "";
    let newValue = operands[1] ?? "";
    return (x: string) => x.replaceAll(old, newValue);
}

function getMultiply(value: string) {
    let number = Number.parseInt(value.substring(1), 10);
    return (x: string) => (Number.parseInt(x, 10) * number).toString();
}

function getDivide(value: string) {
    let number = Number.parseInt(value.substring(1), 10);
    return (x: string) => Math.floor(Number.parseInt(x, 10) / number).toString();
}

/* parse input */
function parseCommands(commands: string[]): Command[] {
    let result: Command[] = [];
    for (let fullCommand of commands) {
        let command = fullCommand.substring(1, fullCommand.length - 1);
        if (command.startsWith("b")) {
            result.push(backspace);
        } else if (command.startsWith("o")) {
            result.push(octal);
        } else if (command.includes("->")) {
            result.push(getTransform(command));
        } else if (command.startsWith("*")) {
            result.push(getMultiply(command));
        } else if (command.startsWith("/")) {
            result.push(getDivide(command));
        } else {
            result.push((value) => value + command);
        }
    }
    return result;
}

/* search logic */
function stripLeadingZero(value: string) {
    if (value === "0") {
        return value;
    }
    while (value[0] == "0") {
        value = value.substring(1);
    }
    return value;
}

function getUniqueValues(commands: Command[]) {
    let startingValue = "0";
    let uniqueValues: Set<string> = new Set(["0"]);
    let searchSpace: [string, number][] = [[startingValue, 0]];

    while (searchSpace.length > 0) {
        let [value, depth] = searchSpace.shift() ?? ["", 0];
        if (depth >= 3) {
            continue;
        }
        for (let command of commands) {
            let newValue = stripLeadingZero(command(value));
            if (uniqueValues.has(newValue)) {
                continue;
            }
            uniqueValues.add(newValue);
            searchSpace.push([newValue, depth + 1]);
        }
    }
    return Array(...uniqueValues.values());
}

function getUniqueValuesNoDepth(commands: Command[]) {
    let startingValue = "0";
    let uniqueValues: Set<string> = new Set(["0"]);
    let searchSpace: string[] = [startingValue];

    while (searchSpace.length > 0) {
        let value = searchSpace.shift() ?? "0";
        for (let command of commands) {
            let newValue = stripLeadingZero(command(value));
            if (uniqueValues.has(newValue) || newValue.length > 4) {
                continue;
            }
            uniqueValues.add(newValue);
            searchSpace.push(newValue);
        }
    }
    return Array(...uniqueValues.values());
}

export function solveDayFive(): Solution {
    let inputCommands = getInput("data/day5/input.txt").split(" ");
    let commands = parseCommands(inputCommands);
    let uniqueValues = getUniqueValues(commands).map((value) => Number.parseInt(value));
    let uniqueValuesP2 = getUniqueValuesNoDepth(commands).map((value) => Number.parseInt(value));
    return {
        p1: uniqueValues.reduce((total, next) => total + next).toString(),
        p2: uniqueValuesP2.reduce((total, next) => total + next).toString(),
    };
}
