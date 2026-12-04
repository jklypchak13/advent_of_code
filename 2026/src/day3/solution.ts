import { Solution } from "../utils/solution.ts";
import { getInputLines } from "../utils/input.ts";

type Point = { x: number; y: number };
const toKey = (p: Point): string => `${p.x},${p.y}`;

function getPoints(input: string[]): Point[] {
    const points: Point[] = [];
    for (let i = 0; i < input.length; i++) {
        let row = input[i] ?? ".";
        for (let j = 0; j < row.length; j++) {
            let char = row[j] ?? ".";
            if (char == "#") {
                points.push({ x: j, y: i });
            }
        }
    }
    return points;
}

function pointsInRow(row: number, points: Point[]): Point[] {
    return points.filter((point) => point.y == row);
}

function getRotatedCandidates(original: Point, points: Point[]): Point[] {
    /* Get all points that could be the top right point of a square with original as the top left */
    return points.filter((point) => point.x > original.x && point.y >= original.y);
}

function countSquaresFromPoint(point: Point, points: Point[], pointSet: Set<string>) {
    let count = 0;
    /* check each point in the same row */
    for (let other of pointsInRow(point.y, points)) {
        if (point.x >= other.x) {
            continue;
        }
        const dist = other.x - point.x;
        /* check if bottom left and bottom right points are in our list */
        const bottomLeft = { x: point.x, y: point.y + dist };
        const bottomRight = { x: other.x, y: other.y + dist };

        if (pointSet.has(toKey(bottomLeft)) && pointSet.has(toKey(bottomRight))) {
            count += 1;
        }
    }
    return count;
}

function countRotatedSquaresFromPoint(point: Point, points: Point[], pointSet: Set<string>) {
    let count = 0;
    for (let other of getRotatedCandidates(point, points)) {
        const xDistance = other.x - point.x;
        const yDistance = other.y - point.y;
        /* check if bottom left and bottom right points are in our list */
        const bottomLeft = { x: point.x - yDistance, y: point.y + xDistance };
        const bottomRight = { x: other.x - yDistance, y: other.y + xDistance };
        if (pointSet.has(toKey(bottomLeft)) && pointSet.has(toKey(bottomRight))) {
            count += 1;
        }
    }
    return count;
}

export function solveDayThree(): Solution {
    const points = getPoints(getInputLines("data/day3/input.txt"));
    const pointSet = new Set(points.map(toKey));

    let p1Total = 0;
    let p2Total = 0;
    for (let point of points) {
        p1Total += countSquaresFromPoint(point, points, pointSet);
        p2Total += countRotatedSquaresFromPoint(point, points, pointSet);
    }
    return {
        p1: p1Total.toString(),
        p2: p2Total.toString(),
    };
}
