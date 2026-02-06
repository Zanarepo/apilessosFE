import React, { useState } from 'react';
import PmInsight from './PmInsight';

const SystemArchitectureLesson = () => {
    // Tab State
    const [activeTab, setActiveTab] = useState('learn');

    // Request Lifecycle State
    const [currentStep, setCurrentStep] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [failureInjected, setFailureInjected] = useState(false);

    // API Contract State
    const [selectedEndpoint, setSelectedEndpoint] = useState('profile');
    const [showContractDetails, setShowContractDetails] = useState(false);

    // Task State
    const [taskRequestFlow, setTaskRequestFlow] = useState('');
    const [taskFailurePoints, setTaskFailurePoints] = useState('');
    const [taskContractRisk, setTaskContractRisk] = useState('');
    const [showTaskAnswer, setShowTaskAnswer] = useState(false);

    const lifecycleSteps = [
        { id: 'frontend', label: 'Frontend', icon: '🖥️', description: 'User clicks "Save Profile"', pmFocus: 'What data is being sent? Is action sync or async?' },
        { id: 'loadbalancer', label: 'Load Balancer', icon: '⚖️', description: 'Routes to available server', pmFocus: 'What happens during traffic spikes?' },
        { id: 'backend', label: 'Backend Logic', icon: '⚙️', description: 'Validates & applies business rules', pmFocus: 'What rules must be enforced?' },
        { id: 'database', label: 'Database', icon: '🗄️', description: 'Writes user data to storage', pmFocus: 'Is this read-heavy or write-heavy?' },
        { id: 'response', label: 'Response', icon: '📬', description: 'Returns success/error to frontend', pmFocus: 'What does user see for each outcome?' },
        { id: 'ui', label: 'UI Updated', icon: '✅', description: 'User sees confirmation message', pmFocus: 'Is the feedback clear?' }
    ];

    const apiEndpoints = {
        profile: {
            method: 'PUT',
            path: '/api/users/{userId}/profile',
            requiredFields: ['name', 'email'],
            optionalFields: ['age', 'preferences'],
            responses: { 200: 'Profile updated', 400: 'Validation error', 401: 'Unauthorized', 500: 'Server error' }
        },
        transaction: {
            method: 'POST',
            path: '/api/transactions',
            requiredFields: ['amount', 'currency', 'recipientId'],
            optionalFields: ['memo', 'idempotencyKey'],
            responses: { 201: 'Transaction created', 400: 'Invalid amount', 403: 'Insufficient funds', 500: 'Server error' }
        }
    };

    const startAnimation = () => {
        setCurrentStep(0);
        setIsAnimating(true);
        setFailureInjected(false);

        const interval = setInterval(() => {
            setCurrentStep(prev => {
                if (prev >= lifecycleSteps.length - 1) {
                    clearInterval(interval);
                    setIsAnimating(false);
                    return prev;
                }
                return prev + 1;
            });
        }, 1000);
    };

    const injectFailure = () => {
        setFailureInjected(true);
        setCurrentStep(2);
        setIsAnimating(false);
    };

    // Render the LEARN tab content (detailed theory)
    const renderLearnContent = () => (
        <div style={styles.learnContainer}>
            {/* Section 1: Purpose */}
            <section style={styles.learnSection}>
                <h3>📚 Purpose of This Section</h3>
                <p>This section helps PMs understand how software systems actually work together when a user interacts with a product. Many PM decisions fail because they don't account for <strong>system flow</strong>, <strong>data contracts</strong>, or <strong>downstream impact</strong>.</p>

                <div style={styles.outcomeBox}>
                    <h4>The goal is not to make you an architect, but to help you:</h4>
                    <ul>
                        <li>✅ Reason about system impact before committing to features</li>
                        <li>✅ Communicate clearly with engineers using shared vocabulary</li>
                        <li>✅ Validate backend behavior without writing code</li>
                    </ul>
                </div>
            </section>

            {/* Section 2: Core Learning Outcomes */}
            <section style={styles.learnSection}>
                <h3>🎯 Core Learning Outcomes</h3>
                <p>By the end of this section, you will be able to:</p>
                <ol style={styles.numberedList}>
                    <li>Explain what happens technically after a user clicks a button</li>
                    <li>Identify where failures can occur in a system</li>
                    <li>Read Swagger API documentation to confirm required inputs and outputs</li>
                    <li>Spot contract mismatches before development or release</li>
                </ol>
            </section>

            {/* Section 3: Key Concept */}
            <section style={styles.learnSection}>
                <h3>🧠 Key Concept: The Lifecycle of a Request</h3>
                <p>Every user action triggers a chain reaction across multiple systems. PMs who understand this lifecycle can:</p>
                <ul>
                    <li>Ask better scoping questions</li>
                    <li>Anticipate risks and dependencies</li>
                    <li>Make informed trade-offs around performance and reliability</li>
                </ul>
            </section>

            {/* Section 4: Request-Response Cycle */}
            <section style={styles.learnSection}>
                <h3>🔄 The Request–Response Cycle (Step-by-Step)</h3>

                <div style={styles.lifecycleStep}>
                    <div style={styles.stepHeader}>
                        <span style={styles.stepBadge}>Step 1</span>
                        <span style={styles.stepIcon}>🖥️</span>
                        <h4>Frontend</h4>
                    </div>
                    <p><strong>What happens:</strong></p>
                    <ul>
                        <li>The user clicks a button or submits a form</li>
                        <li>The frontend sends a request, often a POST or GET</li>
                        <li>Data is packaged as a JSON payload</li>
                    </ul>
                    <div style={styles.pmFocusBox}>
                        <strong>PM Focus:</strong>
                        <ul>
                            <li>What data is being sent?</li>
                            <li>Is this action synchronous or asynchronous?</li>
                            <li>Is the user blocked while waiting?</li>
                        </ul>
                    </div>
                    <div style={styles.exampleBox}>
                        <strong>Example:</strong> A user updates their profile and clicks "Save."
                    </div>
                </div>

                <div style={styles.lifecycleStep}>
                    <div style={styles.stepHeader}>
                        <span style={styles.stepBadge}>Step 2</span>
                        <span style={styles.stepIcon}>⚖️</span>
                        <h4>Load Balancer</h4>
                    </div>
                    <p><strong>What happens:</strong></p>
                    <ul>
                        <li>The request is routed to an available server</li>
                        <li>Helps distribute traffic evenly</li>
                        <li>Prevents any single server from being overloaded</li>
                    </ul>
                    <div style={styles.pmFocusBox}>
                        <strong>PM Focus:</strong>
                        <ul>
                            <li>What happens during traffic spikes?</li>
                            <li>Is this feature expected to be used frequently?</li>
                            <li>Are there peak usage times?</li>
                        </ul>
                    </div>
                    <div style={styles.exampleBox}>
                        <strong>Use case:</strong> A flash sale causes thousands of users to update carts at once.
                    </div>
                </div>

                <div style={styles.lifecycleStep}>
                    <div style={styles.stepHeader}>
                        <span style={styles.stepBadge}>Step 3</span>
                        <span style={styles.stepIcon}>⚙️</span>
                        <h4>Backend Logic</h4>
                    </div>
                    <p><strong>What happens:</strong></p>
                    <ul>
                        <li>Input validation occurs</li>
                        <li>Business rules are applied</li>
                        <li>Permissions and authentication are checked</li>
                    </ul>
                    <div style={styles.pmFocusBox}>
                        <strong>PM Focus:</strong>
                        <ul>
                            <li>What rules must be enforced?</li>
                            <li>What should happen if validation fails?</li>
                            <li>Are there edge cases?</li>
                        </ul>
                    </div>
                    <div style={styles.exampleBox}>
                        <strong>Examples:</strong> Age must be a number, Email must be unique, User must be authenticated
                    </div>
                </div>

                <div style={styles.lifecycleStep}>
                    <div style={styles.stepHeader}>
                        <span style={styles.stepBadge}>Step 4</span>
                        <span style={styles.stepIcon}>🗄️</span>
                        <h4>Database</h4>
                    </div>
                    <p><strong>What happens:</strong></p>
                    <ul>
                        <li>Data is read from or written to storage</li>
                        <li>Queries may be simple or complex</li>
                        <li>Performance depends on schema and indexes</li>
                    </ul>
                    <div style={styles.pmFocusBox}>
                        <strong>PM Focus:</strong>
                        <ul>
                            <li>Is this read-heavy or write-heavy?</li>
                            <li>Does this action affect large datasets?</li>
                            <li>Could this slow down as the product scales?</li>
                        </ul>
                    </div>
                    <div style={styles.exampleBox}>
                        <strong>Example:</strong> Saving a user's updated profile information.
                    </div>
                </div>

                <div style={styles.lifecycleStep}>
                    <div style={styles.stepHeader}>
                        <span style={styles.stepBadge}>Step 5</span>
                        <span style={styles.stepIcon}>📬</span>
                        <h4>Response</h4>
                    </div>
                    <p><strong>What happens:</strong></p>
                    <ul>
                        <li>The system sends a response back to the frontend</li>
                        <li>Includes a status code and optional data</li>
                    </ul>
                    <div style={styles.statusCodeGrid}>
                        <div style={styles.statusCodeCard}><strong>200</strong> Success</div>
                        <div style={{ ...styles.statusCodeCard, background: '#e8f5e9' }}><strong>201</strong> Created</div>
                        <div style={{ ...styles.statusCodeCard, background: '#fff3e0' }}><strong>400-level</strong> Client error</div>
                        <div style={{ ...styles.statusCodeCard, background: '#ffebee' }}><strong>500-level</strong> Server error</div>
                    </div>
                    <div style={styles.pmFocusBox}>
                        <strong>PM Focus:</strong>
                        <ul>
                            <li>What does the user see for each outcome?</li>
                            <li>Are error messages helpful?</li>
                            <li>Should retries be supported?</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Section 5: APIs as Contracts */}
            <section style={styles.learnSection}>
                <h3>📜 APIs as Contracts</h3>

                <div style={styles.conceptBox}>
                    <h4>What an API Contract Is</h4>
                    <p>An API is a <strong>formal agreement</strong> between systems:</p>
                    <ul>
                        <li>What data is expected</li>
                        <li>What data is returned</li>
                        <li>What happens when something goes wrong</li>
                    </ul>
                    <p><strong>Swagger</strong> documents this contract in a human-readable way.</p>
                </div>

                <div style={styles.warningBox}>
                    <h4>⚠️ Why This Matters for PMs</h4>
                    <p>If the contract changes without coordination:</p>
                    <ul>
                        <li>Frontend features break</li>
                        <li>Mobile apps crash</li>
                        <li>Integrations fail silently</li>
                    </ul>
                </div>

                <div style={styles.instructorNote}>
                    <strong>PM responsibility:</strong>
                    <ul>
                        <li>Ensure all teams agree on the contract before build</li>
                        <li>Confirm changes are communicated and versioned</li>
                    </ul>
                </div>
            </section>

            {/* Section 6: Real-World Use Case */}
            <section style={styles.learnSection}>
                <h3>🌍 Real-World Use Case</h3>

                <div style={styles.useCaseBox}>
                    <p><strong>Example:</strong> A PM ships a feature without checking the API contract.</p>

                    <h4>What goes wrong:</h4>
                    <ul>
                        <li>Frontend sends a field the backend doesn't expect</li>
                        <li>Backend silently drops the data</li>
                        <li>Users complain that updates don't save</li>
                    </ul>

                    <div style={styles.lessonBox}>
                        <strong>Lesson:</strong> Swagger is not documentation "for engineers only." It is a validation tool for PMs.
                    </div>
                </div>
            </section>

            {/* Section 7: Understanding JSON */}
            <section style={styles.learnSection}>
                <h3>💡 Advanced: Understanding JSON Payloads</h3>

                <div style={styles.qnaBox}>
                    <p><strong>Q:</strong> What is a JSON payload and why does it matter?</p>
                    <p><strong>A:</strong> JSON is the structured format systems use to exchange data. PMs don't need to write JSON, but they should be able to read it to:</p>
                    <ul>
                        <li>Verify the right fields are included</li>
                        <li>Spot missing or incorrect data</li>
                        <li>Understand how systems communicate</li>
                    </ul>
                </div>

                <div style={styles.exampleBox}>
                    <strong>Example JSON Payload (Conceptual):</strong>
                    <p>Name, age, email, and preferences are sent together as structured data.</p>
                </div>

                <div style={styles.discussionBox}>
                    <strong>Discussion prompts:</strong>
                    <ul>
                        <li>What happens if one field is missing?</li>
                        <li>Should the request fail or partially succeed?</li>
                    </ul>
                </div>
            </section>

            {/* Section 8: Key Takeaways */}
            <section style={styles.learnSection}>
                <h3>🎓 Key Takeaways</h3>
                <div style={styles.takeawayGrid}>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>🔗</span>
                        <p>Every user action triggers <strong>multiple systems</strong></p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>📜</span>
                        <p>APIs are <strong>contracts</strong>, not suggestions</p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>🔍</span>
                        <p>Swagger helps PMs <strong>validate assumptions</strong> early</p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>🛡️</span>
                        <p>Understanding flow <strong>prevents costly surprises</strong> later</p>
                    </div>
                </div>
            </section>

            {/* Discussion Questions */}
            <section style={styles.learnSection}>
                <h3>🤔 Discussion Questions</h3>
                <ol style={styles.numberedList}>
                    <li>Where in the request lifecycle do most bugs occur?</li>
                    <li>Which step is hardest to scale?</li>
                    <li>How can a PM reduce risk before development starts?</li>
                </ol>
            </section>

            <div style={styles.proceedBox}>
                <p>Ready to practice? Switch to the <strong>Practice</strong> tab to explore the interactive Request Lifecycle visualizer! 🚀</p>
                <button onClick={() => setActiveTab('practice')} style={styles.proceedBtn}>
                    Go to Practice →
                </button>
            </div>
        </div>
    );

    // Render the PRACTICE tab content (simulations)
    const renderPracticeContent = () => (
        <div>
            {/* Section 1: Request Lifecycle Visualizer */}
            <div style={styles.section}>
                <h3>🔄 Request Lifecycle Visualizer</h3>
                <p>Watch how a request travels through the system when a user clicks "Save Profile".</p>

                <div style={styles.lifecycleContainer}>
                    {lifecycleSteps.map((step, index) => (
                        <div key={step.id} style={{
                            ...styles.lifecycleNode,
                            ...(index === currentStep ? styles.nodeActive : {}),
                            ...(failureInjected && index === 2 ? styles.nodeFailed : {}),
                            ...(index < currentStep && !failureInjected ? styles.nodeComplete : {})
                        }}>
                            <div style={styles.nodeIcon}>{step.icon}</div>
                            <div style={styles.nodeLabel}>{step.label}</div>
                            {index === currentStep && (
                                <div style={styles.nodeDescription}>{step.description}</div>
                            )}
                            {failureInjected && index === 2 && (
                                <div style={styles.nodeError}>❌ Validation Failed: Email already exists</div>
                            )}
                        </div>
                    ))}
                </div>

                <div style={styles.controlBar}>
                    <button onClick={startAnimation} style={styles.button} disabled={isAnimating}>
                        {isAnimating ? '⏳ Running...' : '▶️ Start Request Flow'}
                    </button>
                    <button onClick={injectFailure} style={styles.dangerButton}>
                        💥 Inject Failure
                    </button>
                </div>

                {currentStep > 0 && (
                    <div style={styles.pmFocusCard}>
                        <strong>🎯 PM Focus at this stage:</strong>
                        <p>{lifecycleSteps[currentStep].pmFocus}</p>
                    </div>
                )}
            </div>

            {/* Section 2: API Contract Explorer */}
            <div style={styles.section}>
                <h3>📜 API Contract Explorer (Swagger-style)</h3>
                <p>Explore API contracts to understand data requirements.</p>

                <div style={styles.endpointSelector}>
                    <button
                        style={selectedEndpoint === 'profile' ? styles.endpointActive : styles.endpointBtn}
                        onClick={() => setSelectedEndpoint('profile')}
                    >
                        PUT /profile
                    </button>
                    <button
                        style={selectedEndpoint === 'transaction' ? styles.endpointActive : styles.endpointBtn}
                        onClick={() => setSelectedEndpoint('transaction')}
                    >
                        POST /transaction
                    </button>
                </div>

                <div style={styles.contractCard}>
                    <div style={styles.contractHeader}>
                        <span style={styles.methodBadge}>{apiEndpoints[selectedEndpoint].method}</span>
                        <code>{apiEndpoints[selectedEndpoint].path}</code>
                    </div>

                    <div style={styles.contractSection}>
                        <h4>Required Fields:</h4>
                        <div style={styles.fieldGrid}>
                            {apiEndpoints[selectedEndpoint].requiredFields.map(field => (
                                <div key={field} style={styles.fieldRequired}>{field}</div>
                            ))}
                        </div>
                    </div>

                    <div style={styles.contractSection}>
                        <h4>Optional Fields:</h4>
                        <div style={styles.fieldGrid}>
                            {apiEndpoints[selectedEndpoint].optionalFields.map(field => (
                                <div key={field} style={styles.fieldOptional}>{field}</div>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={() => setShowContractDetails(!showContractDetails)}
                        style={styles.toggleBtn}
                    >
                        {showContractDetails ? '▲ Hide Responses' : '▼ Show Response Codes'}
                    </button>

                    {showContractDetails && (
                        <div style={styles.responsesGrid}>
                            {Object.entries(apiEndpoints[selectedEndpoint].responses).map(([code, desc]) => (
                                <div key={code} style={{
                                    ...styles.responseCard,
                                    ...(code.startsWith('2') ? styles.responseSuccess : {}),
                                    ...(code.startsWith('4') ? styles.responseClient : {}),
                                    ...(code.startsWith('5') ? styles.responseServer : {})
                                }}>
                                    <strong>{code}</strong>
                                    <span>{desc}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <PmInsight
                title="PMs Should Read API Docs"
                description="You don't need to write code, but reading Swagger docs helps you catch contract mismatches before they become bugs."
                tradeOffs={[
                    "Vague requirements lead to broken contracts ('Send user data' vs 'POST /users with {name, email}')",
                    "If frontend expects 'userId' but backend sends 'user_id', the system breaks",
                    "Swagger is a validation tool for PMs, not just engineers"
                ]}
            />
        </div>
    );

    // Render the TASK tab content (capstone exercise)
    const renderTaskContent = () => (
        <div style={styles.learnContainer}>
            {/* Capstone Scenario */}
            <section style={styles.learnSection}>
                <h3>📋 Capstone: Map the Transaction Lifecycle</h3>

                <div style={styles.scenarioCard}>
                    <h4>🏦 Continuing the PayFlow Scenario</h4>
                    <p>Now that you've defined the business goal and feature, it's time to understand the <strong>technical flow</strong> behind transaction status updates.</p>

                    <div style={styles.leadershipBox}>
                        <strong>🎯 Your Task:</strong>
                        <p>Map the lifecycle of a transaction status update and identify where things can go wrong.</p>
                    </div>
                </div>
            </section>

            {/* Student Task */}
            <section style={styles.learnSection}>
                <h3>✍️ Required Deliverables</h3>

                <div style={styles.taskInputGrid}>
                    <div style={styles.taskInputSection}>
                        <label style={styles.taskLabel}>1️⃣ Request–Response Flow</label>
                        <p style={styles.taskHint}>Describe the step-by-step flow when a user initiates a transaction. Include: Frontend, API Gateway, Backend, Database, and Response.</p>
                        <textarea
                            style={styles.taskTextarea}
                            placeholder="1. User clicks 'Send Money'\n2. Frontend sends POST request...\n3. API Gateway routes to backend...\n4. Backend validates...\n5. Database writes...\n6. Response sent..."
                            value={taskRequestFlow}
                            onChange={(e) => setTaskRequestFlow(e.target.value)}
                        />
                    </div>

                    <div style={styles.taskInputSection}>
                        <label style={styles.taskLabel}>2️⃣ Failure Points (At least 3)</label>
                        <p style={styles.taskHint}>Identify where failures can occur and what happens when they do.</p>
                        <textarea
                            style={styles.taskTextarea}
                            placeholder="1. Validation failure: User enters invalid input (400 Bad Request)\n2. Database write failure: Transaction uncommitted...\n3. Network timeout: User unsure if succeeded..."
                            value={taskFailurePoints}
                            onChange={(e) => setTaskFailurePoints(e.target.value)}
                        />
                    </div>

                    <div style={styles.taskInputSection}>
                        <label style={styles.taskLabel}>3️⃣ API Contract Risk</label>
                        <p style={styles.taskHint}>Identify one potential API contract mismatch that could cause issues.</p>
                        <textarea
                            style={styles.taskTextarea}
                            placeholder="Example: Frontend sends 'user_id' but backend expects 'userId'..."
                            value={taskContractRisk}
                            onChange={(e) => setTaskContractRisk(e.target.value)}
                        />
                    </div>
                </div>

                <button
                    onClick={() => setShowTaskAnswer(!showTaskAnswer)}
                    style={styles.button}
                >
                    {showTaskAnswer ? '🔒 Hide Model Answer' : '💡 Show Model Answer'}
                </button>
            </section>

            {/* Model Answer */}
            {showTaskAnswer && (
                <section style={styles.learnSection}>
                    <h3>✅ Model Answer (Instructor Reference)</h3>

                    <div style={styles.modelAnswer}>
                        <h4>PM Mindset</h4>
                        <div style={styles.keyInsight}>
                            <strong>Key mindset:</strong> I am not designing the system; I am understanding the flow, failure points, and critical interfaces so I can <em>communicate, validate, and mitigate risks</em>.
                        </div>
                    </div>

                    <div style={styles.answerSection}>
                        <h4>✅ Request–Response Flow (Excellent Answer)</h4>
                        <div style={styles.flowDiagram}>
                            <div style={styles.flowStep}>
                                <span style={styles.flowNumber}>1</span>
                                <div>
                                    <strong>User initiates transaction (Frontend)</strong>
                                    <ul>
                                        <li>User clicks "Send Money"</li>
                                        <li>Frontend collects data (amount, recipient, user ID)</li>
                                        <li>Frontend sends POST request with JSON payload</li>
                                    </ul>
                                </div>
                            </div>
                            <div style={styles.flowStep}>
                                <span style={styles.flowNumber}>2</span>
                                <div>
                                    <strong>API Gateway / Load Balancer</strong>
                                    <ul>
                                        <li>Routes request to available backend server</li>
                                        <li>Balances load across instances</li>
                                    </ul>
                                </div>
                            </div>
                            <div style={styles.flowStep}>
                                <span style={styles.flowNumber}>3</span>
                                <div>
                                    <strong>Backend Transaction Service</strong>
                                    <ul>
                                        <li>Validates: Authentication, input fields, business rules</li>
                                        <li>Creates transaction record (status = "pending")</li>
                                        <li>Triggers async processes (notifications, ledger)</li>
                                    </ul>
                                </div>
                            </div>
                            <div style={styles.flowStep}>
                                <span style={styles.flowNumber}>4</span>
                                <div>
                                    <strong>Database / Persistence Layer</strong>
                                    <ul>
                                        <li>Writes transaction to ensure durability</li>
                                        <li>Returns success/failure to backend</li>
                                    </ul>
                                </div>
                            </div>
                            <div style={styles.flowStep}>
                                <span style={styles.flowNumber}>5</span>
                                <div>
                                    <strong>Backend Response</strong>
                                    <ul>
                                        <li>Sends acknowledgment: transaction ID, initial status</li>
                                        <li>Prepares subsequent updates via WebSocket or polling</li>
                                    </ul>
                                </div>
                            </div>
                            <div style={styles.flowStep}>
                                <span style={styles.flowNumber}>6</span>
                                <div>
                                    <strong>Frontend Update</strong>
                                    <ul>
                                        <li>Displays "Transaction Submitted"</li>
                                        <li>Polls or receives push updates for final state</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={styles.answerSection}>
                        <h4>✅ Failure Points (Excellent Examples)</h4>
                        <div style={styles.failureGrid}>
                            <div style={styles.failureCard}>
                                <strong>⚠️ Validation Failure</strong>
                                <p>User enters invalid input (negative amount, invalid recipient)</p>
                                <span style={styles.failureResult}>Backend returns 400 Bad Request</span>
                            </div>
                            <div style={styles.failureCard}>
                                <strong>⚠️ Database Write Failure</strong>
                                <p>Backend unable to persist due to overload or downtime</p>
                                <span style={styles.failureResult}>Transaction uncommitted, frontend shows pending indefinitely</span>
                            </div>
                            <div style={styles.failureCard}>
                                <strong>⚠️ Network Timeout</strong>
                                <p>API request fails to reach backend, or response delayed</p>
                                <span style={styles.failureResult}>User unsure if transaction succeeded</span>
                            </div>
                            <div style={styles.failureCard}>
                                <strong>⚠️ Async Update Failure</strong>
                                <p>WebSocket or push notification fails</p>
                                <span style={styles.failureResult}>User doesn't see updated status; history outdated</span>
                            </div>
                            <div style={styles.failureCard}>
                                <strong>⚠️ Concurrency/Duplicate</strong>
                                <p>Multiple requests for same transaction lead to duplicates</p>
                                <span style={styles.failureResult}>System must detect and handle duplicates</span>
                            </div>
                        </div>
                    </div>

                    <div style={styles.gradingNote}>
                        <h5>📝 Grading Notes</h5>
                        <p><strong>Strong answers:</strong> Include at least 3 failure points with specific consequences</p>
                        <p><strong>Weak answers:</strong> Only list failure types without explaining user impact</p>
                    </div>
                </section>
            )}
        </div>
    );

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2>🔌 Module 27: System Architecture & APIs</h2>
                <p>The Lifecycle of a Request</p>
            </div>

            {/* Tab Navigation */}
            <div style={styles.tabBar}>
                <button
                    style={activeTab === 'learn' ? styles.tabActive : styles.tab}
                    onClick={() => setActiveTab('learn')}
                >
                    📖 Learn
                </button>
                <button
                    style={activeTab === 'practice' ? styles.tabActive : styles.tab}
                    onClick={() => setActiveTab('practice')}
                >
                    🎮 Practice
                </button>
                <button
                    style={activeTab === 'task' ? styles.tabActive : styles.tab}
                    onClick={() => setActiveTab('task')}
                >
                    📝 Task
                </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'learn' && renderLearnContent()}
            {activeTab === 'practice' && renderPracticeContent()}
            {activeTab === 'task' && renderTaskContent()}
        </div>
    );
};

const styles = {
    container: { padding: '20px', maxWidth: '900px', margin: '0 auto' },
    header: { textAlign: 'center', marginBottom: '20px' },

    // Tab styles
    tabBar: { display: 'flex', borderBottom: '2px solid #1a237e', marginBottom: '25px' },
    tab: { flex: 1, padding: '15px', background: '#f5f5f5', border: 'none', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold', color: '#666' },
    tabActive: { flex: 1, padding: '15px', background: '#1a237e', color: 'white', border: 'none', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold' },

    // Learn tab styles
    learnContainer: { lineHeight: '1.8' },
    learnSection: { marginBottom: '35px', padding: '25px', background: 'white', borderRadius: '12px', border: '1px solid #e0e0e0' },
    numberedList: { paddingLeft: '25px' },

    outcomeBox: { padding: '20px', background: '#e8f5e9', borderRadius: '8px', marginTop: '15px' },
    warningBox: { padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '15px', borderLeft: '4px solid #ff9800' },
    instructorNote: { padding: '15px', background: '#e3f2fd', borderRadius: '8px', marginTop: '15px', borderLeft: '4px solid #1a237e' },
    conceptBox: { padding: '20px', background: '#f5f5f5', borderRadius: '8px', marginBottom: '15px' },

    lifecycleStep: { padding: '20px', background: '#fafafa', borderRadius: '8px', marginBottom: '15px', borderLeft: '4px solid #1a237e' },
    stepHeader: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' },
    stepBadge: { background: '#1a237e', color: 'white', padding: '5px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' },
    stepIcon: { fontSize: '1.5rem' },
    exampleBox: { padding: '15px', background: '#e8eaf6', borderRadius: '6px', marginTop: '10px' },
    pmFocusBox: { padding: '15px', background: '#fff9c4', borderRadius: '6px', marginTop: '10px' },

    statusCodeGrid: { display: 'flex', gap: '10px', marginTop: '10px', flexWrap: 'wrap' },
    statusCodeCard: { padding: '10px 15px', background: '#e8f5e9', borderRadius: '6px', fontSize: '0.9rem' },

    useCaseBox: { padding: '20px', background: '#fafafa', borderRadius: '8px' },
    lessonBox: { padding: '15px', background: '#e3f2fd', borderRadius: '6px', marginTop: '15px' },
    qnaBox: { padding: '20px', background: '#f5f5f5', borderRadius: '8px', marginBottom: '15px' },
    discussionBox: { padding: '15px', background: '#fff9c4', borderRadius: '8px', marginTop: '15px' },

    takeawayGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' },
    takeawayCard: { padding: '20px', background: '#f5f5f5', borderRadius: '8px', textAlign: 'center' },
    takeawayIcon: { fontSize: '2rem', display: 'block', marginBottom: '10px' },

    proceedBox: { padding: '25px', background: '#e8f5e9', borderRadius: '12px', textAlign: 'center', marginTop: '30px' },
    proceedBtn: { padding: '15px 30px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem', marginTop: '15px' },

    // Practice tab styles
    section: { marginBottom: '50px', padding: '25px', border: '1px solid #e0e0e0', borderRadius: '12px', background: '#fafafa' },

    lifecycleContainer: { display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center', margin: '20px 0' },
    lifecycleNode: { padding: '15px', background: 'white', border: '2px solid #ddd', borderRadius: '10px', textAlign: 'center', minWidth: '100px', transition: 'all 0.3s' },
    nodeActive: { border: '2px solid #1a237e', background: '#e3f2fd', transform: 'scale(1.05)' },
    nodeComplete: { border: '2px solid #4caf50', background: '#e8f5e9' },
    nodeFailed: { border: '2px solid #f44336', background: '#ffebee' },
    nodeIcon: { fontSize: '2rem', marginBottom: '5px' },
    nodeLabel: { fontWeight: 'bold', fontSize: '0.85rem' },
    nodeDescription: { fontSize: '0.75rem', marginTop: '5px', color: '#666' },
    nodeError: { fontSize: '0.75rem', marginTop: '5px', color: '#f44336', fontWeight: 'bold' },

    controlBar: { display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '20px' },
    button: { padding: '12px 24px', background: '#1a237e', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
    dangerButton: { padding: '12px 24px', background: '#f44336', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
    pmFocusCard: { padding: '15px', background: '#fff9c4', borderRadius: '8px', marginTop: '20px' },

    endpointSelector: { display: 'flex', gap: '10px', marginBottom: '20px' },
    endpointBtn: { padding: '10px 20px', background: 'white', border: '1px solid #ddd', borderRadius: '8px', cursor: 'pointer', fontFamily: 'monospace' },
    endpointActive: { padding: '10px 20px', background: '#1a237e', color: 'white', border: '1px solid #1a237e', borderRadius: '8px', cursor: 'pointer', fontFamily: 'monospace' },

    contractCard: { background: 'white', padding: '20px', borderRadius: '10px', border: '1px solid #ddd' },
    contractHeader: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px', paddingBottom: '15px', borderBottom: '1px solid #eee' },
    methodBadge: { padding: '5px 12px', background: '#4caf50', color: 'white', borderRadius: '4px', fontWeight: 'bold' },
    contractSection: { marginBottom: '20px' },
    fieldGrid: { display: 'flex', gap: '10px', flexWrap: 'wrap' },
    fieldRequired: { padding: '8px 12px', background: '#ffebee', borderRadius: '6px', fontSize: '0.85rem', border: '1px solid #ffcdd2' },
    fieldOptional: { padding: '8px 12px', background: '#e3f2fd', borderRadius: '6px', fontSize: '0.85rem', border: '1px solid #bbdefb' },
    toggleBtn: { padding: '10px 20px', background: '#f5f5f5', border: '1px solid #ddd', borderRadius: '6px', cursor: 'pointer', width: '100%', marginTop: '10px' },
    responsesGrid: { display: 'grid', gap: '10px', marginTop: '15px' },
    responseCard: { display: 'flex', justifyContent: 'space-between', padding: '10px 15px', borderRadius: '6px' },
    responseSuccess: { background: '#e8f5e9', border: '1px solid #c8e6c9' },
    responseClient: { background: '#fff3e0', border: '1px solid #ffe0b2' },
    responseServer: { background: '#ffebee', border: '1px solid #ffcdd2' },

    // Task tab styles
    scenarioCard: { padding: '25px', background: '#f5f5f5', borderRadius: '12px', marginBottom: '20px' },
    leadershipBox: { padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '15px', borderLeft: '4px solid #ff9800' },
    taskInputGrid: { display: 'grid', gap: '20px' },
    taskInputSection: { background: '#fafafa', padding: '20px', borderRadius: '8px', borderLeft: '4px solid #1a237e' },
    taskLabel: { fontWeight: 'bold', fontSize: '1.1rem', color: '#1a237e', display: 'block', marginBottom: '5px' },
    taskHint: { color: '#666', fontSize: '0.9rem', marginBottom: '10px' },
    taskTextarea: { width: '100%', minHeight: '120px', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem', resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit' },
    modelAnswer: { padding: '20px', background: '#fafafa', borderRadius: '8px', marginBottom: '20px' },
    keyInsight: { padding: '15px', background: '#e8f5e9', borderRadius: '8px', marginTop: '10px' },
    answerSection: { marginTop: '20px' },
    flowDiagram: { display: 'grid', gap: '12px' },
    flowStep: { display: 'flex', gap: '15px', padding: '15px', background: 'white', borderRadius: '8px', borderLeft: '4px solid #1a237e' },
    flowNumber: { width: '30px', height: '30px', background: '#1a237e', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 },
    failureGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' },
    failureCard: { padding: '15px', background: '#fff3e0', borderRadius: '8px', borderTop: '4px solid #ff9800' },
    failureResult: { display: 'block', marginTop: '10px', padding: '8px', background: '#ffebee', borderRadius: '4px', fontSize: '0.85rem', color: '#c62828' },
    gradingNote: { padding: '15px', background: '#fff9c4', borderRadius: '8px', marginTop: '20px' }
};

export default SystemArchitectureLesson;
