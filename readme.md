# Software Engineering Assignment (Group 4)

**Team members:**
- Ben Garratt
- Toby Gore
- Trapin Sorrin
- Dan Ball

## Documents

- Project document can be found under `project_document/project_document.pdf`
- The group video can be found under `video/Software Engineering Video.mp4`; _curtain video players add 1min+ of black screen to the end_

## How to run

### 1. Install dependencies

From the root directory of the project, run:

```bash
npm install --legacy-peer-deps
```

This installs the dependencies for the root project and all configured npm workspaces (`shared`, `client` and `server`).

### 2. Build the shared package

Before building or running the client and server, build the shared package:

```bash
npm run shared:build
```

This compiles the shared TypeScript code and generates the files required by the other workspaces.

If you encounter issues with missing shared package build files, you can perform a clean rebuild:

```bash
rm -rf shared/dist shared/tsconfig.tsbuildinfo
npm run shared:build
```

### 3. Run the application

The client and server should be run in separate terminals.

#### Terminal 1 – Run the client

```bash
npm run client:dev
```

#### Terminal 2 – Build and run the server

```bash
npm run server:build
npm run server:start
```

Alternatively, run both commands together:

```bash
npm run server:build && npm run server:start
```

### 4. Building the entire project

To build all workspaces in the correct order, run:

```bash
npm run build
```

This executes the following scripts:

1. `npm run shared:build`
2. `npm run client:build`
3. `npm run server:build`

**Note:** The shared package must be built before the server because the server imports types and constants from `group-4-shared`.
