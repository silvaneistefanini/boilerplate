import js from "@eslint/js";
import globals from "globals";

import nodePlugin from "eslint-plugin-n";
import prettier from "eslint-config-prettier";
import importPlugin from "eslint-plugin-import";
import sonarPlugin from "eslint-plugin-sonarjs";
import promisePlugin from "eslint-plugin-promise";
import securityPlugin from "eslint-plugin-security";
import unusedImports from "eslint-plugin-unused-imports";

export default [
    js.configs.recommended,
    prettier,

    {
        files: ["**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                ...globals.node,
            },
        },

        plugins: {
            import: importPlugin,
            "unused-imports": unusedImports,
            promise: promisePlugin,
            security: securityPlugin,
            sonarjs: sonarPlugin,
            n: nodePlugin,
        },

        rules: {
            /*
            |--------------------------------------------------------------------------
            | JavaScript
            |--------------------------------------------------------------------------
            */
            eqeqeq: ["error", "always"],
            curly: ["error", "all"],
            "no-var": "error",
            "prefer-const": "error",
            "no-unused-vars": "off",
            "no-console": "error",
            "no-debugger": "error",
            "object-shorthand": "error",
            "prefer-template": "error",
            "no-duplicate-imports": "error",

            /*
            |--------------------------------------------------------------------------
            | Imports
            |--------------------------------------------------------------------------
            */
            "import/order": [
                "error",
                {
                    groups: ["builtin", "external", "internal", "parent", "sibling", "index"],

                    "newlines-between": "always",

                    alphabetize: {
                        order: "asc",
                        caseInsensitive: true,
                    },
                },
            ],

            /*
            |--------------------------------------------------------------------------
            | Unused Imports
            |--------------------------------------------------------------------------
            */
            "unused-imports/no-unused-imports": "error",
            "unused-imports/no-unused-vars": [
                "warn",
                {
                    vars: "all",
                    varsIgnorePattern: "^_",
                    args: "after-used",
                    argsIgnorePattern: "^_",
                },
            ],

            /*
            |--------------------------------------------------------------------------
            | Promises
            |--------------------------------------------------------------------------
            */
            "promise/always-return": "error",
            "promise/no-return-wrap": "error",
            "promise/param-names": "error",
            "promise/catch-or-return": "error",

            /*
            |--------------------------------------------------------------------------
            | Node
            |--------------------------------------------------------------------------
            */
            "n/no-deprecated-api": "error",

            /*
            |--------------------------------------------------------------------------
            | Sonar
            |--------------------------------------------------------------------------
            */
            "sonarjs/cognitive-complexity": ["warn", 10],

            /*
            |--------------------------------------------------------------------------
            | Complexity
            |--------------------------------------------------------------------------
            */
            complexity: ["warn", 10],
            "max-depth": ["warn", 4],
            "max-lines": [
                "warn",
                {
                    max: 300,
                    skipBlankLines: true,
                    skipComments: true,
                },
            ],
            "max-lines-per-function": [
                "warn",
                {
                    max: 50,
                    skipBlankLines: true,
                    skipComments: true,
                },
            ],
            "max-params": ["warn", 4],
        },
    },

    /*
    |--------------------------------------------------------------------------
    | Scripts
    |--------------------------------------------------------------------------
    */

    {
        files: ["scripts/**/*.js"],
        rules: {
            "no-console": "off",
        },
    },
];
