import { readFile, writeFile } from "node:fs/promises";
import { Tool } from "./types.js";
import { resolvePath } from "../utils/path-checks.ts";


export const editTool: Tool = {
  name: "edit",
  description: "edits a specific part of the file ",
  parameters: {
    type: "object",
    properties: {
      path: {
        type: "string",
        description: "Path to the file, relative to the current folder",
      },
      oldText:{
        type:"string",
        description: "Old text that has to be replaced , this text must exactly match and should only apprear once  ",
      },
       newText:{
        type:"string",
        description: "new text that has to be added inplace of the old text",
      },

    },
    required: ["path","oldText" ,"newText"],
  },
  async execute(args) {

    const content = await readFile(await resolvePath(process.cwd() , String(args.path)), "utf8");
    if (args.oldText === "") {
    throw new Error("oldText cannot be empty");
    }
    const split =  content.split(String(args.oldText))
    if(split.length === 1 ){
        throw new Error("text not found please give the exact text that matachs that text in the file ")
    }else if ( split.length >= 3){
        throw new Error("text found more that once , give a more specific text that will only occur once in the file ")
    }

    const newContent = split.join(String(args.newText))


    await writeFile(await resolvePath(process.cwd() , String(args.path)), newContent, "utf8");

    return "the file has been edited successfully" 

  },
}