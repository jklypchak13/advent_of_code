import {readFileSync} from "node:fs"

export function getInputLines(path:string):string[]{
    let fileContent = readFileSync(path, 'utf-8');
    return fileContent.split("\n");
}

export function getInput(path:string){
    return readFileSync(path, 'utf-8');

}