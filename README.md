# Haveyouplayed — Test edition

Developed by Alma Isaksson 2026

This is a forked repository of [Haveyouplayed](https://github.com/MidnattLantern/haveyouplayed) to learn how to test and QA check a web-app bundled with Vite.

Prerequisites that you have Cypress installed on your machine.

## Table of contents:
- [User flows](#user-flows)
- [Testing tool (Cypress)](#testing-tool-cypress)
- [QA tools](#qa-tools)
- [The formfield bug](#the-formfield-bug)
- [AI disclosure](#ai-disclosure)
- [Other](#other)

## User flows
This project mainly covers two user flows: Accessing the nav-bar to navigate across the page; Filling a contact formfield.

### Accessing and using the nav-bar
With the risk of doing redundant work, more tests than probably necessary are written mainly to have fun and get comfortable with the craft.

This part cover the user flow from accessing the nav-bar, to clicking a link-destination, then finally getting sent to that destination. This test take into consideration phone users who may not want the nav-bar to take up valuable space unless they need to perform a navigation, as well as users who use keyboards to navigate.

This cover one collective of E2E tests about performing navigations

### Contact formfield
This part cover the user flow of filling the contact formfield. It takes users into consideration who don't fill the form correctly and blocks the submittion with error messages.

This cover two collectives of E2E tests:
- invalid inputs with user feedback
- valid inputs with user feedback

### Expanding/ closing & favoring game card
This part cover the user flow of controlling how much information should be displayed on the page. Only information the user is interested in should be visible, this can be controlled via an expand button and a favorite button.

For more information about the added favorite system, read the [Other section](#favorite-game-card-system).

This cover one collective of E2E tests about controlling how much content is displayed on the DOM

### Filtering
This part, like [expading/ closing a game card](#expanding-closing--favoring-game-card) also cover the user flow of controlling how much information should be displayed on the page. However, unlike that user flow which control how much content is displayed on one card, this control what cards should exist in the first place.

This cover one collective of E2E tests about controlling what content should displayed on the DOM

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

When you start a Cypress runtime, a new application will open, select "E2E Testing" (already configured), pick a browser then hit "Start E2E Testing in (your browser of choice)".

## QA tools
This repository use ESlint and Github actions as means for better Quality assurance.

### ESlint
This tool came pre-installed when initializing React + TS bundled with Vite. ESlint adds a layer of code quality control and flags code that threaten the stability of the project. Some flags don't cause immediate problems, others are critical and might crash the app right away. Without ESlint's warnings, a developer could potentially sit with a white blank window on the browser and a log in the console that isn't providing many useful clues. ESLint can prevent this with early warning signs as it analyze your code.

### Github actions
This tool was chosen as it can perform E2E tests when performing a git push. With this secure extra layer, flawed and buggy code are significantly less likely to hit production.

The run-tests are currently only set to perform tests at main branch. If you want to perform tests in any other branch, you may add them to the list at .github/workflows/run-tests.yml under `branches:`

I picked this QA tool because the deployment logs at Github looked like chinese to me, and learning how to use this tool would make that window less intimidating, as it offers something familiar to the logs for me to latch onto.

## The formfield bug
One part of this project is to get familiar with AI tools. A big reason I picked this project is because of the prevalence of a bug so that I'd have something for any LLM to fix: From the [original repository](https://github.com/MidnattLantern/haveyouplayed), the formfield only showed one error message at a time. Copilot made a suggested solution by using the [Object.values()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/values) method. This method can store an array of returned properties. In this case, if any error message has a string, that means at least one input field were incorrectly filled, they all have to be an empty string to pass.
``` TypeScript
// error objects
Object.values({ // not OK
  name: "invalid name",
  email: "invalid email",
  phone: "invalid phone",
  subject: "invalid subject",
  message: "invalid message"
})

Object.values({ // not OK
  name: "",
  email: "",
  phone: "invalid phone",
  subject: "",
  message: ""
})

Object.values({ // OK
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: ""
})
```

The original code exist as `OldContactForm.tsx`. You can try it by switching which component to use in App.tsx:
``` TypeScript
// import ContactForm from './components/contactForm/ContactForm'
import ContactForm from './components/contactForm/OldContactForm' // use this one to break the tests

function App() {

  return (
    <ContactForm/>
  )
}
```

The problem was that early return statements hindered other formfiled checkers to ever be reached.

The E2E tests are designed around the updated error handler in mind, however, if you try to run the tests using the legacy contact form, you'll get red asserts flagging unmatched text-strings, such as:

**! AssertionError**

**Timed out retrying after 4000ms: expected '<span._inputAlert_jlefm_77>' to have text 'Email may not be blank', but the text was ''**

Again, the legacy's early returns prevent said error messages from being written.

## AI disclosure
My opinion about LLM:s is that they're great as lexicons/ lookup tools. It's a supplement to learning material, forums, documentations and old-fashioned google:ing. By asking the right questions, or using your code snippet as example, Claude can teach you three new things in seconds where traditional methods would teach you two new things within a timespan between minutes to days. Copilot introduced me to [Object.values()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/values) for the first time.

The fewer visits to web-chatbots (such as Claude, or IDE-chatbots such as Copilot), the better. This gets easier as you master something.

Claude's involvement cover part of writing the .yml file to support automatic Cypess tests, and how to support different localhost ports across machines (where local machine force port 5173 and Github force port 4173).

Copilot was also used to investigate why the contact form only shows one validation error at a time. The suggested fix is to validate every field into a fresh local error object, update `draftError` once, and only show the confirmation when that object contains no errors. I reviewed the suggestion against this project: the existing `IDraftError` shape and `data-cy` selectors should be preserved, and checks for the same field (such as a blank or invalid email) should still produce one relevant message rather than multiple messages.

### Copilot, prompt:

Suggest a solution to the bug where only one error message is shown at a time. "Steg 6. Använd AI och granska den: Använd ett AI-verktyg till minst ett moment, till exempel att generera ett testfall eller föreslå en fix."

### Copilot, response:

"Felet beror på att validate() returnerar false vid det första ogiltiga fältet. Därför hinner den inte kontrollera resten av formuläret.

Förslaget är att samla alla fel i ett nytt IDraftError-objekt, uppdatera state en gång när alla fält har kontrollerats och bara visa bekräftelsen om objektet är tomt på fel:"

(changes in ContactForm.tsx)

"Behåll befintliga feltexter och data-cy-selektorer. För ett enskilt fält, som e-post, bör blankt och ogiltigt värde fortfarande ge ett relevant felmeddelande, inte två."

## Other

### Vitest run disabled
Vitest was installed as dev-dependency as a misconception that it's necessary for Cypress to run. This package is still installed in case you realise you want to write tests with Vitest in the future. Add this code snipped to run-tests.yml, but only if there are any test files to run, otherwise the Github pipeline will fail.
```yml
      - name: Run Vitest
        run: npm test -- --run
```

### Warning: The Electron browser is deprecated as a test browser and will be removed in a future version of Cypress.
The run-tests.yml file doesn't specify which test browser Cypress should use, but logs reveal it's using electron. If one day the pipeline fail because of an unsupported browser, consider looking into how to specify to use another, i.e `browser: chrome`.

### Favorite game card system
Many tests are very similar to one another (i.e one testing the user input field, another the phone, a third the email. Do they cound as one or three?) I believed I needed something more to work with to reach five _unique_ E2E test and group similar tests as one "collective", so I quickly added a favorite system that would expand a game card when loading the page if that title was stored in localstorage. This would also give this user flow more weight.

The toggle favorite button is currently located on top of another button, competing with a high css z-index value. Accessibility and best practices may be compromized/ flawed due to other priorities, but it's worth taking into consideration as a future feature/ improvement.