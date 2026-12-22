/** Reads each component's parts and props from its registry source at build. */
import path from "node:path";
import typescript from "typescript";
import type { Base } from "../../core/catalog/index.ts";

export interface Property {
  name: string;
  type: string;
  description: string;
  defaultValue?: string;
  required: boolean;
}

export interface Part {
  name: string;
  description: string;
  props: Property[];
}

const SITE_FOLDER = process.cwd();
const REGISTRY_FOLDER = path.join(SITE_FOLDER, "..", "registry");
/** Files declaring the props every element takes, which tables leave out. */
const ELEMENT_TYPES = /\/(@types\/react|typescript\/lib)\//;
/** Props every part takes, named once on the page instead. */
const COMMON_PROPS = ["className", "style"];
/** Doc tags naming a default: Base UI's, then Radix's. */
const DEFAULT_TAGS = ["default", "defaultValue"];
/** One function type in needless parentheses, never a union of several. */
const WRAPPED_FUNCTION = /^\(((?:(?!\) \| \().)*=> \w+)\)$/;

const programs = new Map<string, typescript.Program>();

/** One compiler program per library, shared by every page of a build. */
function programFor(library: string): typescript.Program {
  const known = programs.get(library);
  if (known !== undefined) return known;
  const configFile = typescript.readConfigFile(path.join(SITE_FOLDER, "tsconfig.json"), typescript.sys.readFile);
  const config = typescript.parseJsonConfigFileContent(configFile.config, typescript.sys, SITE_FOLDER);
  const files = typescript.sys.readDirectory(path.join(REGISTRY_FOLDER, library), [".tsx"]);
  const program = typescript.createProgram(files, { ...config.options, incremental: false });
  programs.set(library, program);
  return program;
}

/** The defaults a part gives its props where it takes them apart. */
function defaultsIn(declaration: typescript.Declaration | undefined): Map<string, string> {
  const isDestructured = declaration && typescript.isParameter(declaration) && typescript.isObjectBindingPattern(declaration.name);
  if (!isDestructured) return new Map();
  return new Map(
    (declaration.name as typescript.ObjectBindingPattern).elements.flatMap((element) =>
      element.initializer ? [[(element.propertyName ?? element.name).getText(), element.initializer.getText()]] : [],
    ),
  );
}

/** A property's type: its literal values, else as its author wrote it. */
function typeText(checker: typescript.TypeChecker, property: typescript.Symbol, place: typescript.Node): string {
  const type = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(property, place));
  const options = type.isUnion() ? type.types : [type];
  if (options.every((option) => option.isStringLiteral())) {
    return options.map((option) => `"${option.value}"`).join(" | ");
  }
  const written = new Set(
    (property.declarations ?? []).map((declaration) => (typescript.isPropertySignature(declaration) ? declaration.type?.getText() : undefined)),
  );
  const [onlyText] = written;
  const isReadable = written.size === 1 && onlyText !== undefined && !onlyText.includes("['");
  return (isReadable ? onlyText : checker.typeToString(type, place, typescript.TypeFormatFlags.NoTruncation))
    .replace(/\s+/g, " ")
    .replace(/ \| undefined$/, "")
    .replace(WRAPPED_FUNCTION, "$1");
}

/** Whether a prop is the component's own, not one every element takes. */
function isOwnProperty(property: typescript.Symbol): boolean {
  const files = (property.declarations ?? []).map((declaration) => declaration.getSourceFile().fileName);
  return !COMMON_PROPS.includes(property.name) && files.some((file) => !ELEMENT_TYPES.test(file));
}

/** One exported part, or nothing when the export is not a component. */
function partOf(checker: typescript.TypeChecker, exported: typescript.Symbol, source: typescript.SourceFile): Part[] {
  const symbol = exported.flags & typescript.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
  const [signature] = checker.getTypeOfSymbolAtLocation(symbol, source).getCallSignatures();
  const isComponent = /^[A-Z]/.test(symbol.name) && signature !== undefined;
  if (!isComponent) return [];
  const [parameter] = signature.getParameters();
  const defaults = defaultsIn(parameter?.valueDeclaration);
  const props = parameter ? checker.getPropertiesOfType(checker.getTypeOfSymbolAtLocation(parameter, source)) : [];
  return [{
    name: symbol.name,
    description: typescript.displayPartsToString(symbol.getDocumentationComment(checker)),
    props: props.filter(isOwnProperty).map((property) => {
      const documented = property.getJsDocTags(checker).find((tag) => DEFAULT_TAGS.includes(tag.name));
      return {
        name: property.name,
        type: typeText(checker, property, source),
        description: typescript.displayPartsToString(property.getDocumentationComment(checker)),
        defaultValue: defaults.get(property.name) ?? (documented && typescript.displayPartsToString(documented.text)),
        required: (property.flags & typescript.SymbolFlags.Optional) === 0,
      };
    }),
  }];
}

/** The parts of one component's source for one base, main part first. */
export function componentParts(library: string, component: string, base: Base): Part[] {
  const program = programFor(library);
  const checker = program.getTypeChecker();
  const source = program.getSourceFile(path.join(REGISTRY_FOLDER, library, base, `${component}.tsx`));
  const module = source && checker.getSymbolAtLocation(source);
  if (source === undefined || module === undefined) throw new Error(`No ${base} source for ${library}-${component}`);
  return checker.getExportsOfModule(module).flatMap((exported) => partOf(checker, exported, source));
}
