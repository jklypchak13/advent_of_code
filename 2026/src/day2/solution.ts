import { Solution } from "../utils/solution.ts";
import { getInput } from "../utils/input.ts";

const STARTING_POSITION = "r";
const SEARCH_STRING = "roygbv";

function modulo(n: number, base: number): number {
    return ((n % base) + base) % base;
}

function calculateDistances(): Map<string, Map<string, number>> {
    const distances: Map<string, Map<string, number>> = new Map();
    for (let i = 0; i < SEARCH_STRING.length; i++) {
        const currentChar = SEARCH_STRING[i] ?? "";
        const currentDistances: Map<string, number> = new Map();
        for (let j = 0; j < SEARCH_STRING.length; j++) {
            let target = SEARCH_STRING[j] ?? "";
            let distance = modulo(j - i, 6);
            if (distance == 0) {
                distance = 6;
            }
            currentDistances.set(target, distance);
        }
        distances.set(currentChar, currentDistances);
    }
    return distances;
}

function partOne(instructions: string) {
    let distances = calculateDistances();
    let currentPosition = STARTING_POSITION;
    let travelDistance = 0;
    for (let c of instructions) {
        travelDistance += distances.get(currentPosition)?.get(c) ?? 0;
        currentPosition = c;
    }
    return travelDistance.toString();
}

function getCharCount(data: string) {
    const counts: Map<string, number> = new Map();
    for (let c of data) {
        counts.set(c, (counts.get(c) ?? 0) + 1);
    }
    return counts;
}

function partTwo(instructions: string) {
    const distances = calculateDistances();
    let totalDistance = 0;
    let currentChar = STARTING_POSITION;

    /* continue until we run out of instructions */
    while (instructions.length > 0) {
        let counts = getCharCount(instructions);
        let currentIndex = SEARCH_STRING.indexOf(currentChar);

        /* loop backwards until we find a character in the instructions */
        while (currentIndex != modulo(currentIndex + 1, 6)) {
            if (instructions.includes(SEARCH_STRING[currentIndex] ?? "")) {
                break;
            }
            currentIndex = modulo(currentIndex - 1, 6);
        }

        const nextChar = SEARCH_STRING[currentIndex] ?? "";
        let currentDistance = distances.get(currentChar)?.get(nextChar) ?? 0;
        let countOfNext = counts.get(nextChar) ?? 0;
        /* move from the current character to the next, then loop over roygbv */
        totalDistance += currentDistance + 6 * (countOfNext - 1);

        /* continue the loop, removing the processed instructions */
        instructions = instructions.replaceAll(nextChar, "");
        currentChar = nextChar;
    }

    return totalDistance.toString();
}

export function solveDayTwo(): Solution {
    let instructions = getInput("data/day2/input.txt");
    return {
        p1: partOne(instructions),
        p2: partTwo(instructions),
    };
}
