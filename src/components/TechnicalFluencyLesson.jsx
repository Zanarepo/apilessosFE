import React, { useState } from 'react';
import PmInsight from './PmInsight';

const TechnicalFluencyLesson = () => {
    // Tab State
    const [activeTab, setActiveTab] = useState('learn');

    // Translation Framework State
    const [businessGoal, setBusinessGoal] = useState('');
    const [productFeature, setProductFeature] = useState('');
    const [technicalConstraint, setTechnicalConstraint] = useState('');
    const [showTranslation, setShowTranslation] = useState(false);

    // Quiz State
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [quizSubmitted, setQuizSubmitted] = useState(false);

    // Case Study State
    const [activeCase, setActiveCase] = useState(0);

    // Task State
    const [taskBusinessGoal, setTaskBusinessGoal] = useState('');
    const [taskFeature, setTaskFeature] = useState('');
    const [taskConstraints, setTaskConstraints] = useState('');
    const [showTaskAnswer, setShowTaskAnswer] = useState(false);

    const translationExamples = {
        'increase user retention': {
            feature: "Implement a 'Recommended for You' section on the homepage",
            constraint: "Low-latency recommendation engine (~100ms), new API endpoint for user metadata, ML model for content ranking"
        },
        'reduce cart abandonment': {
            feature: "Add 'One-Click Buy' button with saved payment methods",
            constraint: "Secure vaulted payment tokens (PCI compliance), checkout API integration, session persistence"
        },
        'improve customer support': {
            feature: "Add AI-powered chatbot for common questions",
            constraint: "NLP model hosting, conversation state management, fallback to human agents, latency under 2 seconds"
        }
    };

    const handleTranslate = () => {
        const lowerGoal = businessGoal.toLowerCase();
        let matched = null;

        Object.keys(translationExamples).forEach(key => {
            if (lowerGoal.includes(key.split(' ')[0]) || lowerGoal.includes(key.split(' ')[1])) {
                matched = translationExamples[key];
            }
        });

        if (matched) {
            setProductFeature(matched.feature);
            setTechnicalConstraint(matched.constraint);
        } else {
            setProductFeature("Define user-facing solution based on the business goal");
            setTechnicalConstraint("Identify performance expectations, system implications, and data requirements");
        }
        setShowTranslation(true);
    };

    const caseStudies = [
        {
            title: "Real-Time Notifications",
            request: "We need real-time notifications for every transaction.",
            tradeOffs: [
                { label: "Delivery Mechanism", options: "WebSockets vs. Polling vs. Push Notifications" },
                { label: "System Load", options: "Peak traffic handling, message queue capacity" },
                { label: "User Experience", options: "Battery usage on mobile, notification fatigue" }
            ],
            pmQuestion: "What does 'real-time' actually mean for this use case?"
        },
        {
            title: "Instant AI Summaries",
            request: "Make our AI feature feel instant.",
            tradeOffs: [
                { label: "Latency", options: "Streaming responses vs. waiting for full output" },
                { label: "Cost", options: "Larger models are slower but more accurate" },
                { label: "Fallback", options: "What if the AI service is down?" }
            ],
            pmQuestion: "Can we stream partial results while generating?"
        },
        {
            title: "Uber ETA Display",
            request: "Show the user exactly when the car will arrive.",
            tradeOffs: [
                { label: "Data Flow", options: "GPS updates every 3s via WebSocket" },
                { label: "Routing Engine", options: "Real-time traffic calculation" },
                { label: "Scale", options: "1M users checking ETA simultaneously" }
            ],
            pmQuestion: "Can we update every 30 seconds instead of real-time?"
        }
    ];

    const quizQuestion = {
        scenario: "An engineer says: 'This is impossible.'",
        question: "What should a PM do?",
        options: [
            { id: 'a', text: "Accept it and find an alternative feature", correct: false },
            { id: 'b', text: "Push back and insist it must be done", correct: false },
            { id: 'c', text: "Ask: 'What specific constraints make this difficult?'", correct: true },
            { id: 'd', text: "Escalate to leadership immediately", correct: false }
        ],
        explanation: "'Impossible' usually means 'too expensive' or 'conflicts with current architecture'. Asking clarifying questions reveals the real blockers."
    };

    // Render the LEARN tab content (detailed theory)
    const renderLearnContent = () => (
        <div style={styles.learnContainer}>
            {/* Section 1: Purpose */}
            <section style={styles.learnSection}>
                <h3>📚 Purpose of This Section</h3>
                <p>This section teaches students why <strong>technical fluency</strong> matters for Product Managers and how to practice it daily. The goal is not to turn PMs into engineers, but to make them effective <strong>translators</strong> between business intent and engineering reality.</p>

                <div style={styles.outcomeBox}>
                    <h4>A technically fluent PM:</h4>
                    <ul>
                        <li>✅ Reduces misunderstandings between stakeholders and engineers</li>
                        <li>✅ Prevents over- or under-engineering</li>
                        <li>✅ Helps teams estimate work more accurately</li>
                        <li>✅ Earns trust from technical teams</li>
                    </ul>
                </div>
            </section>

            {/* Section 2: Core Learning Outcome */}
            <section style={styles.learnSection}>
                <h3>🎯 Core Learning Outcomes</h3>
                <p>By the end of this section, students will be able to:</p>
                <ol style={styles.numberedList}>
                    <li>Translate a <strong>business goal</strong> into a <strong>product feature</strong></li>
                    <li>Translate a <strong>product feature</strong> into <strong>technical constraints</strong></li>
                    <li>Ask clarifying technical questions <strong>without prescribing solutions</strong></li>
                    <li>Identify trade-offs early <strong>before engineering work begins</strong></li>
                </ol>
            </section>

            {/* Section 3: Key Concept */}
            <section style={styles.learnSection}>
                <h3>🧠 Key Concept: The PM as a Technical Translator</h3>
                <p>A PM sits between two worlds:</p>

                <div style={styles.twoColumnGrid}>
                    <div style={styles.conceptCard}>
                        <h4>💼 Business Language</h4>
                        <p>Revenue, growth, engagement, retention, speed</p>
                    </div>
                    <div style={styles.conceptCard}>
                        <h4>⚙️ Engineering Language</h4>
                        <p>Latency, throughput, APIs, databases, scalability, constraints</p>
                    </div>
                </div>

                <div style={styles.warningBox}>
                    <strong>⚠️ If translation fails:</strong>
                    <ul>
                        <li>Teams build the <strong>wrong thing</strong>, or</li>
                        <li>Teams build the right thing in the <strong>wrong way</strong></li>
                    </ul>
                </div>
            </section>

            {/* Section 4: The Translation Framework */}
            <section style={styles.learnSection}>
                <h3>📋 The Translation Framework (Step-by-Step)</h3>

                <div style={styles.frameworkStep}>
                    <div style={styles.stepHeader}>
                        <span style={styles.stepBadge}>Step 1</span>
                        <h4>Business Goal</h4>
                    </div>
                    <div style={styles.exampleBox}>
                        <strong>Example:</strong> "We need to increase user retention."
                    </div>
                    <p><strong>What this means:</strong></p>
                    <ul>
                        <li>This is a <em>why</em>, not a <em>what</em></li>
                        <li>It gives direction but no execution detail</li>
                        <li>On its own, it's not buildable</li>
                    </ul>
                    <p><strong>PM responsibility:</strong> Ask clarifying questions:</p>
                    <ul>
                        <li>Which users?</li>
                        <li>Over what time period?</li>
                        <li>What behavior signals retention?</li>
                    </ul>
                </div>

                <div style={styles.frameworkStep}>
                    <div style={styles.stepHeader}>
                        <span style={styles.stepBadge}>Step 2</span>
                        <h4>Product Feature</h4>
                    </div>
                    <div style={styles.exampleBox}>
                        <strong>Example:</strong> "Implement a 'Recommended for You' section."
                    </div>
                    <p><strong>What this does:</strong></p>
                    <ul>
                        <li>Turns strategy into a tangible experience</li>
                        <li>Answers: "What will the user see or do?"</li>
                    </ul>
                    <p><strong>PM responsibility:</strong> Define scope at a high level:</p>
                    <ul>
                        <li>Where does this appear?</li>
                        <li>Is it personalized or generic?</li>
                        <li>How often does it update?</li>
                    </ul>
                </div>

                <div style={styles.frameworkStep}>
                    <div style={styles.stepHeader}>
                        <span style={styles.stepBadge}>Step 3</span>
                        <h4>Technical Constraints</h4>
                    </div>
                    <div style={styles.exampleBox}>
                        <strong>Example:</strong> "We need a low-latency recommendation engine and a new endpoint for fetching user-specific metadata."
                    </div>
                    <p><strong>What this introduces:</strong></p>
                    <ul>
                        <li>Performance expectations (low latency)</li>
                        <li>System implications (new services, APIs, data storage)</li>
                    </ul>
                    <p><strong>PM responsibility:</strong> Understand the impact, not design the solution. Be able to discuss:</p>
                    <ul>
                        <li>Why low latency matters</li>
                        <li>What happens if latency is high</li>
                        <li>What trade-offs exist</li>
                    </ul>
                </div>

                <div style={styles.instructorNote}>
                    <strong>📌 Instructor Note:</strong> PMs should surface constraints, not dictate architecture.
                </div>
            </section>

            {/* Section 5: Why Technical Fluency Matters */}
            <section style={styles.learnSection}>
                <h3>❓ Why Technical Fluency Matters</h3>

                <div style={styles.problemCard}>
                    <h4>🔢 Problem 1: Estimation Inflation</h4>
                    <p><strong>Definition:</strong> When vague requirements cause engineers to pad estimates because risks are unclear.</p>
                    <div style={styles.exampleBox}>
                        <strong>Example:</strong>
                        <ul>
                            <li>PM says: "Add recommendations"</li>
                            <li>Engineers don't know: Personalization depth, performance expectations, data sources</li>
                            <li><strong>Result:</strong> 2-week task becomes a 2-month estimate</li>
                        </ul>
                    </div>
                </div>

                <div style={styles.problemCard}>
                    <h4>🏢 Problem 2: Technical Siloing</h4>
                    <p><strong>Definition:</strong> When engineers make decisions in isolation that don't align with business needs.</p>
                    <div style={styles.exampleBox}>
                        <strong>Example:</strong>
                        <ul>
                            <li>Engineers build a highly scalable system</li>
                            <li>Product only needed a temporary experiment</li>
                            <li><strong>Result:</strong> Wasted time and unnecessary complexity</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Section 6: Handling "This Is Impossible" */}
            <section style={styles.learnSection}>
                <h3>🛑 Advanced: Handling "This Is Impossible"</h3>

                <div style={styles.scenarioBox}>
                    <strong>The Statement:</strong> Engineer says: "This is impossible."
                </div>

                <p><strong>What this usually means:</strong></p>
                <ul>
                    <li>Too expensive</li>
                    <li>Too risky</li>
                    <li>Too slow with current systems</li>
                    <li>Conflicts with existing architecture</li>
                </ul>
                <p><em>Rarely does it mean "violates the laws of physics."</em></p>

                <div style={styles.responseFramework}>
                    <h4>Product-Minded Response Framework</h4>
                    <p>Instead of pushing back emotionally, reframe:</p>
                    <div style={styles.quoteBox}>
                        "What are the specific technical constraints making this difficult right now?"
                    </div>

                    <p><strong>Follow-up prompts PMs can use:</strong></p>
                    <ul>
                        <li>Is this a limitation of our current database?</li>
                        <li>Is this blocked by legacy code?</li>
                        <li>Would this be possible with reduced scope?</li>
                        <li>What would need to change to make this feasible?</li>
                    </ul>
                </div>

                <div style={styles.useCaseBox}>
                    <h4>📖 Use Case Example</h4>
                    <p><strong>Original request:</strong> "Show live balance updates after every transaction."</p>
                    <p><strong>Engineer response:</strong> "Impossible."</p>
                    <p><strong>PM reframes:</strong></p>
                    <ul>
                        <li>"Is the issue latency, data consistency, or system load?"</li>
                        <li>"Could we do near-real-time instead of real-time?"</li>
                        <li>"What's the fastest safe update we can support today?"</li>
                    </ul>
                    <p><strong>Outcome:</strong></p>
                    <ul>
                        <li>Solution shifts from real-time to 5-second updates</li>
                        <li>Business goal still achieved</li>
                        <li>Engineering risk reduced</li>
                    </ul>
                </div>
            </section>

            {/* Section 7: Key Takeaways */}
            <section style={styles.learnSection}>
                <h3>🎓 Key Takeaways</h3>
                <div style={styles.takeawayGrid}>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>💡</span>
                        <p>Technical fluency is about <strong>asking better questions</strong>, not writing code</p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>⏱️</span>
                        <p>Clear translation <strong>reduces delays, cost, and frustration</strong></p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>💬</span>
                        <p>"Impossible" is usually a <strong>starting point for discussion</strong>, not the end</p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>⚖️</span>
                        <p>Great PMs make <strong>trade-offs visible</strong> before development starts</p>
                    </div>
                </div>
            </section>

            {/* Reflection Questions */}
            <section style={styles.learnSection}>
                <h3>🤔 Student Reflection Questions</h3>
                <ol style={styles.numberedList}>
                    <li>What's a recent feature where translation broke down?</li>
                    <li>What technical questions could you have asked earlier?</li>
                    <li>How would you reframe a vague business request today?</li>
                </ol>
            </section>

            <div style={styles.proceedBox}>
                <p>Ready to practice? Switch to the <strong>Practice</strong> tab to try the interactive Translation Framework simulator! 🚀</p>
                <button onClick={() => setActiveTab('practice')} style={styles.proceedBtn}>
                    Go to Practice →
                </button>
            </div>
        </div>
    );

    // Render the PRACTICE tab content (simulations)
    const renderPracticeContent = () => (
        <div>
            {/* Section 1: Translation Framework Simulator */}
            <div style={styles.section}>
                <h3>🔄 The Translation Framework Simulator</h3>
                <p>Transform business goals into actionable technical requirements.</p>

                <div style={styles.frameworkGrid}>
                    <div style={styles.stepCard}>
                        <div style={styles.stepNumber}>1</div>
                        <div style={styles.stepLabel}>Business Goal</div>
                        <input
                            type="text"
                            placeholder="e.g., Increase user retention"
                            value={businessGoal}
                            onChange={(e) => setBusinessGoal(e.target.value)}
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.arrow}>→</div>

                    <div style={styles.stepCard}>
                        <div style={styles.stepNumber}>2</div>
                        <div style={styles.stepLabel}>Product Feature</div>
                        <div style={styles.outputBox}>
                            {showTranslation ? productFeature : 'Click "Translate" to generate'}
                        </div>
                    </div>

                    <div style={styles.arrow}>→</div>

                    <div style={styles.stepCard}>
                        <div style={styles.stepNumber}>3</div>
                        <div style={styles.stepLabel}>Technical Constraints</div>
                        <div style={styles.outputBox}>
                            {showTranslation ? technicalConstraint : 'Click "Translate" to generate'}
                        </div>
                    </div>
                </div>

                <button onClick={handleTranslate} style={styles.button}>
                    🔄 Translate
                </button>

                <div style={styles.tipBox}>
                    <strong>💡 Try these:</strong> "Increase user retention", "Reduce cart abandonment", "Improve customer support"
                </div>
            </div>

            {/* Section 2: Case Study Cards */}
            <div style={styles.section}>
                <h3>📋 Case Studies: Identifying Trade-Offs</h3>
                <p>Stakeholder requests that require technical fluency to handle.</p>

                <div style={styles.caseNav}>
                    {caseStudies.map((c, i) => (
                        <button
                            key={i}
                            style={activeCase === i ? styles.caseNavActive : styles.caseNavBtn}
                            onClick={() => setActiveCase(i)}
                        >
                            {c.title}
                        </button>
                    ))}
                </div>

                <div style={styles.caseCard}>
                    <div style={styles.caseRequest}>
                        <strong>📢 Stakeholder Request:</strong>
                        <p>"{caseStudies[activeCase].request}"</p>
                    </div>

                    <div style={styles.tradeOffGrid}>
                        {caseStudies[activeCase].tradeOffs.map((t, i) => (
                            <div key={i} style={styles.tradeOffCard}>
                                <div style={styles.tradeOffLabel}>{t.label}</div>
                                <div style={styles.tradeOffOptions}>{t.options}</div>
                            </div>
                        ))}
                    </div>

                    <div style={styles.pmQuestionBox}>
                        <strong>🎯 PM's Key Question:</strong>
                        <p>{caseStudies[activeCase].pmQuestion}</p>
                    </div>
                </div>
            </div>

            {/* Section 3: Quiz */}
            <div style={styles.section}>
                <h3>🧪 Quick Quiz: Handling "This is Impossible"</h3>

                <div style={styles.quizCard}>
                    <div style={styles.quizScenario}>
                        <strong>Scenario:</strong> {quizQuestion.scenario}
                    </div>
                    <div style={styles.quizQuestion}>
                        <strong>Question:</strong> {quizQuestion.question}
                    </div>

                    <div style={styles.optionsGrid}>
                        {quizQuestion.options.map(opt => (
                            <button
                                key={opt.id}
                                style={{
                                    ...styles.optionBtn,
                                    ...(selectedAnswer === opt.id ? styles.optionSelected : {}),
                                    ...(quizSubmitted && opt.correct ? styles.optionCorrect : {}),
                                    ...(quizSubmitted && selectedAnswer === opt.id && !opt.correct ? styles.optionWrong : {})
                                }}
                                onClick={() => !quizSubmitted && setSelectedAnswer(opt.id)}
                                disabled={quizSubmitted}
                            >
                                <strong>{opt.id.toUpperCase()}.</strong> {opt.text}
                            </button>
                        ))}
                    </div>

                    {!quizSubmitted ? (
                        <button
                            onClick={() => setQuizSubmitted(true)}
                            style={styles.button}
                            disabled={!selectedAnswer}
                        >
                            Submit Answer
                        </button>
                    ) : (
                        <div style={styles.explanationBox}>
                            <strong>✅ Explanation:</strong>
                            <p>{quizQuestion.explanation}</p>
                        </div>
                    )}
                </div>
            </div>

            <PmInsight
                title="Technical Fluency is a Superpower"
                description="You don't need to write code. You need to ask the right questions and surface trade-offs before engineering begins."
                tradeOffs={[
                    "Reduces estimation inflation (vague reqs → padded estimates)",
                    "Prevents technical siloing (engineers building for scale when you need an MVP)",
                    "Builds trust with engineering teams"
                ]}
            />
        </div>
    );

    // Render the TASK tab content (capstone exercise)
    const renderTaskContent = () => (
        <div style={styles.learnContainer}>
            {/* Capstone Scenario */}
            <section style={styles.learnSection}>
                <h3>📋 Capstone Scenario: PayFlow Transaction Visibility</h3>

                <div style={styles.scenarioCard}>
                    <h4>🏦 You are the Product Manager for PayFlow</h4>
                    <p>PayFlow is a growing fintech app that allows users to send and receive money.</p>

                    <div style={styles.businessContext}>
                        <h5>Business Context:</h5>
                        <ul>
                            <li><strong>Monthly Active Users:</strong> 120,000</li>
                            <li><strong>Core metric at risk:</strong> User retention after first transaction</li>
                            <li><strong>Recent issue:</strong> Users complain that they don't know whether transactions succeeded, especially during peak hours</li>
                        </ul>
                    </div>

                    <div style={styles.leadershipBox}>
                        <strong>📢 Leadership Request:</strong>
                        <p>"We need better transaction visibility and trust. Fix this without slowing down growth."</p>
                    </div>
                </div>
            </section>

            {/* Student Task */}
            <section style={styles.learnSection}>
                <h3>✍️ Your Task: Apply the Translation Framework</h3>
                <p>Use the Translation Framework to break down this problem. Fill in the fields below:</p>

                <div style={styles.taskInputGrid}>
                    <div style={styles.taskInputSection}>
                        <label style={styles.taskLabel}>1️⃣ Business Goal</label>
                        <p style={styles.taskHint}>What outcome are we trying to achieve? Focus on user behavior and metrics.</p>
                        <textarea
                            style={styles.taskTextarea}
                            placeholder="Example: Increase user trust and retention after first transaction..."
                            value={taskBusinessGoal}
                            onChange={(e) => setTaskBusinessGoal(e.target.value)}
                        />
                    </div>

                    <div style={styles.taskInputSection}>
                        <label style={styles.taskLabel}>2️⃣ Product Feature Proposal</label>
                        <p style={styles.taskHint}>What user-facing solution would address this goal?</p>
                        <textarea
                            style={styles.taskTextarea}
                            placeholder="Example: Transaction status notifications and history..."
                            value={taskFeature}
                            onChange={(e) => setTaskFeature(e.target.value)}
                        />
                    </div>

                    <div style={styles.taskInputSection}>
                        <label style={styles.taskLabel}>3️⃣ Technical Constraints (High-Level)</label>
                        <p style={styles.taskHint}>What technical considerations must engineering be aware of?</p>
                        <textarea
                            style={styles.taskTextarea}
                            placeholder="Example: Near-real-time updates, high reliability during peak traffic..."
                            value={taskConstraints}
                            onChange={(e) => setTaskConstraints(e.target.value)}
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
                        <h4>How a Strong PM Approaches This Problem</h4>
                        <p>A strong PM does not jump straight to notifications or technical solutions. They start by understanding <strong>why</strong> the problem exists and what behavior needs to change.</p>

                        <div style={styles.stepByStep}>
                            <div style={styles.answerStep}>
                                <h5>Step 1: Understand the Business Risk</h5>
                                <p><strong>What we know:</strong></p>
                                <ul>
                                    <li>Users complete their first transaction</li>
                                    <li>Users are uncertain whether it succeeded</li>
                                    <li>Confusion happens more during peak hours</li>
                                    <li>Confusion reduces trust → Reduced trust lowers repeat usage</li>
                                </ul>
                                <div style={styles.keyInsight}>
                                    <strong>Key insight:</strong> This is not just a UX problem — it is a <em>trust and reliability perception</em> problem.
                                </div>
                            </div>

                            <div style={styles.answerStep}>
                                <h5>Step 2: Clarify What "Success" Means</h5>
                                <p>Before defining features, a PM clarifies:</p>
                                <ul>
                                    <li>What does the user expect to see?</li>
                                    <li>When do they expect to see it?</li>
                                    <li>What happens if the system is slow but not broken?</li>
                                </ul>
                                <div style={styles.keyInsight}>
                                    <strong>Important:</strong> The system can be technically correct and still <em>feel broken</em> to users.
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={styles.excellentAnswerGrid}>
                        <div style={styles.excellentAnswerCard}>
                            <h5>✅ Business Goal (Excellent)</h5>
                            <p>Increase user trust and retention after the first transaction by clearly communicating transaction state and progress, especially during high-traffic periods.</p>
                            <div style={styles.whyStrong}>
                                <strong>Why this is strong:</strong>
                                <ul>
                                    <li>Focuses on outcomes, not features</li>
                                    <li>Connects trust to retention</li>
                                    <li>Acknowledges peak-hour risk</li>
                                </ul>
                            </div>
                        </div>

                        <div style={styles.excellentAnswerCard}>
                            <h5>✅ Product Feature (Excellent)</h5>
                            <p>Transaction status notifications and persistent history view</p>
                        </div>

                        <div style={styles.excellentAnswerCard}>
                            <h5>✅ Technical Constraints (Excellent)</h5>
                            <ul>
                                <li>Near-real-time updates</li>
                                <li>High reliability during peak traffic</li>
                                <li>Graceful handling of delays or failures</li>
                            </ul>
                        </div>
                    </div>

                    <div style={styles.gradingNote}>
                        <h5>📝 Grading Notes</h5>
                        <p><strong>Weak answers:</strong> "Increase retention" (too vague, no connection to trust)</p>
                        <p><strong>Strong answers:</strong> Tie retention → trust → clarity → timing</p>
                    </div>
                </section>
            )}
        </div>
    );

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2>🧠 Module 26: Technical Fluency</h2>
                <p>The PM as the "Technical Translator"</p>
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

    twoColumnGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '15px' },
    conceptCard: { padding: '20px', background: '#f5f5f5', borderRadius: '8px', textAlign: 'center' },

    frameworkStep: { padding: '20px', background: '#fafafa', borderRadius: '8px', marginBottom: '15px', borderLeft: '4px solid #1a237e' },
    stepHeader: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' },
    stepBadge: { background: '#1a237e', color: 'white', padding: '5px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' },
    exampleBox: { padding: '15px', background: '#e8eaf6', borderRadius: '6px', marginBottom: '10px' },

    problemCard: { padding: '20px', background: '#fafafa', borderRadius: '8px', marginBottom: '15px' },
    scenarioBox: { padding: '15px', background: '#ffebee', borderRadius: '8px', marginBottom: '15px' },
    responseFramework: { padding: '20px', background: '#f5f5f5', borderRadius: '8px', marginTop: '15px' },
    quoteBox: { padding: '15px', background: '#e3f2fd', borderRadius: '8px', fontStyle: 'italic', fontSize: '1.1rem', textAlign: 'center', margin: '15px 0' },
    useCaseBox: { padding: '20px', background: '#e8f5e9', borderRadius: '8px', marginTop: '20px' },

    takeawayGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' },
    takeawayCard: { padding: '20px', background: '#f5f5f5', borderRadius: '8px', textAlign: 'center' },
    takeawayIcon: { fontSize: '2rem', display: 'block', marginBottom: '10px' },

    proceedBox: { padding: '25px', background: '#e8f5e9', borderRadius: '12px', textAlign: 'center', marginTop: '30px' },
    proceedBtn: { padding: '15px 30px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem', marginTop: '15px' },

    // Practice tab styles (existing)
    section: { marginBottom: '50px', padding: '25px', border: '1px solid #e0e0e0', borderRadius: '12px', background: '#fafafa' },
    frameworkGrid: { display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '20px' },
    stepCard: { flex: '1 1 200px', minWidth: '200px', background: 'white', padding: '20px', borderRadius: '10px', border: '1px solid #ddd', textAlign: 'center' },
    stepNumber: { width: '30px', height: '30px', background: '#1a237e', color: 'white', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', marginBottom: '10px' },
    stepLabel: { fontWeight: 'bold', marginBottom: '10px', color: '#333' },
    arrow: { fontSize: '1.5rem', color: '#1a237e' },
    input: { width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.9rem', boxSizing: 'border-box' },
    outputBox: { padding: '10px', background: '#e3f2fd', borderRadius: '6px', minHeight: '60px', fontSize: '0.85rem', color: '#333' },
    button: { padding: '12px 24px', background: '#1a237e', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginTop: '15px' },
    tipBox: { marginTop: '15px', padding: '10px', background: '#fff9c4', borderRadius: '6px', fontSize: '0.85rem' },

    caseNav: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' },
    caseNavBtn: { padding: '8px 16px', background: 'white', border: '1px solid #ddd', borderRadius: '20px', cursor: 'pointer' },
    caseNavActive: { padding: '8px 16px', background: '#1a237e', color: 'white', border: '1px solid #1a237e', borderRadius: '20px', cursor: 'pointer' },
    caseCard: { background: 'white', padding: '20px', borderRadius: '10px', border: '1px solid #ddd' },
    caseRequest: { padding: '15px', background: '#fff3e0', borderRadius: '8px', marginBottom: '20px' },
    tradeOffGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', marginBottom: '20px' },
    tradeOffCard: { padding: '15px', background: '#f5f5f5', borderRadius: '8px', borderLeft: '4px solid #1a237e' },
    tradeOffLabel: { fontWeight: 'bold', marginBottom: '5px', color: '#1a237e' },
    tradeOffOptions: { fontSize: '0.85rem', color: '#555' },
    pmQuestionBox: { padding: '15px', background: '#e8f5e9', borderRadius: '8px' },

    quizCard: { background: 'white', padding: '20px', borderRadius: '10px', border: '1px solid #ddd' },
    quizScenario: { padding: '15px', background: '#ffebee', borderRadius: '8px', marginBottom: '15px' },
    quizQuestion: { marginBottom: '15px' },
    optionsGrid: { display: 'grid', gap: '10px', marginBottom: '20px' },
    optionBtn: { padding: '12px', textAlign: 'left', background: 'white', border: '1px solid #ddd', borderRadius: '8px', cursor: 'pointer' },
    optionSelected: { border: '2px solid #1a237e', background: '#e3f2fd' },
    optionCorrect: { border: '2px solid green', background: '#e8f5e9' },
    optionWrong: { border: '2px solid red', background: '#ffebee' },
    explanationBox: { padding: '15px', background: '#e8f5e9', borderRadius: '8px' },

    // Task tab styles
    scenarioCard: { padding: '25px', background: '#f5f5f5', borderRadius: '12px', marginBottom: '20px' },
    businessContext: { padding: '15px', background: 'white', borderRadius: '8px', marginTop: '15px' },
    leadershipBox: { padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '15px', borderLeft: '4px solid #ff9800' },
    taskInputGrid: { display: 'grid', gap: '20px' },
    taskInputSection: { background: '#fafafa', padding: '20px', borderRadius: '8px', borderLeft: '4px solid #1a237e' },
    taskLabel: { fontWeight: 'bold', fontSize: '1.1rem', color: '#1a237e', display: 'block', marginBottom: '5px' },
    taskHint: { color: '#666', fontSize: '0.9rem', marginBottom: '10px' },
    taskTextarea: { width: '100%', minHeight: '100px', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem', resize: 'vertical', boxSizing: 'border-box' },
    modelAnswer: { padding: '20px', background: '#fafafa', borderRadius: '8px', marginBottom: '20px' },
    stepByStep: { display: 'grid', gap: '15px', marginTop: '15px' },
    answerStep: { padding: '15px', background: 'white', borderRadius: '8px', borderLeft: '4px solid #4caf50' },
    keyInsight: { padding: '10px', background: '#e8f5e9', borderRadius: '6px', marginTop: '10px' },
    excellentAnswerGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px', marginTop: '20px' },
    excellentAnswerCard: { padding: '15px', background: '#e8f5e9', borderRadius: '8px', borderTop: '4px solid #4caf50' },
    whyStrong: { padding: '10px', background: 'white', borderRadius: '6px', marginTop: '10px', fontSize: '0.9rem' },
    gradingNote: { padding: '15px', background: '#fff9c4', borderRadius: '8px', marginTop: '20px' }
};

export default TechnicalFluencyLesson;
