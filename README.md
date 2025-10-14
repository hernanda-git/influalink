This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Architecture

This project follows **SOLID principles** and **Clean Architecture** for maintainable, scalable, and testable code.

### Folder Structure

```
src/
├── app/                    # Next.js 13+ app router
├── domain/                 # Business Logic Layer (SOLID)
│   ├── entities/          # Domain entities and business objects
│   ├── use-cases/         # Application use cases and business rules
│   └── services/          # Domain services
├── application/           # Application Layer
│   ├── dto/              # Data Transfer Objects
│   └── services/         # Application services and orchestration
├── infrastructure/        # Infrastructure Layer
│   ├── repositories/     # Data access implementations
│   ├── external-services/ # External API integrations
│   └── adapters/         # Adapters for external interfaces
├── presentation/          # Presentation Layer (UI)
│   ├── components/       # React components
│   │   ├── ui/          # Reusable UI components
│   │   ├── layout/      # Layout components
│   │   └── forms/       # Form components
│   ├── pages/           # Page components
│   ├── hooks/           # Custom React hooks
│   └── contexts/        # React contexts for state
├── shared/               # Shared Kernel
│   ├── interfaces/      # Common interfaces and contracts
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   ├── constants/       # Application constants
│   └── config/          # Configuration files
└── lib/                 # Library utilities and configurations
```

### Layer Responsibilities

#### Domain Layer (`src/domain/`)
Contains business logic independent of any external frameworks or technologies.

- **entities/**: Core business objects (e.g., `User.ts`, `Product.ts`)
- **use-cases/**: Business operations (e.g., `CreateUser.ts`, `GetUserProfile.ts`)
- **services/**: Domain services for complex business logic

#### Application Layer (`src/application/`)
Handles application-specific logic and orchestration.

- **dto/**: Data Transfer Objects for API communication
- **services/**: Application services that coordinate domain objects

#### Infrastructure Layer (`src/infrastructure/`)
Contains implementations of external concerns (databases, APIs, frameworks).

- **repositories/**: Data access implementations
- **external-services/**: Third-party API integrations
- **adapters/**: Interface adapters for external systems

#### Presentation Layer (`src/presentation/`)
Contains UI-related code using React and Next.js.

- **components/**: React components organized by type
- **pages/**: Page-level components (complements Next.js app router)
- **hooks/**: Custom React hooks
- **contexts/**: React Context providers

#### Shared Kernel (`src/shared/`)
Common code shared across all layers.

- **interfaces/**: Repository interfaces, service contracts
- **types/**: TypeScript type definitions
- **utils/**: Pure utility functions
- **constants/**: Application-wide constants
- **config/**: Configuration management

### Development Guidelines

1. **Dependency Direction**: Inner layers (domain) should not depend on outer layers (infrastructure, presentation)

2. **Interface Segregation**: Define interfaces in the shared layer and implement them in infrastructure

3. **Single Responsibility**: Each file/class should have one reason to change

4. **Dependency Injection**: Use constructor injection for dependencies

5. **SOLID Principles**:
   - **S**: Single responsibility
   - **O**: Open for extension, closed for modification
   - **L**: Liskov substitution principle
   - **I**: Interface segregation
   - **D**: Depend on abstractions, not concretions

### Example Usage

```typescript
// Domain Layer - src/domain/entities/User.ts
export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly name: string
  ) {}
}

// Domain Layer - src/domain/use-cases/CreateUser.ts
export class CreateUser {
  constructor(private userRepository: IUserRepository) {}

  async execute(userData: CreateUserDTO): Promise<User> {
    // Business logic here
    const user = new User(/*...*/);
    return this.userRepository.save(user);
  }
}

// Shared Layer - src/shared/interfaces/IUserRepository.ts
export interface IUserRepository {
  save(user: User): Promise<User>;
  findById(id: string): Promise<User | null>;
}

// Infrastructure Layer - src/infrastructure/repositories/UserRepository.ts
export class UserRepository implements IUserRepository {
  // Implementation using database, API, etc.
}

// Application Layer - src/application/services/UserApplicationService.ts
export class UserApplicationService {
  constructor(private createUserUseCase: CreateUser) {}

  async createUser(dto: CreateUserDTO): Promise<UserDTO> {
    // Orchestration logic
  }
}

// Presentation Layer - src/presentation/hooks/useCreateUser.ts
export const useCreateUser = () => {
  // React hook logic
};
```

### Testing Strategy

- **Unit Tests**: Test domain entities, use cases, and utilities in isolation
- **Integration Tests**: Test application services and infrastructure implementations
- **E2E Tests**: Test complete user flows through the presentation layer

### Benefits

- **Testability**: Each layer can be tested independently
- **Maintainability**: Changes in one layer don't affect others
- **Scalability**: Easy to add new features without breaking existing code
- **Team Collaboration**: Clear boundaries reduce merge conflicts
- **Technology Independence**: Business logic is framework-agnostic

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
