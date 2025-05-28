# Claims Front End

React-based frontend application for interfacing with the Claims systems.

## Project Setup

Run the following:

// install nvm
https://github.com/nvm-sh/nvm?tab=readme-ov-file#install--update-script

// on windows

```bash
nvm use `cat .nvmrc`
```

```node
npm install
npm start
```

## Testing

This project uses `react-testing-library` with `jest` for testing. Browse currently implemented tests for examples. Official documentation can be found [here](https://jestjs.io/docs/getting-started).

There is currently no requirement for code coverage but it should naturally pan out. Tests are also not run as pre-commit/pre-push hooks for brevity.

### Running Tests

You can run tests with

```node
npm run test
```

For an explanation of CLI options and flags, refer to the [documentation](https://jestjs.io/docs/cli)

This project also makes use of Test Snapshots. The aforemetioned command will run the Snapshot Tests as well.
To update the Snapshots, you can use:

```node
npm run test -- -u
```

### Debugging Tests

Debugging is fairly straight forward. Open your terminal and open a new `Javascript Debug Terminal` window. Set your breakpoints and, from the project root, run `npm run test --watch`.

Useful hotkeys:

- F10: Step Over
- F11: Step Into
- F5: Continue
