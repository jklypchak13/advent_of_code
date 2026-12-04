import { Solution } from "../utils/solution.ts";
import { getInput, getInputLines } from "../utils/input.ts";

function isRepeatedSubString(barcode: string, patternLength: number): boolean {
    for (let i = 0; i < patternLength; i++) {
        const charactersSeen = new Set();
        let currentIndex = i;
        /* for each character in the pattern, check all the strings in the barcode that it would need to match */
        while (currentIndex < barcode.length) {
            charactersSeen.add(barcode[currentIndex] ?? "?");
            currentIndex += patternLength;
            /* if we've seen more than 1 non ? characters, we know this pattern does not work */
            if (charactersSeen.size > 2 || (charactersSeen.size == 2 && !charactersSeen.has("?"))) {
                return false;
            }
        }
    }
    return true;
}

function getCost(barcode: string) {
    for (let length = 1; length <= barcode.length; length++) {
        /* check each substring length until we find one that works */
        if (isRepeatedSubString(barcode, length)) {
            return length;
        }
    }
    return barcode.length;
}

export function solveDayFour(): Solution {
    const INPUT_FILE = "data/day4/input.txt";
    const codes = getInputLines(INPUT_FILE);
    const code = getInput(INPUT_FILE).replaceAll("\n", "");
    return {
        p1: codes.reduce((total, currentCode) => total + getCost(currentCode), 0).toString(),
        p2: getCost(code).toString(),
    };
}
