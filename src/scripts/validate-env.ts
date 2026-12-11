import fs from 'fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { EnvironmentVariableType } from './env-types.js';
import type { EnvironmentCLIOptions } from './env-types.js';

/**
 * Configuration interface defining the environment file path, required keys, and loaded values.
 */
interface Environment {
  /** The file path of the environment file being validated. */
  path: string;

  /** Names of expected environment variables and their expected concrete types. */
  keys: Record<string, EnvironmentVariableType>;

  /** Environment variable values. */
  values: Record<string, any>;
}

/**
 * Validates whether a given environment variable value conforms to URL formatting rules.
 * 
 * @param param0 - An object containing the variable name and its string value.
 * @param param0.name - The name of the environment variable.
 * @param param0.value - The string value to evaluate as a URL.
 * @returns An error message string if validation fails, or null if the URL is valid.
 */
function validateURL({ name, value }: { name: string; value: string }): string | null {
  const cleanURL = value.replace(/^["']|["']$/g, '').trim();
  const validURLPattern = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/.+[^/]$/;
  const domainOnlyPattern = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/[^/]+$/;

  if (!validURLPattern.test(cleanURL) && !domainOnlyPattern.test(cleanURL)) {
    return `Environment Configuration Error: '${name}' must be a valid URL and must not have a trailing slash (received: "${value}").`;
  }

  return null;
}

/**
 * Prints a titled error section followed by an indented list of specific error messages to stderr.
 * 
 * @param description - The heading describing the category of errors being reported.
 * @param errors - List of individual error details to log under the section heading.
 */
function printErrorSection(description: string, errors: string[]): void {
  if (errors.length === 0) return;
  console.error(description);
  errors.forEach(error => console.error(`\t- ${error}`));
}

/**
 * Prints formatted environment validation errors to the standard error output.
 * 
 * @param envFileName - The name or path of the environment file being validated.
 * @param missingEnvVars - Array of environment variable names that are missing.
 * @param formattingErrors - Array of description strings for variables failing format checks.
 */
function printValidationErrors(envFileName: string, missingEnvVars: string[], formattingErrors: string[]): void {
  console.error(`Environment Configuration Error [${envFileName}]:`);

  printErrorSection(
    'The following required environment variables are missing or empty:',
    missingEnvVars
  );

 printErrorSection(
    'The following environment variables have formatting errors:',
    formattingErrors
  );

  console.error(`\nPlease check your ${envFileName} file.`);
}

/**
 * Executes the environment validation workflow using injected CLI options and environment variables.
 * 
 * @param options - The command-line arguments and environment values to validate.
 * @returns The process exit code (`0` on success, `1` if validation fails or an error occurs).
 */
export function main(options: EnvironmentCLIOptions): number {
  const args = options.argv.slice(2);

  if (args.length === 0) {
    console.error('Environment Configuration Error: Missing arguments.');
    console.error('Usage: npx tsx validate-env.ts path=<path-to-env> KEY=type ...');
    return 1;
  }

  let envPath = '';
  const keys: Record<string, EnvironmentVariableType> = {};

  // parse arguments like path=... and API_URL=url
  for (const arg of args) {
    if (arg.startsWith('path=')) {
      envPath = arg.substring(5);
    } else if (arg.includes('=')) {
      const [key, rawType] = arg.split('=');
      if (key && rawType) {
        const normalizedType = rawType.toLowerCase();
        keys[key] = normalizedType === 'url' 
          ? EnvironmentVariableType.URL 
          : EnvironmentVariableType.STRING;
      }
    }
  }

  if (!envPath) {
    console.error('Environment Configuration Error: Missing "path=" argument.');
    return 1;
  }

  if (Object.keys(keys).length === 0) {
    console.error('Environment Configuration Error: No variables specified for validation.');
    return 1;
  }

  if (!fs.existsSync(envPath)) {
    console.error(`Environment Configuration Error: File "${envPath}" not found.`);
    return 1;
  }

  const environment: Environment = {
    path: envPath,
    keys,
    values: options.env,
  };

  if (!environment || !environment.path || !environment.keys || Object.keys(environment.keys).length === 0) {
    console.error('Environment Configuration Error: Invalid or empty environment configuration provided.');
    return 1;
  }

  if (!environment.path || !fs.existsSync(environment.path)) {
    console.error(`Environment Configuration Error: File "${environment.path}" not found.`);
    return 1;
  }

  const missingEnvVars: string[] = [];
  const formattingErrors: string[] = [];

  for (const [envVar, expectedType] of Object.entries(environment.keys)) {
    const value = environment.values[envVar]?.trim();

    if (!value) {
      missingEnvVars.push(envVar);
      continue;
    }

    switch (expectedType) {
      case EnvironmentVariableType.URL: {
        const URLError = validateURL({
          name: envVar,
          value: value,
        });

        if (URLError) {
          formattingErrors.push(URLError);
        }
        break;
      }
      case EnvironmentVariableType.STRING:
        break;
      default:
        console.error(`Environment Configuration Error: Unsupported type for variable '${envVar}'.`);
        return 1;
    }
  }

  if (missingEnvVars.length > 0 || formattingErrors.length > 0) {
    printValidationErrors(environment.path, missingEnvVars, formattingErrors);
    return 1;
  }

  console.log(`Environment validation passed for ${environment.path}.`);
  return 0;
}

const isMainModule = process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isMainModule) {
  process.exit(main({argv: process.argv, env: process.env}));
}