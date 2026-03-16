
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
    },
    32: {
        title: "Module 32: Behavioral Analytics & Revenue",
        subtitle: "Mastering the Money Flow 📊",
        description: "Analyze how revenue is generated across different dimensions like country and platform.",
        mentalModel: {
            title: "Revenue Segmentation",
            explanation: "Revenue is not a single number; it's the sum of many segments.",
            points: [
                "Segmenting by Country helps identify your most valuable markets.",
                "Segmenting by Platform (iOS vs Android) helps prioritize development resources.",
                "Revenue per User (ARPU) indicates the health of your monetization."
            ]
        },
        realWorldExample: {
            product: "Global Product Launch",
            explanation: "Using data to decide where to invest.",
            points: [
                "If Revenue by Country shows Nigeria is growing 300% faster than USA, you hire more local support there.",
                "If iOS users spend 2x more than Android, you might launch features on iOS first."
            ]
        },
        studentTask: {
            title: "Analyze Revenue in Mixpanel",
            description: "Use the Sandwich App's Mixpanel data to solve these business questions.",
            qna: [
                {
                    question: "Which country generates the most revenue?",
                    answer: "Analysis: Aggregate total_amount (sandwich cost ($USD)) from 'payment received' events, grouped by User Property 'country'.\n\n📊 Build in Mixpanel:\n1. Go to Insights.\n2. Metric: 'payment received' → Select 'Totals' → 'Sum' of 'sandwich cost ($USD)'.\n3. Breakdown by: 'country' (User Property)."
                },
                {
                    question: "Revenue by Platform",
                    answer: "Analysis: Aggregate total_amount (sandwich cost ($USD)) from 'payment received' events, grouped by Event Property 'platform'.\n\n📊 Build in Mixpanel:\n1. Go to Insights.\n2. Metric: 'payment received' → Select 'Totals' → 'Sum' of 'sandwich cost ($USD)'.\n3. Breakdown by: 'platform' (Event Property)."
                }
            ]
        }
    },
    34: {
        title: "Module 34: Product Discovery & User Research",
        subtitle: "The Detective's Lens 🔍",
        description: "Finding the right problem to solve before building anything.",
        mentalModel: {
            title: "The Detective",
            explanation: "A PM is a detective, not a judge. Your goal is to gather clues and identify patterns without jumping to conclusions.",
            points: [
                "Interviewing: Ask 'Why' 5 times.",
                "Empathy: Feel the user's pain.",
                "Personas: Know exactly who you are building for."
            ]
        },
        realWorldExample: {
            product: "The Checkout Rebuild",
            explanation: "Identifying the root cause of abandonment.",
            points: [
                "Drop-off was at the 'Credit Card' step.",
                "Interviews showed users feared security, not price.",
                "Solution: Added safety badges instead of discounts."
            ]
        },
        studentTask: {
            title: "The Interviewer",
            description: "Scenario: Users aren't using the new 'Chat' feature. Draft 3 open-ended questions to find out why.",
            qna: [
                {
                    question: "Why not ask 'Do you like the chat feature?'",
                    answer: "It's a leading question. Users will often say 'yes' to be nice. Ask 'Show me how you currently communicate' instead."
                }
            ]
        }
    },
    35: {
        title: "Module 35: Analytical & Technical Skills",
        subtitle: "The Data Bridge 📊",
        description: "Mastering the numbers and the mechanics of the web.",
        mentalModel: {
            title: "The Translator",
            explanation: "You don't need to build the engine, but you must know how it works to talk to the mechanic.",
            points: [
                "SQL: Talk to the database yourself.",
                "Metrics: Distinguish impact from vanity.",
                "APIs: Understand the data contracts."
            ]
        },
        realWorldExample: {
            product: "The Churn Dashboard",
            explanation: "Using data to stop users from leaving.",
            points: [
                "SQL showed users leaving after a specific error.",
                "Found a bug in the Profile API via logs.",
                "Fixed the leak before it became a flood."
            ]
        },
        studentTask: {
            title: "Metric Audit",
            description: "Downloads are up, but users active is down. Which metric should you present to the Board?",
            qna: [
                {
                    question: "Is SQL hard to learn?",
                    answer: "The basics (Select, Where) take 1 hour and solve 80% of your needs."
                }
            ]
        }
    },
    36: {
        title: "Module 36: Product Strategy & Planning",
        subtitle: "The Visionary filter 🗺️",
        description: "Defining the vision and saying 'No' to 90% of ideas.",
        mentalModel: {
            title: "The Funnel",
            explanation: "Inputs are infinite (Sales, CEO, Users). The output must be singular and focused.",
            points: [
                "Strategy: Focus on the 10x wins.",
                "Prioritization: Use RICE to be objective.",
                "Roadmaps: Focus on Outcomes, not features."
            ]
        },
        realWorldExample: {
            product: "The Roadmap Decision",
            explanation: "Prioritizing security over shiny features.",
            points: [
                "CEO wanted a 'Referral UI' (shiny).",
                "Data showed a 10% breach risk (stable).",
                "PM used RICE to prove Security had higher ROI."
            ]
        },
        studentTask: {
            title: "RICE Ranker",
            description: "Rank 3 tasks: 'Dark Mode', 'Fix Login Bug', 'Add Stickers' based on Effort vs Impact.",
            qna: [
                {
                    question: "What if the CEO insists?",
                    answer: "Use data and RICE scores to show the 'Opportunity Cost' of their request."
                }
            ]
        }
    },
    37: {
        title: "Module 37: Product Execution",
        subtitle: "The Implementation Engine ⚙️",
        description: "Moving from 'Idea' to 'Live' without the wheels falling off.",
        mentalModel: {
            title: "The Air Traffic Controller",
            explanation: "Managing thousands of moving parts so nothing crashes.",
            points: [
                "Scrum: Keep the rhythm moving.",
                "QA: Be the first 'User' of the feature.",
                "GTM: Ensure the world knows it's live."
            ]
        },
        realWorldExample: {
            product: "The Launch Day Check",
            explanation: "Syncing Product with Support.",
            points: [
                "Feature launched on time.",
                "Support team wasn't briefed.",
                "Execution fails if user support isn't ready."
            ]
        },
        studentTask: {
            title: "The Triage",
            description: "A major bug is found 1 hour before launch. What is your go/no-go decision?",
            qna: [
                {
                    question: "What is 'Definition of Done'?",
                    answer: "A checklist (Tests, Docs, Analytics) that must be met before code is 'finished'."
                }
            ]
        }
    },
    38: {
        title: "Module 38: Communication & Stakeholders",
        subtitle: "The Bridge-Builder 🤝",
        description: "Managing people, expectations, and the 'Social Debt' of a product.",
        mentalModel: {
            title: "The Diplomat",
            explanation: "Leading through Influence, not Command. You own the Why, they own the How.",
            points: [
                "Alignment: Get everyone on the same page.",
                "Storytelling: Make the data feel human.",
                "Conflict: Balance Design/Dev/Sales tensions."
            ]
        },
        realWorldExample: {
            product: "The Trade-off Talk",
            explanation: "Negotiating an MVP with Sales.",
            points: [
                "Sales promised the 'Moon' by Friday.",
                "Engineering said it takes 1 month.",
                "PM negotiated an MVP that solved 80% of pain by Friday."
            ]
        },
        studentTask: {
            title: "The Stakeholder Pitch",
            description: "Write a 2-sentence update to the CEO explaining why a feature is delayed by 1 week.",
            qna: [
                {
                    question: "How do I deal with arrogant stakeholders?",
                    answer: "Bring data. It's hard to argue with user session recordings or churn metrics."
                }
            ]
        }
    }

};
