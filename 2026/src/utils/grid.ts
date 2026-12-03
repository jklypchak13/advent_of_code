import { isLogicalOrCoalescingAssignmentOperator } from "typescript/unstable/ast";

export class Grid {
    values: Map<number, Map<number, string>> = new Map();
    constructor(private defaultFactory:()=>string){
        this.values = new Map();
    }

    set(row:number, column:number, value:string){
        let rowMap = this.values.get(row);
        if(rowMap == null){
            rowMap = new Map();
        }
        rowMap.set(column, value);
    }

    get(row:number, column:number){
        let rowMap = this.values.get(row);
        if(rowMap == null){
            const newValue = this.defaultFactory();
            this.set(row, column, newValue);
            return  newValue;
        }
        const value = rowMap.get(column);
        if(value == null){
            const newValue = this.defaultFactory();
            this.set(row, column, newValue);
            return newValue;
        }
        return value;
    }

}

export function getAdj4(x:number, y:number): [number, number][]{
    return [[-1, 0], [1, 0], [0, -1], [0, 1]];
}

export function getAdj8(x:number, y:number): [number, number][]{
    let result: [number, number][] = [];
    for(let i of [-1, 0, 1]){
        for(let j of [-1, 0, 1]){
            if(i == 0 && j==0){
                continue;
            }
            result.push([x + i, y+i]);
        }
    }
    return result;
}