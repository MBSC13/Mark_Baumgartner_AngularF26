# Mark_Baumgartner_AngularF26

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.1.8.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## API

This project uses the Scryfall api.

Documentation: https://scryfall.com/docs/api

Example request URL: https://api.scryfall.com/cards/named?fuzzy=black+lotus

## Lazy Loading:

Initial chunk files | Names          |  Raw size | Estimated transfer size
main-LOALFKR2.js    | main           | 311.62 kB |                85.88 kB
styles-5INURTSO.css | styles         |   0 bytes |                 0 bytes

                    | Initial total  | 311.62 kB |                85.88 kB

Lazy chunk files    | Names          |  Raw size | Estimated transfer size
chunk-CLYMvU3m.js   | mtg-form       |  48.15 kB |                10.84 kB
chunk-CrB0qbXg.js   | mtg-detail     |   4.09 kB |                 1.52 kB
chunk-DqSXd7Uo.js   | page-not-found | 505 bytes |               505 bytes

## localStorage

Storing the ids of saved cards and user's preferred sort order.
Personal/sensitive information should never be stored in localStorage, any script running on the page can read it.

## Angular Material

HEX color: #e4c090
Why: It's just a neutral color

Component Used      | Used In
                    |
MatButton           | Everywhere
MatCard             | MtgListItem, MtgDetail
Paginator           | MtgList
Dialog              | MtgListItem, MtgDetail
SnackBar            | 
