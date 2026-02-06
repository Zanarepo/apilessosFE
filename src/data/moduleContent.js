
export const moduleContent = {
    26: {
        title: "Module 26: Technical Fluency",
        subtitle: "The PM as Translator 🧠",
        description: "Learn how to speak 'Engineering' while keeping your product focus.",
        mentalModel: {
            title: "Internal Systems vs User Facing",
            explanation: "Visible UI is just the tip of the iceberg.",
            points: [
                "The UI sends requests to the backend.",
                "The Backend applies business logic and talks to databases.",
                "The Database stores the single source of truth."
            ]
        },
        realWorldExample: {
            product: "The Database Schema",
            explanation: "Why database fields matter to PMs.",
            points: [
                "If you want to track 'last_login_at' but it's not in the database, you can't build the feature.",
                "Changing a database structure (Schema change) takes time and risk.",
                "PMs should know what data is 'available' before promising features."
            ]
        },
        studentTask: {
            title: "Think like a Translator",
            description: "Go into the definitions tab. Read through the differences between latency and throughput. Be prepared to explain it to a stakeholder.",
            qna: [
                {
                    question: "What if an engineer says 'This is impossible'?",
                    answer: "Ask: 'What specific constraints make this difficult?' Impossible usually means 'too expensive' or 'conflicts with architecture'."
                },
                {
                    question: "Do I need to write code?",
                    answer: "No. You need to ask the right questions and surface trade-offs before engineering begins."
                }
            ]
        }
    },
    27: {
        title: "Module 27: System Architecture & APIs",
        subtitle: "The Request Lifecycle 🔌",
        description: "Understand how a request travels through your system.",
        mentalModel: {
            title: "The Relay Race",
            explanation: "A request is a baton passed between runners.",
            points: [
                "Frontend: User clicks 'Send Money'.",
                "Load Balancer: Routes to an available server.",
                "Backend: Validates, applies business rules, writes to DB.",
                "Response: Returns transaction ID to user."
            ]
        },
        realWorldExample: {
            product: "Swagger/OpenAPI",
            explanation: "APIs are contracts, not suggestions.",
            points: [
                "If frontend expects 'userId' and backend sends 'user_id', the system breaks.",
                "Swagger documents the contract: endpoints, parameters, response formats.",
                "PMs should read API docs to understand data requirements."
            ]
        },
        studentTask: {
            title: "Map a Failure",
            description: "Pick any API call (e.g., login). Draw the request flow. Identify 3 points where it could fail.",
            qna: [
                {
                    question: "Why should PMs care about APIs?",
                    answer: "Because vague requirements lead to broken contracts. 'Send user data' means nothing. 'POST /users with {name, email}' is actionable."
                },
                {
                    question: "What is a 500 error?",
                    answer: "Internal Server Error. Something crashed on the backend. The PM should ask: 'What logs do we have?'"
                }
            ]
        }
    },
    28: {
        title: "Module 28: Writing Technical Documents",
        subtitle: "Beyond the Happy Path 📝",
        description: "Document what happens when things go wrong.",
        mentalModel: {
            title: "The Complete Picture",
            explanation: "Happy Path + Unhappy Paths + Performance + Observability.",
            points: [
                "Happy Path: User submits, system confirms.",
                "Unhappy Paths: Network fails, validation errors, timeouts.",
                "Performance: Response time < 300ms for 95% of requests.",
                "Observability: Log every transaction with ID, status, failure reason."
            ]
        },
        realWorldExample: {
            product: "Transaction Status Feature",
            explanation: "A PRD that engineers love.",
            points: [
                "Defines: What status values exist (pending, completed, failed).",
                "Defines: How long before 'pending' becomes 'failed' (timeout).",
                "Defines: What error message the user sees for each failure type."
            ]
        },
        studentTask: {
            title: "Write Edge Cases",
            description: "For a 'Login' feature, write 4 unhappy paths (wrong password, locked account, timeout, etc.).",
            qna: [
                {
                    question: "Why document unhappy paths?",
                    answer: "Most bugs come from edge cases that weren't documented. If you don't define error behavior, engineers will guess."
                },
                {
                    question: "What is observability?",
                    answer: "The ability to understand what happened in production. Logs, metrics, and traces that help debug issues."
                }
            ]
        }
    },
    29: {
        title: "Module 29: Developer Collaboration",
        subtitle: "Tech Debt & Prioritization 🤝",
        description: "Speak the language of engineering trade-offs.",
        mentalModel: {
            title: "Tech Debt as Interest",
            explanation: "Borrowing time now, paying it back later.",
            points: [
                "Principal: The shortcut you took (5 hours saved).",
                "Interest: The extra time every feature takes because of the mess.",
                "Bankruptcy: When the codebase is so messy you can't ship anything."
            ]
        },
        realWorldExample: {
            product: "Scalability Decision",
            explanation: "Vertical vs. Horizontal scaling.",
            points: [
                "Vertical: Buy a bigger server. Fast, expensive, has a ceiling.",
                "Horizontal: Add more servers. Slow to implement, unlimited capacity.",
                "The PM decides based on growth timeline and budget."
            ]
        },
        studentTask: {
            title: "Prioritize Debt",
            description: "You have 10 engineering points. Allocate between: Transaction Fix (critical), Tech Debt (velocity), Referral Feature (growth).",
            qna: [
                {
                    question: "Should we never have tech debt?",
                    answer: "No! Startups take debt to ship fast. The key is paying it back before it compounds."
                },
                {
                    question: "How do I convince leadership to prioritize debt?",
                    answer: "Translate to business: 'If we don't fix this now, next month's roadmap will slip by 2 sprints.'"
                }
            ]
        }
    },
    30: {
        title: "Module 30: API Testing & GitHub",
        subtitle: "Validate Before Release 🔬",
        description: "Use tools to verify backend behavior and understand delivery.",
        mentalModel: {
            title: "The PM's Toolkit",
            explanation: "Postman, GitHub, and the questions to ask.",
            points: [
                "Postman: Test APIs without writing code. Send requests, see responses.",
                "GitHub PRs: Understand what's changing before it ships.",
                "Status Codes: 200 (OK), 400 (Bad Request), 401 (Unauthorized), 500 (Server Error)."
            ]
        },
        realWorldExample: {
            product: "Pre-Release Validation",
            explanation: "Catching issues before users do.",
            points: [
                "PM uses Postman to test the new endpoint before frontend is ready.",
                "PM reads PR description to verify it matches the ticket.",
                "PM asks: 'What happens if this fails? What do we log?'"
            ]
        },
        studentTask: {
            title: "Review a PR",
            description: "Given a PR description, identify: Does it match the ticket? Are edge cases handled? Are there TODO comments?",
            qna: [
                {
                    question: "Should PMs read code?",
                    answer: "Not line by line. But reading PR descriptions and test names helps you understand scope and risk."
                },
                {
                    question: "What is an idempotency key?",
                    answer: "A unique ID that prevents duplicate requests. If you retry a payment, the key ensures it only happens once."
                }
            ]
        }
    },
    31: {
        title: "Module 31: API Versioning & Auth",
        subtitle: "Handling the Breaking Change 🚕",
        description: "How to evolve APIs without breaking millions of apps.",
        mentalModel: {
            title: "Versioning Strategy",
            explanation: "Keep the old alive while building the new.",
            points: [
                "Legacy (v1): The standard support window. (Stays the same).",
                "Breaking Change: A change that stops old apps from working (e.g. adding a mandatory field).",
                "Migration: Moving users from v1 to v2 gracefully."
            ]
        },
        realWorldExample: {
            product: "The Ride-Hailing API",
            explanation: "Adding Phone Numbers.",
            points: [
                "v1: Only needed Email/Password to register.",
                "v2: Decision was made to require Phone Number for security.",
                "Breaking Change: Any app still calling v1 without a phone number would fail if we didn't version it."
            ]
        },
        studentTask: {
            title: "Identify a Breaking Change",
            description: "Go to the Postman Playground. Try to register a user on v1 vs v2. What field is mandatory in v2 that wasn't in v1?",
            qna: [
                {
                    question: "Why not just update v1?",
                    answer: "Because millions of users might still be using older versions of your mobile app. If you change v1, their apps will crash."
                },
                {
                    question: "How long should we keep v1 alive?",
                    answer: "It depends on the 'Deprecation Policy'. Usually months or years, until most traffic has migrated to v2."
                }
            ]
        }
    }
};
