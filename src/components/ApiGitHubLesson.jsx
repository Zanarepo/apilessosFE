import React, { useState } from 'react';
import PmInsight from './PmInsight';

const ApiGitHubLesson = () => {
    // Tab State
    const [activeTab, setActiveTab] = useState('learn');

    // Postman Simulator State
    const [request, setRequest] = useState({
        method: 'GET',
        endpoint: '/users/123',
        headers: { Authorization: 'Bearer token_abc123' },
        body: ''
    });
    const [response, setResponse] = useState(null);

    // PR Analyzer State
    const [selectedPR, setSelectedPR] = useState(0);

    // Status Code Quiz State
    const [quizAnswers, setQuizAnswers] = useState({});
    const [showQuizResults, setShowQuizResults] = useState(false);

    // Task State
    const [taskApiAnalysis, setTaskApiAnalysis] = useState('');
    const [taskPRRisks, setTaskPRRisks] = useState('');
    const [taskQuestions, setTaskQuestions] = useState('');
    const [showTaskAnswer, setShowTaskAnswer] = useState(false);

    const mockPRs = [
        {
            title: "Add user profile editing",
            author: "dev-sarah",
            status: "Review Required",
            description: "Implements PUT /users/:id endpoint for profile updates",
            linkedTicket: "TICKET-1234",
            warnings: ["TODO: Add rate limiting", "Note: Edge case for empty avatar not handled"],
            approvals: 1,
            requiredApprovals: 2
        },
        {
            title: "Fix payment processing timeout",
            author: "dev-james",
            status: "Approved",
            description: "Increases timeout from 10s to 30s for payment API calls",
            linkedTicket: "BUG-567",
            warnings: [],
            approvals: 2,
            requiredApprovals: 2
        }
    ];

    const statusCodeQuiz = [
        { code: 401, question: "User tries to access without logging in", correct: "Unauthorized - login required" },
        { code: 403, question: "User logged in but lacks permission", correct: "Forbidden - access denied" },
        { code: 404, question: "User requests a deleted resource", correct: "Not Found - resource doesn't exist" },
        { code: 500, question: "Server crashes during request processing", correct: "Server Error - something broke" }
    ];

    const simulateRequest = () => {
        const { method, endpoint, headers } = request;

        if (!headers.Authorization || headers.Authorization === 'Bearer ') {
            setResponse({ status: 401, statusText: 'Unauthorized', body: { error: 'Missing or invalid authentication token' } });
            return;
        }

        if (endpoint.includes('999')) {
            setResponse({ status: 404, statusText: 'Not Found', body: { error: 'User not found' } });
            return;
        }

        if (method === 'GET') {
            setResponse({
                status: 200,
                statusText: 'OK',
                body: { id: 123, name: 'John Doe', email: 'john@example.com', created_at: '2024-01-15' }
            });
        } else if (method === 'POST' || method === 'PUT') {
            try {
                const bodyData = JSON.parse(request.body || '{}');
                if (!bodyData.name) {
                    setResponse({ status: 400, statusText: 'Bad Request', body: { error: 'Missing required field: name' } });
                    return;
                }
                setResponse({ status: method === 'POST' ? 201 : 200, statusText: method === 'POST' ? 'Created' : 'OK', body: { ...bodyData, id: 123, updated_at: new Date().toISOString() } });
            } catch (e) {
                setResponse({ status: 400, statusText: 'Bad Request', body: { error: 'Invalid JSON in request body' } });
            }
        } else if (method === 'DELETE') {
            setResponse({ status: 204, statusText: 'No Content', body: null });
        }
    };

    // Render the LEARN tab content (detailed theory)
    const renderLearnContent = () => (
        <div style={styles.learnContainer}>
            {/* Section 1: Purpose */}
            <section style={styles.learnSection}>
                <h3>📚 Purpose of This Section</h3>
                <p>This section teaches PMs how to <strong>observe and validate engineering work</strong> using the same tools engineers use—without writing production code.</p>

                <div style={styles.warningBox}>
                    <h4>⚠️ Many PMs feel blind during development because:</h4>
                    <ul>
                        <li>They can't verify backend behavior themselves</li>
                        <li>They don't know what a PR actually represents</li>
                        <li>They rely entirely on status updates</li>
                    </ul>
                </div>

                <div style={styles.outcomeBox}>
                    <strong>This section removes that dependency and increases PM confidence.</strong>
                </div>
            </section>

            {/* Section 2: Core Learning Outcomes */}
            <section style={styles.learnSection}>
                <h3>🎯 Core Learning Outcomes</h3>
                <p>By the end of this section, you will be able to:</p>
                <ol style={styles.numberedList}>
                    <li>Perform basic <strong>API validation</strong> using Postman</li>
                    <li>Interpret <strong>HTTP status codes</strong> correctly</li>
                    <li>Understand where a feature is in the <strong>GitHub workflow</strong></li>
                    <li>Ask informed questions during <strong>code review and release readiness</strong></li>
                </ol>
            </section>

            {/* Section 3: Key Concept */}
            <section style={styles.learnSection}>
                <h3>🧠 Key Concept: PMs Don't Build Code — They Validate Behavior</h3>

                <div style={styles.conceptBox}>
                    <p><strong>Clarify early:</strong></p>
                    <ul>
                        <li>PMs are <strong>not</strong> expected to write backend logic</li>
                        <li>PMs <strong>are</strong> expected to validate that systems behave as intended</li>
                    </ul>
                </div>

                <div style={styles.instructorNote}>
                    <strong>Using Postman and GitHub allows PMs to:</strong>
                    <ul>
                        <li>Catch issues earlier</li>
                        <li>Reduce back-and-forth with engineers</li>
                        <li>Participate meaningfully in delivery discussions</li>
                    </ul>
                </div>
            </section>

            {/* Section 4: Postman for PMs */}
            <section style={styles.learnSection}>
                <h3>📬 Postman for PMs: API Validation</h3>

                <div style={styles.conceptBox}>
                    <h4>What Postman Is</h4>
                    <p>Postman is a tool that lets you send requests directly to an API and see the response.</p>

                    <p><strong>Think of it as:</strong></p>
                    <ul>
                        <li>"Talking directly to the backend"</li>
                        <li>Bypassing the UI to validate behavior</li>
                    </ul>
                </div>

                <div style={styles.useCaseBox}>
                    <h4>What PMs Use Postman For</h4>
                    <ul>
                        <li>Verify API responses match requirements</li>
                        <li>Test edge cases and empty states</li>
                        <li>Confirm error handling before frontend integration</li>
                    </ul>
                </div>

                <h4>Core Postman Concepts (PM-Level)</h4>

                <div style={styles.conceptGrid}>
                    <div style={styles.conceptCard}>
                        <h5>📋 Headers</h5>
                        <p><strong>What they are:</strong> Metadata sent with the request (commonly include auth tokens)</p>
                        <div style={styles.pmFocusBox}>
                            <strong>PM Focus:</strong>
                            <ul>
                                <li>Does the request fail if auth is missing?</li>
                                <li>What happens when the token is invalid?</li>
                            </ul>
                        </div>
                    </div>

                    <div style={styles.conceptCard}>
                        <h5>🔢 Status Codes</h5>
                        <p><strong>Common ones PMs must know:</strong></p>
                        <div style={styles.statusCodeGrid}>
                            <span style={styles.successCode}>200 Success</span>
                            <span style={styles.successCode}>201 Created</span>
                            <span style={styles.clientCode}>400 Bad Request</span>
                            <span style={styles.clientCode}>401 Unauthorized</span>
                            <span style={styles.clientCode}>403 Forbidden</span>
                            <span style={styles.serverCode}>500 Server Error</span>
                        </div>
                    </div>

                    <div style={styles.conceptCard}>
                        <h5>∅ Empty States & Null Values</h5>
                        <p><strong>Why this matters:</strong> Real users often have missing data. Systems fail if this isn't tested.</p>
                        <div style={styles.exampleBox}>
                            <strong>Example:</strong> Sending a request without an optional field.
                        </div>
                        <div style={styles.pmFocusBox}>
                            <strong>PM question:</strong> Does the API handle this gracefully or crash?
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 5: GitHub for PMs */}
            <section style={styles.learnSection}>
                <h3>🐙 GitHub for PMs: Understanding the Workflow</h3>

                <div style={styles.conceptBox}>
                    <h4>What GitHub Represents</h4>
                    <p>GitHub is the <strong>source of truth</strong> for:</p>
                    <ul>
                        <li>What code exists</li>
                        <li>What's under review</li>
                        <li>What's ready to ship</li>
                    </ul>

                    <p><strong>For PMs, it answers:</strong></p>
                    <ul>
                        <li>Is the feature actually built?</li>
                        <li>Is it still being reviewed?</li>
                        <li>Is it blocked?</li>
                    </ul>
                </div>

                <h4>Key GitHub Concepts PMs Should Understand</h4>

                <div style={styles.githubFlow}>
                    <div style={styles.flowStep}>
                        <div style={styles.flowIcon}>🌿</div>
                        <h5>Feature Branch</h5>
                        <p>A copy of the main codebase where new work happens.</p>
                        <div style={styles.pmInsightSmall}>
                            <strong>PM insight:</strong> If work is still on a feature branch, it's not shipped.
                        </div>
                    </div>

                    <div style={styles.flowArrow}>→</div>

                    <div style={styles.flowStep}>
                        <div style={styles.flowIcon}>📋</div>
                        <h5>Pull Request (PR)</h5>
                        <p>A request to merge code into the main product. The peer review stage.</p>
                        <div style={styles.pmInsightSmall}>
                            <strong>What PMs should read:</strong> PR title, description, linked tickets, known limitations.
                        </div>
                    </div>

                    <div style={styles.flowArrow}>→</div>

                    <div style={styles.flowStep}>
                        <div style={styles.flowIcon}>🔀</div>
                        <h5>Merge</h5>
                        <p>Code is integrated into the main branch.</p>
                        <div style={styles.warningSmall}>
                            ⚠️ <strong>Merged ≠ Released.</strong> Still may not be live if deployments are separate.
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 6: Why Merges Take Time */}
            <section style={styles.learnSection}>
                <h3>⏰ Why Merges Take Time (Demystifying Delays)</h3>

                <div style={styles.useCaseBox}>
                    <h4>Common Reasons</h4>
                    <ul>
                        <li><strong>Merge conflicts:</strong> Multiple changes touch the same code</li>
                        <li><strong>Failing automated tests:</strong> Must pass before merge</li>
                        <li><strong>Required approvals:</strong> Peer review is essential</li>
                        <li><strong>Deployment sequencing:</strong> Changes must be coordinated</li>
                    </ul>
                </div>

                <div style={styles.instructorNote}>
                    <strong>Teach students:</strong> Delays are often <strong>risk management</strong>, not inefficiency.
                </div>
            </section>

            {/* Section 7: Real-World Use Case */}
            <section style={styles.learnSection}>
                <h3>🌍 Real-World PM Use Case</h3>

                <div style={styles.useCaseCard}>
                    <p><strong>A PM assumes a feature is done because "code is written."</strong></p>

                    <h4>What goes wrong:</h4>
                    <ul>
                        <li>PR not reviewed</li>
                        <li>Tests failing</li>
                        <li>Feature misses release window</li>
                    </ul>

                    <div style={styles.lessonBox}>
                        <strong>Lesson:</strong> GitHub shows <strong>reality</strong>, not status updates.
                    </div>
                </div>
            </section>

            {/* Section 8: Advanced Q&A */}
            <section style={styles.learnSection}>
                <h3>💡 Advanced Q&A: Merge Delays</h3>

                <div style={styles.qnaBox}>
                    <p><strong>Q:</strong> Why does it take so long to merge code?</p>
                    <p><strong>A:</strong> Merging often involves resolving conflicts where multiple changes touch the same logic and running automated tests to ensure no regressions are introduced. These steps protect the product from breaking existing functionality.</p>
                </div>

                <div style={styles.instructorNote}>
                    <strong>PM takeaway:</strong> Time spent here <strong>prevents outages later</strong>.
                </div>
            </section>

            {/* Section 9: Key Takeaways */}
            <section style={styles.learnSection}>
                <h3>🎓 Key Takeaways</h3>
                <div style={styles.takeawayGrid}>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>✅</span>
                        <p>PMs can validate backend behavior <strong>without coding</strong></p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>📬</span>
                        <p>Postman helps <strong>test assumptions early</strong></p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>🐙</span>
                        <p>GitHub reflects the <strong>true state of delivery</strong></p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>🤝</span>
                        <p>Understanding workflow builds <strong>credibility</strong> with engineers</p>
                    </div>
                </div>
            </section>

            {/* Discussion Questions */}
            <section style={styles.learnSection}>
                <h3>🤔 Discussion Questions</h3>
                <ol style={styles.numberedList}>
                    <li>How can Postman reduce frontend-backend friction?</li>
                    <li>What signals in a PR indicate risk?</li>
                    <li>What's the difference between "merged" and "released"?</li>
                </ol>
            </section>

            <div style={styles.proceedBox}>
                <p>Ready to practice? Switch to the <strong>Practice</strong> tab to use the Postman Sandbox and analyze PRs! 🚀</p>
                <button onClick={() => setActiveTab('practice')} style={styles.proceedBtn}>
                    Go to Practice →
                </button>
            </div>
        </div>
    );

    // Render the PRACTICE tab content (simulations)
    const renderPracticeContent = () => (
        <div>
            {/* Section 1: Postman Sandbox */}
            <div style={styles.section}>
                <h3>📬 Postman Sandbox</h3>
                <p>Test API requests and observe how different inputs affect responses.</p>

                <div style={styles.postmanContainer}>
                    <div style={styles.requestPanel}>
                        <div style={styles.methodSelect}>
                            {['GET', 'POST', 'PUT', 'DELETE'].map(method => (
                                <button
                                    key={method}
                                    style={request.method === method ? styles.methodActive : styles.methodBtn}
                                    onClick={() => setRequest({ ...request, method })}
                                >
                                    {method}
                                </button>
                            ))}
                        </div>

                        <input
                            type="text"
                            style={styles.endpointInput}
                            placeholder="/users/123"
                            value={request.endpoint}
                            onChange={(e) => setRequest({ ...request, endpoint: e.target.value })}
                        />

                        <div style={styles.headerSection}>
                            <label>Authorization Header:</label>
                            <input
                                type="text"
                                style={styles.headerInput}
                                placeholder="Bearer token_abc123"
                                value={request.headers.Authorization}
                                onChange={(e) => setRequest({ ...request, headers: { Authorization: e.target.value } })}
                            />
                        </div>

                        {(request.method === 'POST' || request.method === 'PUT') && (
                            <div style={styles.bodySection}>
                                <label>Request Body (JSON):</label>
                                <textarea
                                    style={styles.bodyTextarea}
                                    placeholder='{"name": "John", "email": "john@example.com"}'
                                    value={request.body}
                                    onChange={(e) => setRequest({ ...request, body: e.target.value })}
                                />
                            </div>
                        )}

                        <button onClick={simulateRequest} style={styles.sendButton}>
                            🚀 Send Request
                        </button>
                    </div>

                    {response && (
                        <div style={styles.responsePanel}>
                            <div style={{
                                ...styles.statusBadge,
                                background: response.status < 300 ? '#4caf50' : response.status < 500 ? '#ff9800' : '#f44336'
                            }}>
                                {response.status} {response.statusText}
                            </div>
                            <pre style={styles.responseBody}>
                                {response.body ? JSON.stringify(response.body, null, 2) : '(No content)'}
                            </pre>
                        </div>
                    )}
                </div>
            </div>

            {/* Section 2: PR Analyzer */}
            <div style={styles.section}>
                <h3>📋 Pull Request Analyzer</h3>
                <p>Learn to read PRs and ask the right questions.</p>

                <div style={styles.prSelector}>
                    {mockPRs.map((pr, index) => (
                        <button
                            key={index}
                            style={selectedPR === index ? styles.prBtnActive : styles.prBtn}
                            onClick={() => setSelectedPR(index)}
                        >
                            {pr.title}
                        </button>
                    ))}
                </div>

                <div style={styles.prCard}>
                    <div style={styles.prHeader}>
                        <h4>{mockPRs[selectedPR].title}</h4>
                        <span style={{
                            ...styles.prStatus,
                            background: mockPRs[selectedPR].status === 'Approved' ? '#4caf50' : '#ff9800'
                        }}>
                            {mockPRs[selectedPR].status}
                        </span>
                    </div>

                    <div style={styles.prMeta}>
                        <span>👤 {mockPRs[selectedPR].author}</span>
                        <span>🎫 {mockPRs[selectedPR].linkedTicket}</span>
                        <span>✅ {mockPRs[selectedPR].approvals}/{mockPRs[selectedPR].requiredApprovals} approvals</span>
                    </div>

                    <p style={styles.prDesc}>{mockPRs[selectedPR].description}</p>

                    {mockPRs[selectedPR].warnings.length > 0 && (
                        <div style={styles.prWarnings}>
                            <h5>⚠️ Warning Signs for PMs:</h5>
                            {mockPRs[selectedPR].warnings.map((warning, i) => (
                                <div key={i} style={styles.warningItem}>{warning}</div>
                            ))}
                        </div>
                    )}

                    <div style={styles.prQuestions}>
                        <h5>🎯 Questions a PM Should Ask:</h5>
                        <ul>
                            <li>Does this PR cover all acceptance criteria?</li>
                            <li>Are there known edge cases not handled yet?</li>
                            <li>Is this behind a feature flag?</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Section 3: Status Code Quiz */}
            <div style={styles.section}>
                <h3>🧠 Status Code Quiz</h3>
                <p>Match the scenario to the correct status code meaning.</p>

                <div style={styles.quizContainer}>
                    {statusCodeQuiz.map((item, index) => (
                        <div key={index} style={styles.quizItem}>
                            <div style={styles.quizCode}>{item.code}</div>
                            <div style={styles.quizQuestion}>{item.question}</div>
                            <input
                                type="text"
                                style={styles.quizInput}
                                placeholder="What does this mean for the user?"
                                value={quizAnswers[index] || ''}
                                onChange={(e) => setQuizAnswers({ ...quizAnswers, [index]: e.target.value })}
                            />
                            {showQuizResults && (
                                <div style={styles.quizAnswer}>
                                    ✅ {item.correct}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <button onClick={() => setShowQuizResults(!showQuizResults)} style={styles.button}>
                    {showQuizResults ? '🔄 Reset' : '✅ Show Answers'}
                </button>
            </div>

            <PmInsight
                title="You Don't Need to Code to Validate"
                description="Postman lets you talk directly to the backend. GitHub shows you the real delivery status. Together, they make you a more effective PM."
                tradeOffs={[
                    "Try removing the auth token to see what happens (401 Unauthorized)",
                    "Try requesting a non-existent user: /users/999 (404 Not Found)",
                    "PRs with TODO comments or incomplete approvals are risks"
                ]}
            />
        </div>
    );

    // Render the TASK tab content (capstone exercise)
    const renderTaskContent = () => (
        <div style={styles.learnContainer}>
            {/* Capstone Scenario */}
            <section style={styles.learnSection}>
                <h3>📋 Capstone: Validate Before Release</h3>

                <div style={styles.scenarioCard}>
                    <h4>🏦 Continuing the PayFlow Scenario</h4>
                    <p>The Transaction Status Visibility feature is almost ready for release. Before giving go/no-go approval, you need to <strong>validate the API behavior</strong> and <strong>review the PR</strong>.</p>

                    <div style={styles.leadershipBox}>
                        <strong>🎯 Your Task:</strong>
                        <p>Analyze the API response, identify risks in the PR, and prepare questions for the engineering team.</p>
                    </div>
                </div>
            </section>

            {/* Mock API Response */}
            <section style={styles.learnSection}>
                <h3>📡 API Response to Analyze</h3>

                <div style={styles.mockApiBox}>
                    <div style={styles.apiHeader}>
                        <span style={styles.methodBadge}>GET</span>
                        <code>/api/transactions/status?userId=123</code>
                    </div>
                    <pre style={styles.apiResponse}>{
                        `{
  "transactions": [
    {
      "id": "txn_001",
      "amount": 150.00,
      "status": "completed",
      "updated_at": "2024-01-15T10:30:00Z"
    },
    {
      "id": "txn_002",
      "amount": null,
      "status": "pending",
      "updated_at": null
    }
  ],
  "last_sync": "2024-01-15T10:35:00Z"
}`
                    }</pre>
                </div>
            </section>

            {/* Mock PR */}
            <section style={styles.learnSection}>
                <h3>📝 PR to Review</h3>

                <div style={styles.mockPrBox}>
                    <div style={styles.prHeaderMock}>
                        <h4>feat: Add real-time transaction status updates</h4>
                        <span style={styles.prStatusYellow}>Review Required</span>
                    </div>
                    <div style={styles.prMetaMock}>
                        <span>👤 dev-alex</span>
                        <span>🎫 TICKET-4567</span>
                        <span>✅ 1/2 approvals</span>
                    </div>
                    <div style={styles.prDescMock}>
                        <p>Implements WebSocket connection for real-time status updates. Adds polling fallback for browsers without WebSocket support.</p>
                        <div style={styles.prComments}>
                            <p><strong>Known limitations:</strong></p>
                            <ul>
                                <li>TODO: Add reconnection logic for dropped connections</li>
                                <li>Note: Error state for timeout not yet styled</li>
                                <li>Performance tested up to 1,000 concurrent users</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Student Task */}
            <section style={styles.learnSection}>
                <h3>✍️ Your Analysis</h3>

                <div style={styles.taskInputGrid}>
                    <div style={styles.taskInputSection}>
                        <label style={styles.taskLabel}>1️⃣ API Response Analysis</label>
                        <p style={styles.taskHint}>What issues do you notice in the API response? What would you flag before release?</p>
                        <textarea
                            style={styles.taskTextarea}
                            placeholder="I notice that txn_002 has null values for amount and updated_at. This could cause frontend crashes if not handled..."
                            value={taskApiAnalysis}
                            onChange={(e) => setTaskApiAnalysis(e.target.value)}
                        />
                    </div>

                    <div style={styles.taskInputSection}>
                        <label style={styles.taskLabel}>2️⃣ PR Risk Assessment</label>
                        <p style={styles.taskHint}>What risks do you see in this PR? Would you approve release?</p>
                        <textarea
                            style={styles.taskTextarea}
                            placeholder="Risks I see: 1) Reconnection logic is a TODO, not implemented. 2) Only tested to 1,000 users but we expect 5,000..."
                            value={taskPRRisks}
                            onChange={(e) => setTaskPRRisks(e.target.value)}
                        />
                    </div>

                    <div style={styles.taskInputSection}>
                        <label style={styles.taskLabel}>3️⃣ Questions for Engineering</label>
                        <p style={styles.taskHint}>What questions would you ask before giving release approval?</p>
                        <textarea
                            style={styles.taskTextarea}
                            placeholder="1. What happens if WebSocket disconnects mid-transaction?\n2. Can we test with 5,000 users before release?..."
                            value={taskQuestions}
                            onChange={(e) => setTaskQuestions(e.target.value)}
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
                    <h3>✅ Model Answer</h3>

                    <div style={styles.modelAnswerSection}>
                        <h4>📡 API Analysis (Excellent)</h4>
                        <div style={styles.answerContent}>
                            <ul>
                                <li><strong>Null amount:</strong> txn_002 has null amount — frontend must handle this gracefully or show "Amount pending"</li>
                                <li><strong>Null timestamp:</strong> updated_at is null — could break relative time displays ("5 minutes ago")</li>
                                <li><strong>Inconsistent status:</strong> Pending transaction shouldn't have null amount if initialized correctly</li>
                            </ul>
                            <div style={styles.recommendationBox}>
                                <strong>Recommendation:</strong> Test in Postman with edge cases before sign-off. Confirm frontend handles nulls.
                            </div>
                        </div>
                    </div>

                    <div style={styles.modelAnswerSection}>
                        <h4>⚠️ PR Risks (Excellent)</h4>
                        <div style={styles.riskGrid}>
                            <div style={styles.riskCard}>
                                <strong>🚨 High Risk</strong>
                                <p>Reconnection logic is TODO — users on unstable networks will lose updates</p>
                            </div>
                            <div style={styles.riskCard}>
                                <strong>🚨 High Risk</strong>
                                <p>Only tested to 1,000 users but we expect 5,000 at peak</p>
                            </div>
                            <div style={styles.riskCard}>
                                <strong>⚠️ Medium Risk</strong>
                                <p>Error state styling not complete — user experience gap</p>
                            </div>
                            <div style={styles.riskCard}>
                                <strong>⚠️ Medium Risk</strong>
                                <p>Only 1 of 2 required approvals — needs another review</p>
                            </div>
                        </div>
                        <div style={styles.verdictBox}>
                            <strong>Verdict:</strong> NOT ready for release. Reconnection logic and load testing are blockers.
                        </div>
                    </div>

                    <div style={styles.modelAnswerSection}>
                        <h4>❓ Questions for Engineering (Excellent)</h4>
                        <ol>
                            <li>What happens if the WebSocket connection drops mid-update? Will users see stale data?</li>
                            <li>Can we run a load test at 5,000 concurrent users before release?</li>
                            <li>Is there a feature flag so we can roll back quickly if issues arise?</li>
                            <li>What's the timeline for completing the reconnection logic?</li>
                            <li>How will users know if they're seeing cached vs. real-time data?</li>
                        </ol>
                    </div>

                    <div style={styles.gradingNote}>
                        <h5>📝 Grading Criteria</h5>
                        <ul>
                            <li><strong>Full marks:</strong> Identifies null values, cites specific PR risks, asks targeted questions</li>
                            <li><strong>Partial credit:</strong> Some issues identified but missing depth</li>
                            <li><strong>Weak:</strong> Says "looks fine" without detailed analysis</li>
                        </ul>
                    </div>
                </section>
            )}
        </div>
    );

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2>🔧 Module 30: Hands-on API Testing & GitHub</h2>
                <p>Validate Without Coding</p>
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
    exampleBox: { padding: '15px', background: '#e8eaf6', borderRadius: '6px', marginTop: '10px' },
    pmFocusBox: { padding: '15px', background: '#fff9c4', borderRadius: '6px', marginTop: '10px' },
    useCaseBox: { padding: '20px', background: '#fafafa', borderRadius: '8px', marginTop: '15px' },
    useCaseCard: { padding: '20px', background: '#fafafa', borderRadius: '8px' },
    lessonBox: { padding: '15px', background: '#e3f2fd', borderRadius: '6px', marginTop: '15px' },
    qnaBox: { padding: '20px', background: '#f5f5f5', borderRadius: '8px', marginBottom: '15px' },

    conceptGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px', marginTop: '15px' },
    conceptCard: { padding: '20px', background: '#fafafa', borderRadius: '8px', border: '1px solid #e0e0e0' },

    statusCodeGrid: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' },
    successCode: { padding: '5px 10px', background: '#e8f5e9', borderRadius: '4px', fontSize: '0.85rem' },
    clientCode: { padding: '5px 10px', background: '#fff3e0', borderRadius: '4px', fontSize: '0.85rem' },
    serverCode: { padding: '5px 10px', background: '#ffebee', borderRadius: '4px', fontSize: '0.85rem' },

    githubFlow: { display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: '15px', flexWrap: 'wrap', marginTop: '20px' },
    flowStep: { flex: '1 1 200px', padding: '20px', background: '#fafafa', borderRadius: '8px', textAlign: 'center', minWidth: '180px' },
    flowIcon: { fontSize: '2rem', marginBottom: '10px' },
    flowArrow: { fontSize: '1.5rem', color: '#1a237e', alignSelf: 'center' },
    pmInsightSmall: { padding: '10px', background: '#e3f2fd', borderRadius: '6px', fontSize: '0.85rem', marginTop: '10px', textAlign: 'left' },
    warningSmall: { padding: '10px', background: '#fff3e0', borderRadius: '6px', fontSize: '0.85rem', marginTop: '10px', textAlign: 'left' },

    takeawayGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' },
    takeawayCard: { padding: '20px', background: '#f5f5f5', borderRadius: '8px', textAlign: 'center' },
    takeawayIcon: { fontSize: '2rem', display: 'block', marginBottom: '10px' },

    proceedBox: { padding: '25px', background: '#e8f5e9', borderRadius: '12px', textAlign: 'center', marginTop: '30px' },
    proceedBtn: { padding: '15px 30px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem', marginTop: '15px' },

    // Practice tab styles
    section: { marginBottom: '50px', padding: '25px', border: '1px solid #e0e0e0', borderRadius: '12px', background: '#fafafa' },

    postmanContainer: { display: 'grid', gap: '20px' },
    requestPanel: { background: 'white', padding: '20px', borderRadius: '10px', border: '1px solid #ddd' },
    methodSelect: { display: 'flex', gap: '8px', marginBottom: '15px' },
    methodBtn: { padding: '8px 16px', background: 'white', border: '1px solid #ddd', borderRadius: '6px', cursor: 'pointer' },
    methodActive: { padding: '8px 16px', background: '#1a237e', color: 'white', border: '1px solid #1a237e', borderRadius: '6px', cursor: 'pointer' },
    endpointInput: { width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '6px', marginBottom: '15px', fontFamily: 'monospace', boxSizing: 'border-box' },
    headerSection: { marginBottom: '15px' },
    headerInput: { width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px', marginTop: '5px', fontFamily: 'monospace', boxSizing: 'border-box' },
    bodySection: { marginBottom: '15px' },
    bodyTextarea: { width: '100%', minHeight: '80px', padding: '10px', border: '1px solid #ddd', borderRadius: '6px', marginTop: '5px', fontFamily: 'monospace', boxSizing: 'border-box' },
    sendButton: { width: '100%', padding: '12px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' },

    responsePanel: { background: 'white', padding: '20px', borderRadius: '10px', border: '1px solid #ddd' },
    statusBadge: { display: 'inline-block', padding: '8px 16px', color: 'white', borderRadius: '6px', fontWeight: 'bold', marginBottom: '15px' },
    responseBody: { background: '#f5f5f5', padding: '15px', borderRadius: '6px', overflow: 'auto', fontFamily: 'monospace', fontSize: '0.9rem' },

    prSelector: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' },
    prBtn: { padding: '10px 20px', background: 'white', border: '1px solid #ddd', borderRadius: '8px', cursor: 'pointer' },
    prBtnActive: { padding: '10px 20px', background: '#1a237e', color: 'white', border: '1px solid #1a237e', borderRadius: '8px', cursor: 'pointer' },

    prCard: { background: 'white', padding: '20px', borderRadius: '10px', border: '1px solid #ddd' },
    prHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' },
    prStatus: { padding: '5px 12px', color: 'white', borderRadius: '20px', fontSize: '0.85rem' },
    prMeta: { display: 'flex', gap: '15px', marginBottom: '15px', fontSize: '0.9rem', color: '#666', flexWrap: 'wrap' },
    prDesc: { padding: '15px', background: '#f5f5f5', borderRadius: '6px', marginBottom: '15px' },
    prWarnings: { padding: '15px', background: '#fff3e0', borderRadius: '6px', marginBottom: '15px' },
    warningItem: { padding: '8px', background: 'white', borderRadius: '4px', marginTop: '8px', fontSize: '0.9rem' },
    prQuestions: { padding: '15px', background: '#e3f2fd', borderRadius: '6px' },

    quizContainer: { display: 'grid', gap: '15px', marginBottom: '20px' },
    quizItem: { display: 'grid', gridTemplateColumns: '60px 1fr', gap: '10px', background: 'white', padding: '15px', borderRadius: '8px', alignItems: 'center' },
    quizCode: { background: '#1a237e', color: 'white', padding: '10px', borderRadius: '6px', fontWeight: 'bold', textAlign: 'center' },
    quizQuestion: { fontWeight: 'bold' },
    quizInput: { gridColumn: '2', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' },
    quizAnswer: { gridColumn: '2', padding: '10px', background: '#e8f5e9', borderRadius: '6px', color: '#2e7d32' },
    button: { padding: '12px 24px', background: '#1a237e', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },

    // Task tab styles
    scenarioCard: { padding: '25px', background: '#f5f5f5', borderRadius: '12px', marginBottom: '20px' },
    leadershipBox: { padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '15px', borderLeft: '4px solid #ff9800' },
    mockApiBox: { background: 'white', padding: '20px', borderRadius: '12px', border: '1px solid #e0e0e0' },
    apiHeader: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid #eee' },
    methodBadge: { padding: '5px 12px', background: '#4caf50', color: 'white', borderRadius: '4px', fontWeight: 'bold' },
    apiResponse: { background: '#263238', color: '#a5d6a7', padding: '20px', borderRadius: '8px', overflow: 'auto', fontFamily: 'monospace', fontSize: '0.9rem' },
    mockPrBox: { background: 'white', padding: '20px', borderRadius: '12px', border: '1px solid #e0e0e0' },
    prHeaderMock: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' },
    prStatusYellow: { padding: '5px 12px', background: '#ff9800', color: 'white', borderRadius: '20px', fontSize: '0.85rem' },
    prMetaMock: { display: 'flex', gap: '15px', marginBottom: '15px', fontSize: '0.9rem', color: '#666' },
    prDescMock: { padding: '15px', background: '#f5f5f5', borderRadius: '8px' },
    prComments: { marginTop: '15px', padding: '15px', background: '#fff3e0', borderRadius: '8px', borderLeft: '4px solid #ff9800' },
    taskInputGrid: { display: 'grid', gap: '20px' },
    taskInputSection: { background: '#fafafa', padding: '20px', borderRadius: '8px', borderLeft: '4px solid #1a237e' },
    taskLabel: { fontWeight: 'bold', fontSize: '1.1rem', color: '#1a237e', display: 'block', marginBottom: '5px' },
    taskHint: { color: '#666', fontSize: '0.9rem', marginBottom: '10px' },
    taskTextarea: { width: '100%', minHeight: '100px', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem', resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit' },
    modelAnswerSection: { marginTop: '20px', padding: '20px', background: '#fafafa', borderRadius: '8px' },
    answerContent: { padding: '15px', background: 'white', borderRadius: '8px', marginTop: '10px' },
    recommendationBox: { marginTop: '15px', padding: '12px', background: '#e3f2fd', borderRadius: '6px', borderLeft: '4px solid #1a237e' },
    riskGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '15px', marginTop: '10px' },
    riskCard: { padding: '15px', background: '#fff3e0', borderRadius: '8px', borderTop: '4px solid #ff9800' },
    verdictBox: { marginTop: '15px', padding: '15px', background: '#ffebee', borderRadius: '8px', borderLeft: '4px solid #f44336' },
    gradingNote: { padding: '15px', background: '#fff9c4', borderRadius: '8px', marginTop: '20px' }
};

export default ApiGitHubLesson;
