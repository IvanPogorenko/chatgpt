const js = require("@eslint/js");

module.exports = [
    js.configs.recommended,
    {
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "script"
        },

        rules: {
            // Возможные ошибки
            "no-unused-vars": "warn",
            "no-undef": "error",
            "no-unreachable": "error",
            "no-dupe-keys": "error",
            "no-dupe-args": "error",

            // Переменные
            "no-var": "error",
            "prefer-const": "error",

            // Сравнения
            "eqeqeq": ["error", "always"],

            // Функции
            "consistent-return": "warn",

            // Циклы
            "no-loop-func": "error",

            // Объекты
            "object-shorthand": "error",

            // Стиль кода
            "semi": ["error", "always"],
            "quotes": ["error", "double"],
            "indent": ["error", 4],
            "comma-dangle": ["error", "never"],
            "eol-last": ["error", "always"],
            "no-trailing-spaces": "error",

            // Отладка
            "no-debugger": "error",
            "no-alert": "warn",

            // Console
            "no-console": "off"
        }
    }
];