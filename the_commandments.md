> File: the-commandments.md
>
> Author: Toby Gore
>
> AI: 100% (Extensive)

# The Commandments of Code

Welcome to the repository. These commandments govern how our code is written, structured, and maintained. Adherence to this ensures our codebase remains robust, scalable, and delightful to work with.

---

## 0. The Law of Provenance and Attribution

1. **The Header Mandate:** Every single file across the repository must begin with a standardized header comment declaring its lineage and the degree of artificial intelligence involvement.
2. As per the rules of the assignment, no AI code may be used on any core logic.
3. **AI:** The attribution marker must use one of the following exact categories:

- **`> 50%`** (Extensive - _prompsitiute_)
- **`20% - 50%`** (Majorly assisted - _clankersexual_)
- **`1% - 20%`** (Assisted - _computers turn me on_)
- **`> 0% and < 1%`** (Checked by - _we just friends me & the AI_)
- **`0%`** (No AI - _actually human_)

---

## I. Thou Shalt Honour the Architecture

1. **The Trinity of Directories:** The project shall strictly maintain three primary domains at its root: `shared`, `client`, and `server`.
2. **Src and Dist Separation:** Every domain shall possess a `src` directory for source code and a `dist` directory for compiled output. Artefacts in `dist` shall never be committed to version control.
3. **Single Source of Truth:** Data models and TypeScript interfaces shared between frontend and backend shall live exclusively inside `shared/src`.

### Architecture Examples

Unstructured Directory Layout:

```text
my-project/
├── frontend-stuff/
│   ├── dist/
│   └── index.ts
├── server.js
└── database.types.ts
```

Structured Directory Layout:

```text
my-project/
├── shared/
│   ├── src/user.types.ts
│   └── dist/
├── client/
│   ├── src/main.tsx
│   └── dist/
└── server/
    ├── src/server.ts
    └── dist/
```

---

## II. Thou Shalt Obey the Full SOLID Principles

1. **Single Responsibility Principle (SRP):** Every class, module, or function shall have one, and only one, reason to change.
2. **Open-Closed Principle (OCP):** Software entities must be open for extension, but closed for modification. New behaviour is introduced through new files and composition, never by hacking existing tested code.
3. **Liskov Substitution Principle (LSP):** Derived classes or implementations must be substitutable for their base types without breaking application correctness.
4. **Interface Segregation Principle (ISP):** Clients should not be forced to depend upon interfaces or types that they do not use. Break large interfaces into granular, focused contracts.
5. **Dependency Inversion Principle (DIP):** Depend upon abstractions, not upon concretions. High-level modules shall not depend upon low-level modules; both shall depend upon abstractions.

### SOLID Examples

#### 1. Single Responsibility Principle (SRP)

Monolithic UserAccountProcessor:

```typescript
export class UserAccountProcessor {
	public processUserAccount(userEntity: UserEntity): void {
		if (!userEntity.emailAddress) {
			throw new Error('Email address is missing');
		}
		databaseClient.save(userEntity);
		emailClient.sendWelcomeEmail(userEntity.emailAddress);
	}
}
```

Refactored UserAccountProcessor:

```typescript
/**
 * File: user_account_processor.ts
 * Author: Development Team
 * AI: 0% (actually human)
 */
export class UserAccountProcessor {
	constructor(
		private readonly userRepository: UserRepositoryInterface,
		private readonly notificationService: NotificationServiceInterface,
	) {}

	public async processUserAccount(userEntity: UserEntity): Promise<void> {
		await this.userRepository.saveUserRecord(userEntity);
		await this.notificationService.sendWelcomeEmail(userEntity.emailAddress);
	}
}
```

#### 2. Open-Closed Principle (OCP)

Monolithic DiscountCalculator:

```typescript
export class DiscountCalculator {
	public calculateDiscount(customerType: string, amount: number): number {
		if (customerType === 'regular') {
			return amount * 0.05;
		}
		if (customerType === 'vip') {
			return amount * 0.2;
		}
		return 0;
	}
}
```

Refactored DiscountCalculator:

```typescript
/**
 * File: discount_calculator.ts
 * Author: Development Team
 * AI: 0% (actually human)
 */
export class DiscountCalculator {
	constructor(private readonly discountStrategy: DiscountStrategyInterface) {}

	public calculateDiscount(amount: number): number {
		return this.discountStrategy.calculateDiscount(amount);
	}
}
```

#### 3. Liskov Substitution Principle (LSP)

Monolithic Bird Hierarchy:

```typescript
export class Bird {
	public fly(): void {
		// Flight logic
	}
}

export class Penguin extends Bird {
	public fly(): void {
		throw new Error('Penguins cannot fly');
	}
}
```

Refactored Bird Abstraction:

```typescript
/**
 * File: bird.ts
 * Author: Development Team
 * AI: 0% (actually human)
 */
export interface BirdInterface {
	move(): void;
}

export class Penguin implements BirdInterface {
	public move(): void {
		// Swimming or walking logic
	}
}
```

#### 4. Interface Segregation Principle (ISP)

Monolithic MultiFunctionMachine:

```typescript
export interface MultiFunctionMachine {
	printDocument(): void;
	scanDocument(): void;
	faxDocument(): void;
}

export class BasicPrinter implements MultiFunctionMachine {
	public printDocument(): void {
		// Print implementation
	}
	public scanDocument(): void {
		throw new Error('Not supported');
	}
	public faxDocument(): void {
		throw new Error('Not supported');
	}
}
```

Refactored Printer Interface:

```typescript
/**
 * File: printer.ts
 * Author: Development Team
 * AI: 0% (actually human)
 */
export interface PrinterInterface {
	printDocument(): void;
}

export class BasicPrinter implements PrinterInterface {
	public printDocument(): void {
		// Print implementation
	}
}
```

#### 5. Dependency Inversion Principle (DIP)

Monolithic OrderService:

```typescript
import { MySqlDatabaseClient } from './mySqlDatabaseClient';

export class OrderService {
	private databaseClient: MySqlDatabaseClient = new MySqlDatabaseClient();

	public processOrder(): void {
		this.databaseClient.persist();
	}
}
```

Refactored OrderService:

```typescript
/**
 * File: order_service.ts
 * Author: Development Team
 * AI: 0% (actually human)
 */
export class OrderService {
	constructor(private readonly databaseClient: DatabaseClientInterface) {}

	public processOrder(): void {
		this.databaseClient.persist();
	}
}
```

---

## III. Thou Shalt Write Strict TypeScript & Clean Documentation

1. **No Implicit Anys:** All variables, parameters, and return types must be explicitly typed or cleanly inferred (`"strict": true`).
2. **Function and Class Documentation:** Every function, method, and class must be documented with a clear summary block explaining its purpose, an explicit listing of side effects, and a **`How to use:`** section.
3. **Ban on Inline Comments:** Inline comments are strictly forbidden. If a line of code is complex enough to require an explanation via comment, it is a code smell dictating that the logic must be extracted into its own descriptive function, method, or class.
4. **Line Count Limit:** No function or method shall exceed 30 lines of executable code.
5. **Error Returns Over Exceptions:** Functions must never throw exceptions; they must return structured error objects or results instead.
6. **Zero Stubs:** Code committed to `main` must never contain template placeholders, stubs, or missing implementations.

---

## IV. Thou Shalt Restrict Visibility and State (Private & Read-Only)

1. **Visibility Minimisation:** All properties, classes, and methods must be marked `private` or `protected` by default. Nothing shall be exposed as `public` unless strictly required by external callers.
2. **Immutability by Default:** All variables, properties, parameters, and data structures must be marked `readonly` or declared immutable. Mutation of state in place is strictly prohibited.

Visibility and State Example:

```typescript
/**
 * File: user_session_manager.ts
 * Author: Development Team
 * AI: 0% (actually human)
 */
export class UserSessionManager {
	private readonly sessionIdentifier: string;

	constructor(readonly sessionIdentifierInput: string) {
		this.sessionIdentifier = sessionIdentifierInput;
	}
}
```

---

## V. Thou Shalt Declare All Side Effects

1. **Side Effect Manifest:** Every function and method documentation block must contain an explicit list of side effects it produces (e.g., database writes, network calls, filesystem mutations, or console logging).

Side Effect Documentation Example:

```typescript
/**
 * File: user_persistence_service.ts
 * Author: Development Team
 * AI: 0% (actually human)
 *
 * Side Effects:
 * - Writes record to database table `users`
 * - Emits audit log entry to filesystem
 *
 * How to use:
 * const userService = new UserPersistenceService(databaseClient);
 * const result = await userService.persistUserRecord(userEntity);
 */
```

---

## VI. Thou Shalt Honour Red and Blue Code Coloring (Async-First Blue Tree)

1. **The Colouring Rule:** Functions are classified as Red (synchronous) or Blue (asynchronous). Because asynchronous functions infect their callers, our repository is designated as a **Blue Code Tree**.
2. **Default Asynchronicity:** All methods and functions must be implemented as `async` by default. Only low-level utility functions performing pure local computations with zero helper dependencies are permitted to remain Red (synchronous).

---

## VII. Thou Shalt Adhere to Nomenclature and Method Conventions

1. **Clarity Over Abbreviation:** Abbreviations and cryptic contractions are banned. Names must be contextual, precise, and describe precisely what they represent.
2. **The CRUD Method Governance:**

- Methods must adhere strictly to single-intent operations corresponding to creation, retrieval, updating, or deletion.
- A method must never combine multiple operations.
- Helper sub-functions performing singular focused checks may be invoked internally (e.g., `isUserIdInUse`).

3. **Case Convention:** Methods and functions must follow `pascalCase` prefixed or structured around clear domain actions.

Nomenclature Example:

```typescript
/**
 * File: user_management_service.ts
 * Author: Development Team
 * AI: 0% (actually human)
 */
export class UserManagementService {
    constructor(private readonly databaseClient: DatabaseClientInterface) {}

    public async createNewUserRecord(userEntity: UserEntity): Promise<UserEntity ErrorRecord |> {
        const isIdentifierTakenResult = await this.verifyUserIdentifierIsAvailable(userEntity.identifier);
        if (isIdentifierTakenResult instanceof ErrorRecord) {
            return isIdentifierTakenResult;
        }
        return await this.databaseClient.insert(userEntity);
    }

    private async verifyUserIdentifierIsAvailable(identifier: string): Promise<boolean | ErrorRecord> {
        return await this.databaseClient.exists(identifier);
    }
}
```

---

## VIII. Thou Shalt Govern Git Workflow and Version Control

1. **Atomic Commits:** Commit only changing one subject at a time (e.g., `added chat button`, `add chat button styles`) per commit. Generic messages like `updates` or `fixes` will be rejected on a pull request.
2. **Branching and Pull Requests:**
    - Create a dedicated feature branch from `main` (e.g., `chat-button`).
    - Only one person shall work on any individual branch.
    - Once completed, submit a Pull Request into `main`. Once merged into `main`, branches are immutable; any subsequent changes require a new branch (e.g., `bug-fix-chat-button`).
    - Dont merge thine own pull request
3. **Rebase Mandate:** Local branches must be pulled and rebased against `main` before a Pull Request can be submitted.

Git Workflow Example:

```bash
git checkout main
git pull origin main
git checkout -b chat-button
git add client/src/components/ChatButton/ChatButton.tsx
git commit -m "added chat button component"
git fetch origin
git rebase origin/main
git push origin chat-button
```

---

## IX. Thou Shalt Configure Ignored Artefacts (`.gitignore`)

To ensure that compiled outputs (`dist`), dependencies, and environment secrets are never committed to version control, use the following `.gitignore` configuration.

Root `.gitignore` Template:

```text
# Dependencies
node_modules/

# Build Artefacts & Distributions
dist/
build/
*.tsbuildinfo

# Environment & Secrets
.env
.env.local

# IDE & OS Files
.DS_Store
.vscode/
.idea/
```

---

## X. Execution, Build, and Watch Commands

To manage, compile, and execute the monorepo workspaces, run the following root scripts:

- **Clean Build Artefacts:**
    ```bash
    npm run clean
    ```
- **Build Entire Project:**
    ```bash
    npm run build
    ```
- **Build Individual Workspaces:**
    - **Shared:** `npm run shared:build`
    - **Client:** `npm run client:build`
    - **Server:** `npm run server:build`
- **Run Development Watchers (Concurrent Hot-Reload):**
    - **Full Stack (Concurrent):** `npm run dev`
    - **Client Only:** `npm run client:dev`
    - **Server Only:** `npm run server:dev`
- **Start Production Server:**
    - **Build & Start:** `npm run start`
    - **Start Server Only (Post-Build):** `npm run server:start`

---

## XI. Thou Shalt Obey Strict Naming Conventions

1. **Class Names:** Must follow `PascalCase` (e.g., `UserRegistrationService`).
2. **File Names:** Must follow `snake_case` (e.g., `user_registration_service.ts`).
3. **Methods and Functions:** Must follow `pascalCase` (e.g., `createNewUserRecord`).
4. **HTML Class Names, IDs, and Attributes:** Must follow `kebab-case` (e.g., `user-profile-container`, `submit-button`).
5. **Variables:** Must follow `pascalCase` (e.g., `userEntityInstance`).
6. **Global Constants:** Must follow `UPPER_SNAKE_CASE` (e.g., `MAXIMUM_RETRY_ATTEMPTS`).
7. **Local Constants:** Must follow `pascalCase` (e.g., `resolvedUserIdentifier`).
8. **Interfaces and Types:** Must follow `PascalCase` with descriptive semantic suffixes (e.g., `UserEntityInterface`).
9. **React and JSX/TSX:** Must follow `PascalCase` as their filename and function/method name (e.g., `SendButton.tsx`, `function SendButton()`).
10. **SCSS and class/id names:** Must follow `kebab-case` as their (e.g., `<div class="epic-div">`, `#some-id {...}`).

Naming Conventions Example:

```typescript
/**
 * File: user_registration_controller.ts
 * Author: Development Team
 * AI: 0% (actually human)
 */

const MAXIMUM_LOGIN_ATTEMPTS: number = 3;

export class UserRegistrationController {
    public async registerNewUserAccount(userPayload: UserEntityInterface): Promise<UserEntityInterface ErrorRecord |> {
        const resolvedAttemptLimit: number = MAXIMUM_LOGIN_ATTEMPTS;
        return await processRegistration(userPayload, resolvedAttemptLimit);
    }
}
```
