import { resolve , relative , sep} from "node:path";
export function resolvePath(root:string, target:string) {

    const rootResolve = resolve(root)
    const targetResolve = resolve(root, String(target))

    const relativePath = relative(rootResolve, targetResolve);

   if( relativePath === ".." ||  relativePath.startsWith(`..${sep}`) || relativePath.startsWith(sep) ){
    throw new Error(` the path ${target} is outside the project folder and that only files inside it can be used`);
   }
   
  

  return  targetResolve
}



