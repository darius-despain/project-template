# TypeScript Project Template

A clean, modern, and test-driven template for starting new TypeScript projects.

This template provides a solid foundation with essential tools pre-configured for a high-quality development experience, including TypeScript, Jest for testing, ESLint for linting, and a focus on clean code principles.

## ✨ Features

-   **TypeScript**: Strict type checking for robust code.
-   **Jest**: A delightful testing framework, ready for Test-Driven Development (TDD).
-   **ESLint**: Enforces a consistent and clean coding style.
-   **TDD-Ready**: Comes with a sample `math.ts` and `math.test.ts` to demonstrate the testing setup.
-   **Clean & Simple**: No unnecessary clutter. Just the essentials to get you started.

## 🚀 Getting Started

To use this template, you can either clone it or use it as a template on GitHub.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd <your-project-name>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

## 🛠️ Available Scripts

This template comes with a set of useful npm scripts defined in `package.json`:

-   `npm run dev`: Starts the development server with `ts-node-dev`, which automatically restarts on file changes.
-   `npm run build`: Compiles the TypeScript code into JavaScript in the `dist` directory.
-   `npm run test`: Runs the test suite using Jest.
-   `npm run lint`: Lints the codebase using ESLint to check for style issues.

## 🎨 Customizing the Template

This template is designed to be a starting point. Here are some steps to customize it for your new project:

1.  **Update `package.json`**:
    -   Change the `name`, `version`, `description`, `author`, and `keywords` fields to match your project.
2.  **Modify `src/index.ts` and `src/math.ts`**:
    -   These files are just examples. Feel free to delete them and start building your application logic.
3.  **Update `__tests__/math.test.ts`**:
    -   Remove the sample test file and write your own tests for your application's features.
4.  **Review `tsconfig.json` and `.eslintrc.json`**:
    -   The settings in these files are based on common best practices, but you can adjust them to fit your project's specific needs.

## 🤖 Pair Programming with Gemini

This repository includes a `GEMINI.md` file that configures me, your AI pair programmer, to follow specific principles like Test-Driven Development (TDD) and Clean Code.

By adhering to the guidelines in `GEMINI.md`, we can collaborate effectively to build high-quality software. I will help you write clean, readable, and well-tested code.

---

Happy Coding!
