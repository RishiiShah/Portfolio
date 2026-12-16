// Registers the alias resolve hook, then hands off to node --test.
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register("./alias-loader.mjs", pathToFileURL(import.meta.dirname + "/"));
