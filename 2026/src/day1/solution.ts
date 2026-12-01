import {Solution} from "../utils/solution.ts"
import { getInputLines } from "../utils/input.ts"
import { DefaultDict } from "../utils/data_structs.ts";

function getCountMap(values:number[]): Map<number, number>{
    const counts:Map<number, number> = new DefaultDict(()=>0);
    for(let value of values){
        const current = counts.get(value)??0;
        counts.set(value, current + 1);
    }
    return counts
}

function topThreeKeysProduct(sorted: [number,number][]): number{
    const [[first], [second], [third]] = [
        sorted[0] ?? [-1, 0],
        sorted[1] ?? [-1, 0],
        sorted[2] ?? [-1, 0],
    ];
    return first * second * third;
}

function getPartOne(counts: Map<number, number>):number{
    const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    return topThreeKeysProduct(sorted);
}

function getPartTwo(counts: Map<number, number>):number{
    const sorted = Array.from(counts.entries()).sort((a, b) => a[1] - b[1]);
    return topThreeKeysProduct(sorted);
}

export function solveDayOne(): Solution{
    const values = getInputLines("data/day1/input.txt").map((value)=>parseInt(value));
    const counts = getCountMap(values);
    return {
        p1: getPartOne(counts).toString(),
        p2: getPartTwo(counts).toString()
    }
}