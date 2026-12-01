import { parseArgs } from "node:util";
import { Solution } from "./utils/solution.ts";
import { solveDayOne } from "./day1/solution.ts";
import { solveDayTwo } from "./day2/solution.ts";
import { solveDayThree } from "./day3/solution.ts";
import { solveDayFour } from "./day4/solution.ts";
import { solveDayFive } from "./day5/solution.ts";
import { solveDaySix } from "./day6/solution.ts";

function getSolution(dayString: string): Solution {
    switch (dayString) {
        case "day1":
            return solveDayOne();
        case "day2":
            return solveDayTwo();
        case "day3":
            return solveDayThree();
        case "day4":
            return solveDayFour();
        case "day5":
            return solveDayFive();
        case "day6":
            return solveDaySix();
        default:
            return { p1: "Not Implemented", p2: "Not Implemented" };
    }
}

const { values, positionals } = parseArgs({
    options: {
        day: {
            type: "string",
            short: "d",
        },
    },
    allowPositionals: true,
});

let day = values.day ?? positionals[0];

console.log(getSolution(day ?? ""));
