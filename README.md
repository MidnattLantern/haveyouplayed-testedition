# Haveyouplayed — Test edition

Developed by Alma Isaksson 2026

This is a forked repository of [Haveyouplayed](https://github.com/MidnattLantern/haveyouplayed) to learn how to test and QA check a web-app bundled with Vite.

Prerequisites that you have Cypress installed on your machine.

## User flows
This project mainly covers two user flows: Accessing the nav-bar to navigate across the page; Filling a contact formfield.

### Accessing and using the nav-bar

### Contact formfield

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

## Other

### Vitest run disabled
Running Vitest even if you don't intend to test with Vitest is supposedly encouraged, but the test will fail if there are no test files. The following yml snipped has been removed:
```yml
      - name: Run Vitest
        run: npm test -- --run
```