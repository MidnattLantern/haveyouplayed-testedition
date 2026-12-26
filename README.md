# Haveyouplayed — Test edition

Developed by Alma Isaksson 2026

This is a forked repository of [Haveyouplayed](https://github.com/MidnattLantern/haveyouplayed) to learn how to test and QA check a web-app bundled with Vite.

Prerequisites that you have Cypress installed on your machine.

## Table of contents:
- [User flows](#user-flows)
- [Testing tool (Cypress)](#testing-tool-cypress)
- [QA tools](#qa-tools)
- [AI disclosure](#ai-disclosure)
- [Other](#other)

## User flows
This project mainly covers two user flows: Accessing the nav-bar to navigate across the page; Filling a contact formfield.

### Accessing and using the nav-bar
With the risk of doing redundant work, more tests than probably necessary are written mainly to have fun and get comfortable with the craft.

This part cover the user flow from accessing the nav-bar, to clicking a link-destination, then finally getting sent to that destination. This test take into consideration phone users who may not want the nav-bar to take up valuable space unless they need to perform a navigation, as well as users who use keyboards to navigate.

### Contact formfield
This part cover the user flow of filling the contact formfield. It takes users into consideration who don't fill the form correctly and blocks the submittion with error messages.

As of writing this, only one error message at a time is shown.

### Expanding & closing game ard (bonus)
I'm unsure if this counts as a "user flow", even if it does, it's very small and easy to implement. It's an important feature for the project. This part cover the user flow of showing full information when the user is interested. It's saving space and cogntive load by default and offer more information when requested.

## Testing tool (Cypress)
This repository use Cypress to perform E2E tests

Configuration (done):
```ssh
npm install --save-dev cypress
```

To run test, you'll need two terminals, one for localhost runtime, the other for the cypress runtime.
```ssh
npm run dev
```

```ssh
npx cypress open
```

(MacOS) When you quit a Cypress runtime, you might need to hit `ctrl + c` twice.

When you start a Cypress runtime, a new application will open, select "E2E Testing" (already configured), pick a browser then hit "Start E2E Testing in (your browser of choice)"

## QA tools
This repository use ESlint and Github actions as means for a solid QA

### ESlint
This tool came pre-installed when initializing React + TS bundled with Vite.

### Github actions
This tool was chosen as it can perform E2E tests when performing a git push. With this secure extra layer, flawed and buggy code are significantly less likely to hit production.

The run-tests are currently only set to perform tests at main branch. If you want to perform tests in any other branch, you may add them to the list at .github/workflows/run-tests.yml under `branches:`

## AI disclosure
My opinion about LLM:s is that they're great as lexicons/ lookup tools. It's a supplement to learning material, forums, documentations and old-fashioned google:ing. By asking the right questions, or using your code snippet as example, Claude can teach you three new things in seconds where traditional methods would teach you two new things within a timespan between minutes to days.

The fewer visits to web-chatbots (such as Claude, or IDE-chatbots such as Copilot), the better. This gets easier as you master something.

Claude's involvement cover part of writing the .yml file to support automatic Cypess tests, and how to support different localhost ports across machines (where local machine force port 5173 and Github force port 4173).

## Other

### Vitest run disabled
Vitest was installed as dev-dependency as a misconception that it's necessary for Cypress to run. This package is still installed in case you realise you want to write tests with Vitest in the future. Add this code snipped to run-tests.yml, but only if there are any test files to run, otherwise the Github pipeline will fail.
```yml
      - name: Run Vitest
        run: npm test -- --run
```

### Warning: The Electron browser is deprecated as a test browser and will be removed in a future version of Cypress.
The run-tests.yml file doesn't specify which test browser Cypress should use, but logs reveal it's using electron. If one day the pipeline fail because of an unsupported browser, consider looking into how to specify to use another, i.e `browser: chrome`.