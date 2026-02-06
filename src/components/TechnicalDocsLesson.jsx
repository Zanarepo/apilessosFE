import React, { useState } from 'react';
import PmInsight from './PmInsight';

const TechnicalDocsLesson = () => {
    // Tab State
    const [activeTab, setActiveTab] = useState('learn');

    // PRD Builder State
    const [prdData, setPrdData] = useState({
        happyPath: '',
        unhappyPath: '',
        performance: '',
        observability: ''
    });

    // Edge Case Generator State
    const [userStory, setUserStory] = useState('');
    const [generatedEdgeCases, setGeneratedEdgeCases] = useState([]);

    // Error State Designer State
    const [selectedError, setSelectedError] = useState(0);

    // Task State
    const [taskHappyPath, setTaskHappyPath] = useState('');
    const [taskUnhappyPaths, setTaskUnhappyPaths] = useState('');
    const [taskPerformance, setTaskPerformance] = useState('');
    const [taskObservability, setTaskObservability] = useState('');
    const [taskDataNeeds, setTaskDataNeeds] = useState('');
    const [showTaskAnswer, setShowTaskAnswer] = useState(false);

    const edgeCaseTemplates = {
        login: [
            "User enters incorrect password 3 times",
            "Account is locked due to suspicious activity",
            "Server timeout during authentication",
            "User's email is not verified",
            "Two-factor authentication code expired"
        ],
        payment: [
            "Insufficient funds in account",
            "Card declined by issuing bank",
            "Network timeout during processing",
            "Duplicate transaction detected",
            "Currency conversion fails"
        ],
        default: [
            "Network connection drops mid-action",
            "User navigates away before completion",
            "Session expires during the flow",
            "Invalid data format received",
            "Third-party service unavailable"
        ]
    };

    const errorScenarios = [
        { trigger: "Incorrect password", systemBehavior: "Return auth error, increment attempt counter", userFeedback: "Show 'Invalid credentials' message", logging: "Log failed attempt with timestamp" },
        { trigger: "Account locked", systemBehavior: "Block all login attempts for 30 mins", userFeedback: "Show lockout message with countdown", logging: "Log lockout event, trigger security alert" },
        { trigger: "Server timeout", systemBehavior: "Return 504 after 30 seconds", userFeedback: "Show 'Something went wrong, try again'", logging: "Log timeout, alert on-call if rate exceeds threshold" },
        { trigger: "Email not verified", systemBehavior: "Redirect to verification flow", userFeedback: "Show 'Please verify your email' + resend button", logging: "Log unverified login attempt" }
    ];

    const generateEdgeCases = () => {
        const lowerStory = userStory.toLowerCase();
        let cases = edgeCaseTemplates.default;

        if (lowerStory.includes('login') || lowerStory.includes('sign in') || lowerStory.includes('authenticate')) {
            cases = edgeCaseTemplates.login;
        } else if (lowerStory.includes('pay') || lowerStory.includes('transaction') || lowerStory.includes('transfer')) {
            cases = edgeCaseTemplates.payment;
        }

        setGeneratedEdgeCases(cases);
    };

    // Render the LEARN tab content (detailed theory)
    const renderLearnContent = () => (
        <div style={styles.learnContainer}>
            {/* Section 1: Purpose */}
            <section style={styles.learnSection}>
                <h3>📚 Purpose of This Section</h3>
                <p>This section teaches students how to write product requirements that engineers can actually build from <strong>without constant clarification</strong>. Most PM documents fail not because the main flow is wrong, but because <strong>everything around the main flow is missing</strong>.</p>

                <div style={styles.outcomeBox}>
                    <h4>The focus here is on:</h4>
                    <ul>
                        <li>✅ Thinking beyond the ideal user journey</li>
                        <li>✅ Anticipating failures and edge cases</li>
                        <li>✅ Communicating expectations without dictating implementation</li>
                    </ul>
                </div>
            </section>

            {/* Section 2: Core Learning Outcomes */}
            <section style={styles.learnSection}>
                <h3>🎯 Core Learning Outcomes</h3>
                <p>By the end of this section, you will be able to:</p>
                <ol style={styles.numberedList}>
                    <li>Write requirements that include <strong>failure scenarios</strong></li>
                    <li>Define <strong>performance expectations</strong> clearly</li>
                    <li>Specify <strong>logging and monitoring</strong> needs</li>
                    <li>Describe <strong>data needs</strong> without designing databases</li>
                </ol>
            </section>

            {/* Section 3: Key Concept - Happy Path */}
            <section style={styles.learnSection}>
                <h3>🧠 Key Concept: The Happy Path Is Not the Product</h3>

                <div style={styles.conceptBox}>
                    <h4>What Is the Happy Path?</h4>
                    <p>The happy path is the <strong>ideal scenario</strong>:</p>
                    <ul>
                        <li>The user does everything correctly</li>
                        <li>All systems are available</li>
                        <li>No errors occur</li>
                    </ul>
                    <div style={styles.exampleBox}>
                        <strong>Example:</strong> A user enters correct login credentials and is authenticated successfully.
                    </div>
                </div>

                <div style={styles.warningBox}>
                    <h4>⚠️ Why the Happy Path Is Not Enough</h4>
                    <p>In real systems:</p>
                    <ul>
                        <li>APIs go down</li>
                        <li>Networks are slow</li>
                        <li>Users make mistakes</li>
                        <li>Data is inconsistent</li>
                    </ul>
                    <p><strong>If these scenarios are not documented:</strong></p>
                    <ul>
                        <li>Engineers make assumptions</li>
                        <li>User experience becomes inconsistent</li>
                        <li>Bugs surface late in development or production</li>
                    </ul>
                </div>

                <div style={styles.instructorNote}>
                    <strong>PM responsibility:</strong> Define what should happen when things go wrong.
                </div>
            </section>

            {/* Section 4: Beyond User Stories */}
            <section style={styles.learnSection}>
                <h3>📝 Beyond User Stories</h3>

                <div style={styles.problemCard}>
                    <h4>Why User Stories Alone Are Insufficient</h4>
                    <p>User stories explain <strong>intent</strong> but not <strong>behavior under stress</strong>.</p>

                    <div style={styles.exampleBox}>
                        <strong>Example:</strong> "As a user, I want to log in."
                    </div>

                    <p><strong>What's missing:</strong></p>
                    <ul>
                        <li>What if credentials are wrong?</li>
                        <li>What if the account is locked?</li>
                        <li>What if the server is slow?</li>
                        <li>What does the user see?</li>
                    </ul>
                </div>
            </section>

            {/* Section 5: What Technical PM Docs Should Include */}
            <section style={styles.learnSection}>
                <h3>📋 What a Technical PM Document Should Include</h3>

                <div style={styles.docComponent}>
                    <div style={styles.componentHeader}>
                        <span style={styles.componentBadge}>1</span>
                        <h4>Error States</h4>
                    </div>
                    <p><strong>Define:</strong></p>
                    <ul>
                        <li>How the system behaves on failure</li>
                        <li>What feedback the user receives</li>
                        <li>Whether retries are allowed</li>
                    </ul>
                    <div style={styles.exampleBox}>
                        <strong>Example:</strong> If the API is unavailable:
                        <ul>
                            <li>Show a friendly error message</li>
                            <li>Retry automatically up to 3 times</li>
                            <li>Log the failure for investigation</li>
                        </ul>
                    </div>
                </div>

                <div style={styles.docComponent}>
                    <div style={styles.componentHeader}>
                        <span style={styles.componentBadge}>2</span>
                        <h4>Performance Requirements</h4>
                    </div>
                    <p><strong>Why performance matters:</strong></p>
                    <ul>
                        <li>Speed affects user trust</li>
                        <li>Slow systems feel broken even if they work</li>
                    </ul>
                    <div style={styles.exampleBox}>
                        <strong>Example requirement:</strong> The page must load in under 500 milliseconds for 95 percent of users.
                    </div>
                    <div style={styles.pmFocusBox}>
                        <strong>PM Focus:</strong>
                        <ul>
                            <li>Define thresholds, not solutions</li>
                            <li>Let engineers choose how to meet them</li>
                        </ul>
                    </div>
                </div>

                <div style={styles.docComponent}>
                    <div style={styles.componentHeader}>
                        <span style={styles.componentBadge}>3</span>
                        <h4>Observability</h4>
                    </div>
                    <p>Observability means knowing what's happening inside the system.</p>

                    <div style={styles.instructorNote}>
                        <strong>PM responsibility:</strong> Specify what must be tracked, not how.
                    </div>

                    <p><strong>Examples:</strong></p>
                    <ul>
                        <li>Log failed login attempts</li>
                        <li>Track payment failures by reason</li>
                        <li>Measure response time percentiles</li>
                    </ul>

                    <div style={styles.warningBox}>
                        <strong>Without observability:</strong>
                        <ul>
                            <li>Bugs are hard to diagnose</li>
                            <li>Stakeholders argue based on opinion instead of data</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Section 6: Data Schemas */}
            <section style={styles.learnSection}>
                <h3>🗄️ Data Schemas: What PMs Should and Should Not Do</h3>

                <div style={styles.twoColumnGrid}>
                    <div style={styles.doCard}>
                        <h4>✅ What PMs Should Do</h4>
                        <p>Describe:</p>
                        <ul>
                            <li>What information needs to be stored</li>
                            <li>How items relate to each other</li>
                            <li>Why the data is needed</li>
                        </ul>
                        <div style={styles.exampleBox}>
                            <strong>Example:</strong> We need to store: User ID, Login attempt timestamp, Failure reason
                        </div>
                    </div>

                    <div style={styles.dontCard}>
                        <h4>❌ What PMs Should Not Do</h4>
                        <p>Avoid:</p>
                        <ul>
                            <li>Designing tables</li>
                            <li>Choosing databases</li>
                            <li>Defining indexes</li>
                        </ul>
                        <p><strong>Those decisions belong to engineering.</strong></p>
                    </div>
                </div>
            </section>

            {/* Section 7: Real-World Use Case */}
            <section style={styles.learnSection}>
                <h3>🌍 Real-World Use Case</h3>

                <div style={styles.useCaseBox}>
                    <p><strong>Example:</strong> A PM ships a login feature with only the happy path documented.</p>

                    <h4>What happens:</h4>
                    <ul>
                        <li>Users see generic error messages</li>
                        <li>Support tickets increase</li>
                        <li>Engineers scramble to add logic post-release</li>
                    </ul>

                    <div style={styles.lessonBox}>
                        <strong>Lesson:</strong> Writing edge cases early is cheaper than fixing them later.
                    </div>
                </div>
            </section>

            {/* Section 8: Advanced Q&A */}
            <section style={styles.learnSection}>
                <h3>💡 Advanced Q&A: Database Schemas</h3>

                <div style={styles.qnaBox}>
                    <p><strong>Q:</strong> Should I write the database schema for engineers?</p>
                    <p><strong>A:</strong> No. PMs should describe the items to store and their relationships, not the structure. Engineers decide whether to use SQL, NoSQL, or other technologies based on scale, access patterns, and constraints.</p>
                </div>

                <div style={styles.instructorNote}>
                    <strong>Follow-up teaching point:</strong> Over-specifying technical solutions reduces flexibility and can lead to poor architectural decisions.
                </div>
            </section>

            {/* Section 9: Key Takeaways */}
            <section style={styles.learnSection}>
                <h3>🎓 Key Takeaways</h3>
                <div style={styles.takeawayGrid}>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>🛤️</span>
                        <p>The happy path is only a <strong>small part</strong> of the system</p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>⚠️</span>
                        <p>Good requirements describe <strong>failures and expectations</strong></p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>🎯</span>
                        <p>PMs define <strong>outcomes</strong>, engineers define <strong>implementation</strong></p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>📊</span>
                        <p>Observability is as important as <strong>functionality</strong></p>
                    </div>
                </div>
            </section>

            {/* Discussion Questions */}
            <section style={styles.learnSection}>
                <h3>🤔 Discussion Questions</h3>
                <ol style={styles.numberedList}>
                    <li>What's an edge case you've experienced as a user?</li>
                    <li>Where have vague requirements caused delays?</li>
                    <li>How much detail is "too much" in a PRD?</li>
                </ol>
            </section>

            <div style={styles.proceedBox}>
                <p>Ready to practice? Switch to the <strong>Practice</strong> tab to build your own PRD with edge cases! 🚀</p>
                <button onClick={() => setActiveTab('practice')} style={styles.proceedBtn}>
                    Go to Practice →
                </button>
            </div>
        </div>
    );

    // Render the PRACTICE tab content (simulations)
    const renderPracticeContent = () => (
        <div>
            {/* Section 1: Mini PRD Builder */}
            <div style={styles.section}>
                <h3>📋 Mini PRD Builder</h3>
                <p>Build a complete requirement by thinking beyond the happy path.</p>

                <div style={styles.prdGrid}>
                    <div style={styles.prdSection}>
                        <div style={styles.prdHeader}>
                            <span style={styles.prdBadge}>😊</span>
                            Happy Path
                        </div>
                        <textarea
                            style={styles.textarea}
                            placeholder="User clicks 'Submit', form validates, server saves, user sees confirmation..."
                            value={prdData.happyPath}
                            onChange={(e) => setPrdData({ ...prdData, happyPath: e.target.value })}
                        />
                    </div>

                    <div style={styles.prdSection}>
                        <div style={styles.prdHeader}>
                            <span style={styles.prdBadge}>😰</span>
                            Unhappy Paths
                        </div>
                        <textarea
                            style={styles.textarea}
                            placeholder="What if validation fails? What if server is down? What if user navigates away?"
                            value={prdData.unhappyPath}
                            onChange={(e) => setPrdData({ ...prdData, unhappyPath: e.target.value })}
                        />
                    </div>

                    <div style={styles.prdSection}>
                        <div style={styles.prdHeader}>
                            <span style={styles.prdBadge}>⚡</span>
                            Performance
                        </div>
                        <textarea
                            style={styles.textarea}
                            placeholder="Response time < 300ms for 95% of requests. Total page load < 2s."
                            value={prdData.performance}
                            onChange={(e) => setPrdData({ ...prdData, performance: e.target.value })}
                        />
                    </div>

                    <div style={styles.prdSection}>
                        <div style={styles.prdHeader}>
                            <span style={styles.prdBadge}>📊</span>
                            Observability
                        </div>
                        <textarea
                            style={styles.textarea}
                            placeholder="Log every submission with user_id, timestamp, status. Track error rates by type."
                            value={prdData.observability}
                            onChange={(e) => setPrdData({ ...prdData, observability: e.target.value })}
                        />
                    </div>
                </div>
            </div>

            {/* Section 2: Edge Case Generator */}
            <div style={styles.section}>
                <h3>🔍 The Un-Happy Path Workshop</h3>
                <p>Enter a user story and generate common edge cases that need documentation.</p>

                <div style={styles.generatorBox}>
                    <input
                        type="text"
                        style={styles.input}
                        placeholder="e.g., As a user, I want to log in"
                        value={userStory}
                        onChange={(e) => setUserStory(e.target.value)}
                    />
                    <button onClick={generateEdgeCases} style={styles.button}>
                        🔄 Generate Edge Cases
                    </button>
                </div>

                {generatedEdgeCases.length > 0 && (
                    <div style={styles.edgeCaseList}>
                        <h4>Edge Cases to Document:</h4>
                        {generatedEdgeCases.map((caseItem, index) => (
                            <div key={index} style={styles.edgeCaseItem}>
                                <span style={styles.edgeCaseNumber}>{index + 1}</span>
                                {caseItem}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Section 3: Error State Designer */}
            <div style={styles.section}>
                <h3>⚠️ Error State Designer</h3>
                <p>Define what happens for each error scenario.</p>

                <div style={styles.errorNav}>
                    {errorScenarios.map((scenario, index) => (
                        <button
                            key={index}
                            style={selectedError === index ? styles.errorNavActive : styles.errorNavBtn}
                            onClick={() => setSelectedError(index)}
                        >
                            {scenario.trigger}
                        </button>
                    ))}
                </div>

                <div style={styles.errorCard}>
                    <div style={styles.errorRow}>
                        <div style={styles.errorLabel}>🎯 Trigger</div>
                        <div style={styles.errorValue}>{errorScenarios[selectedError].trigger}</div>
                    </div>
                    <div style={styles.errorRow}>
                        <div style={styles.errorLabel}>⚙️ System Behavior</div>
                        <div style={styles.errorValue}>{errorScenarios[selectedError].systemBehavior}</div>
                    </div>
                    <div style={styles.errorRow}>
                        <div style={styles.errorLabel}>👤 User Feedback</div>
                        <div style={styles.errorValue}>{errorScenarios[selectedError].userFeedback}</div>
                    </div>
                    <div style={styles.errorRow}>
                        <div style={styles.errorLabel}>📊 Logging</div>
                        <div style={styles.errorValue}>{errorScenarios[selectedError].logging}</div>
                    </div>
                </div>
            </div>

            <PmInsight
                title="Engineers Love Clear Failure Documentation"
                description="When you define error states upfront, engineers don't have to guess. This reduces back-and-forth and speeds up development."
                tradeOffs={[
                    "Happy path alone is insufficient - real systems fail",
                    "Define thresholds (e.g., 95% < 300ms), not solutions",
                    "Observability requirements prevent 'it works for me' debates"
                ]}
            />
        </div>
    );

    // Render the TASK tab content (capstone exercise)
    const renderTaskContent = () => (
        <div style={styles.learnContainer}>
            {/* Capstone Scenario */}
            <section style={styles.learnSection}>
                <h3>📋 Capstone: Write a Mini PRD</h3>

                <div style={styles.scenarioCard}>
                    <h4>🏦 Continuing the PayFlow Scenario</h4>
                    <p>You've analyzed the request lifecycle and identified failure points. Now, product leadership wants you to write a <strong>mini PRD</strong> for the Transaction Status Visibility feature.</p>

                    <div style={styles.leadershipBox}>
                        <strong>🎯 Your Task:</strong>
                        <p>Write a mini PRD that covers the happy path, unhappy paths, performance, observability, and data needs.</p>
                    </div>
                </div>
            </section>

            {/* Student Task */}
            <section style={styles.learnSection}>
                <h3>✍️ Required Deliverables</h3>

                <div style={styles.taskInputGrid}>
                    <div style={styles.taskInputSection}>
                        <label style={styles.taskLabel}>1️⃣ Happy Path</label>
                        <p style={styles.taskHint}>Describe what happens when the transaction status update works perfectly.</p>
                        <textarea
                            style={styles.taskTextarea}
                            placeholder="User opens history, sees pending transaction, status updates to completed, timestamp and amount visible..."
                            value={taskHappyPath}
                            onChange={(e) => setTaskHappyPath(e.target.value)}
                        />
                    </div>

                    <div style={styles.taskInputSection}>
                        <label style={styles.taskLabel}>2️⃣ Unhappy Paths (At least 3)</label>
                        <p style={styles.taskHint}>What happens when things go wrong? Cover API unavailability, timeout, and data inconsistency.</p>
                        <textarea
                            style={styles.taskTextarea}
                            placeholder="If API is unavailable: Show cached data with timestamp warning...\nIf timeout: Show spinner for 5s, then 'Refresh' button..."
                            value={taskUnhappyPaths}
                            onChange={(e) => setTaskUnhappyPaths(e.target.value)}
                        />
                    </div>

                    <div style={styles.taskInputSection}>
                        <label style={styles.taskLabel}>3️⃣ Performance Requirements</label>
                        <p style={styles.taskHint}>What load and latency should the feature handle?</p>
                        <textarea
                            style={styles.taskTextarea}
                            placeholder="95% of requests complete in < 500ms. Handle 5,000 concurrent users during peak..."
                            value={taskPerformance}
                            onChange={(e) => setTaskPerformance(e.target.value)}
                        />
                    </div>

                    <div style={styles.taskInputSection}>
                        <label style={styles.taskLabel}>4️⃣ Observability</label>
                        <p style={styles.taskHint}>What should be logged and tracked?</p>
                        <textarea
                            style={styles.taskTextarea}
                            placeholder="Log status transitions with timestamps. Track refresh actions. Alert if error rate exceeds 5%..."
                            value={taskObservability}
                            onChange={(e) => setTaskObservability(e.target.value)}
                        />
                    </div>

                    <div style={styles.taskInputSection}>
                        <label style={styles.taskLabel}>5️⃣ Data Needs</label>
                        <p style={styles.taskHint}>What data is required (without specifying database design)?</p>
                        <textarea
                            style={styles.taskTextarea}
                            placeholder="Need: Transaction ID, user ID, amount, currency, status, timestamps for each status change..."
                            value={taskDataNeeds}
                            onChange={(e) => setTaskDataNeeds(e.target.value)}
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
                    <h3>✅ Model Answer: Excellent Mini PRD</h3>

                    <div style={styles.modelAnswerSection}>
                        <h4>😊 Happy Path</h4>
                        <div style={styles.answerContent}>
                            <ol>
                                <li>User opens the Transaction History screen</li>
                                <li>A list of transactions appears, sorted by most recent</li>
                                <li>Each transaction displays: amount, recipient, status, and last update timestamp</li>
                                <li>Pending transactions show estimated completion time</li>
                                <li>When a transaction status updates (e.g., from "pending" to "completed"), the row updates in real time</li>
                            </ol>
                        </div>
                    </div>

                    <div style={styles.modelAnswerSection}>
                        <h4>😟 Unhappy Paths</h4>
                        <div style={styles.unhappyGrid}>
                            <div style={styles.unhappyCard}>
                                <strong>⚠️ API Unavailable</strong>
                                <p>Display cached transaction list with warning: "Last updated 2 minutes ago"</p>
                                <p>Retry automatically every 30s, show "Refresh" button</p>
                            </div>
                            <div style={styles.unhappyCard}>
                                <strong>⏱️ Timeout (&gt;5s)</strong>
                                <p>Show spinner for up to 5s, then fallback to cached view</p>
                                <p>Log timeout; alert if occurrences exceed threshold</p>
                            </div>
                            <div style={styles.unhappyCard}>
                                <strong>🔄 Data Inconsistency</strong>
                                <p>If frontend and backend status differ by &gt;5s, force-refresh</p>
                                <p>Never show "completed" status without amount and timestamp</p>
                            </div>
                        </div>
                    </div>

                    <div style={styles.modelAnswerSection}>
                        <h4>⚡ Performance</h4>
                        <div style={styles.performanceGrid}>
                            <div style={styles.metricCard}>
                                <span style={styles.metricValue}>&lt;500ms</span>
                                <span style={styles.metricLabel}>95th percentile latency</span>
                            </div>
                            <div style={styles.metricCard}>
                                <span style={styles.metricValue}>5,000</span>
                                <span style={styles.metricLabel}>Concurrent users at peak</span>
                            </div>
                            <div style={styles.metricCard}>
                                <span style={styles.metricValue}>&lt;1s</span>
                                <span style={styles.metricLabel}>Real-time update delay</span>
                            </div>
                        </div>
                    </div>

                    <div style={styles.modelAnswerSection}>
                        <h4>📊 Observability</h4>
                        <ul>
                            <li>Log each status transition with: transaction ID, old status, new status, timestamp</li>
                            <li>Track user refresh actions (manual poll vs. auto-poll)</li>
                            <li>Measure latency per status call</li>
                            <li>Alert if error rate exceeds 5% over 10 minutes</li>
                        </ul>
                    </div>

                    <div style={styles.modelAnswerSection}>
                        <h4>🗄️ Data Needs</h4>
                        <ul>
                            <li>Transaction ID, User ID, Recipient ID</li>
                            <li>Amount, Currency</li>
                            <li>Status (enum: pending, processing, completed, failed)</li>
                            <li>Created timestamp, Last updated timestamp</li>
                            <li>Status history (all previous states + timestamps)</li>
                        </ul>
                    </div>

                    <div style={styles.gradingNote}>
                        <h5>📝 Grading Criteria</h5>
                        <ul>
                            <li><strong>Full marks:</strong> All 5 components covered with specifics</li>
                            <li><strong>Partial credit:</strong> Missing performance or observability</li>
                            <li><strong>Weak:</strong> Only happy path described</li>
                        </ul>
                    </div>
                </section>
            )}
        </div>
    );

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2>📝 Module 28: Writing Technical Documents</h2>
                <p>Beyond the Happy Path</p>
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
    problemCard: { padding: '20px', background: '#fafafa', borderRadius: '8px' },

    docComponent: { padding: '20px', background: '#fafafa', borderRadius: '8px', marginBottom: '15px', borderLeft: '4px solid #1a237e' },
    componentHeader: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' },
    componentBadge: { background: '#1a237e', color: 'white', padding: '5px 12px', borderRadius: '50%', fontWeight: 'bold' },

    twoColumnGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' },
    doCard: { padding: '20px', background: '#e8f5e9', borderRadius: '8px', borderLeft: '4px solid #4caf50' },
    dontCard: { padding: '20px', background: '#ffebee', borderRadius: '8px', borderLeft: '4px solid #f44336' },

    useCaseBox: { padding: '20px', background: '#fafafa', borderRadius: '8px' },
    lessonBox: { padding: '15px', background: '#e3f2fd', borderRadius: '6px', marginTop: '15px' },
    qnaBox: { padding: '20px', background: '#f5f5f5', borderRadius: '8px', marginBottom: '15px' },

    takeawayGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' },
    takeawayCard: { padding: '20px', background: '#f5f5f5', borderRadius: '8px', textAlign: 'center' },
    takeawayIcon: { fontSize: '2rem', display: 'block', marginBottom: '10px' },

    proceedBox: { padding: '25px', background: '#e8f5e9', borderRadius: '12px', textAlign: 'center', marginTop: '30px' },
    proceedBtn: { padding: '15px 30px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem', marginTop: '15px' },

    // Practice tab styles
    section: { marginBottom: '50px', padding: '25px', border: '1px solid #e0e0e0', borderRadius: '12px', background: '#fafafa' },

    prdGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' },
    prdSection: { background: 'white', padding: '15px', borderRadius: '10px', border: '1px solid #ddd' },
    prdHeader: { fontWeight: 'bold', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' },
    prdBadge: { fontSize: '1.2rem' },
    textarea: { width: '100%', minHeight: '100px', padding: '10px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '0.9rem', resize: 'vertical', boxSizing: 'border-box' },

    generatorBox: { display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' },
    input: { flex: 1, minWidth: '200px', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem' },
    button: { padding: '12px 24px', background: '#1a237e', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },

    edgeCaseList: { background: 'white', padding: '20px', borderRadius: '10px', border: '1px solid #ddd' },
    edgeCaseItem: { display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', background: '#fff3e0', borderRadius: '6px', marginTop: '10px' },
    edgeCaseNumber: { width: '25px', height: '25px', background: '#ff9800', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.85rem' },

    errorNav: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' },
    errorNavBtn: { padding: '8px 16px', background: 'white', border: '1px solid #ddd', borderRadius: '20px', cursor: 'pointer', fontSize: '0.85rem' },
    errorNavActive: { padding: '8px 16px', background: '#f44336', color: 'white', border: '1px solid #f44336', borderRadius: '20px', cursor: 'pointer', fontSize: '0.85rem' },
    errorCard: { background: 'white', padding: '20px', borderRadius: '10px', border: '1px solid #ddd' },
    errorRow: { display: 'grid', gridTemplateColumns: '150px 1fr', gap: '10px', padding: '12px', borderBottom: '1px solid #eee' },
    errorLabel: { fontWeight: 'bold', color: '#666' },
    errorValue: { color: '#333' },

    // Task tab styles
    scenarioCard: { padding: '25px', background: '#f5f5f5', borderRadius: '12px', marginBottom: '20px' },
    leadershipBox: { padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '15px', borderLeft: '4px solid #ff9800' },
    taskInputGrid: { display: 'grid', gap: '20px' },
    taskInputSection: { background: '#fafafa', padding: '20px', borderRadius: '8px', borderLeft: '4px solid #1a237e' },
    taskLabel: { fontWeight: 'bold', fontSize: '1.1rem', color: '#1a237e', display: 'block', marginBottom: '5px' },
    taskHint: { color: '#666', fontSize: '0.9rem', marginBottom: '10px' },
    taskTextarea: { width: '100%', minHeight: '100px', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem', resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit' },
    button: { padding: '12px 24px', background: '#1a237e', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginTop: '20px' },
    modelAnswerSection: { marginTop: '20px', padding: '20px', background: '#fafafa', borderRadius: '8px' },
    answerContent: { padding: '15px', background: 'white', borderRadius: '8px', marginTop: '10px' },
    unhappyGrid: { display: 'grid', gap: '15px', marginTop: '10px' },
    unhappyCard: { padding: '15px', background: '#fff3e0', borderRadius: '8px', borderTop: '4px solid #ff9800' },
    performanceGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginTop: '10px' },
    metricCard: { padding: '20px', background: '#e3f2fd', borderRadius: '8px', textAlign: 'center' },
    metricValue: { display: 'block', fontSize: '1.5rem', fontWeight: 'bold', color: '#1a237e' },
    metricLabel: { fontSize: '0.85rem', color: '#666' },
    gradingNote: { padding: '15px', background: '#fff9c4', borderRadius: '8px', marginTop: '20px' }
};

export default TechnicalDocsLesson;
