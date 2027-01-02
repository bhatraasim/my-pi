import { realpath } from "node:fs/promises";
import { relative, resolve, sep } from "node:path";


export async function resolvePath(root:string, target:string) {

    const rootReal = await realpath(root);

    const targetReal = await realpath(resolve(rootReal, target));

    const relativePath = relative(rootReal, targetReal);

    if (
        relativePath === ".." ||
        relativePath.startsWith(`..${sep}`) ||
        relativePath.startsWith(sep)
    ) {
       throw new Error(` the path ${target} is outside the project folder and that only files inside it can be used`);
    }

    return targetReal;
}





