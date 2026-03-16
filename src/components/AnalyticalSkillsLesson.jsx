import React, { useState } from 'react';
import PmInsight from './PmInsight';

const AnalyticalSkillsLesson = () => {
    const [activeTab, setActiveTab] = useState('learn');

    // Metric Lab State
    const [currentRound, setCurrentRound] = useState(0);
    const [labStep, setLabStep] = useState(0);
    const [feedback, setFeedback] = useState("");
    const [totalScore, setTotalScore] = useState(0);
    const [isRoundComplete, setIsRoundComplete] = useState(false);

    const rounds = [
        {
            title: "Round 1: Growth vs. Value",
            context: "Your startup just launched in a new country. Which metric proves you found Product-Market Fit, not just good marketing?",
            metrics: [
                {
                    name: "Total Registered Users",
                    type: "vanity",
                    feedback: "Vanity Metric. Registration is just a 'maybe'. It doesn't prove users are actually getting value."
                },
                {
                    name: "W1 Retention (Day 7)",
                    type: "success",
                    feedback: "Success Metric! If users come back after 7 days, they've found core value. This is the PM's true North Star."
                }
            ]
        },
        {
            title: "Round 2: Technical Performance",
            context: "The app is 'feeling slow'. Engineering wants to spend 2 weeks optimizing the API. Which metric justifies this to the CEO?",
            metrics: [
                {
                    name: "Average Page Load Time",
                    type: "proxy",
                    feedback: "Proxy Metric. Important, but doesn't directly show business impact. CEO might still say 'so what?'"
                },
                {
                    name: "Cart Abandonment Rate vs. Latency",
                    type: "success",
                    feedback: "Success Metric! Showing that users drop off when latency hits 2s proves that 'Slow is costing us money'."
                }
            ]
        },
        {
            title: "Round 3: Content Engagement",
            context: "You run a video streaming platform. Management wants to know if the new 'Shorts' feature is working.",
            metrics: [
                {
                    name: "Total Video Views",
                    type: "vanity",
                    feedback: "Vanity Metric. A 1-second view counts as a view but provides 0 value to the user."
                },
                {
                    name: "Completion Rate per Video",
                    type: "success",
                    feedback: "Success Metric! This proves the content was actually engaging enough to watch until the end."
                }
            ]
        }
    ];

    const handleAnswer = (m) => {
        setFeedback(m.feedback);
        if (m.type === 'success') setTotalScore(s => s + 15);

        setIsRoundComplete(true);
    };

    const nextRound = () => {
        if (currentRound < rounds.length - 1) {
            setCurrentRound(currentRound + 1);
            setFeedback("");
            setIsRoundComplete(false);
        }
    };

    const resetLab = () => {
        setCurrentRound(0);
        setFeedback("");
        setTotalScore(0);
        setIsRoundComplete(false);
    };

    const renderLearn = () => (
        <div style={styles.tabContent}>
            <section style={styles.section}>
                <div style={styles.heroBox}>
                    <h3>📊 The Data-Driven PM</h3>
                    <p>Analytical skills aren't just about math; they are about <strong>objective truth</strong>. In a world of loud opinions, a PM uses data to decide what to build next.</p>
                </div>
                <div style={styles.outcomeBox}>
                    <h4>Key Outcomes:</h4>
                    <div style={styles.outcomeGrid}>
                        <div style={styles.outcomeCard}>
                            <strong>Vanity vs. Success</strong>
                            <span>Stop measuring 'likes' and start measuring 'retention'.</span>
                        </div>
                        <div style={styles.outcomeCard}>
                            <strong>SQL Literacy</strong>
                            <span>Get your own data without waiting for developers.</span>
                        </div>
                        <div style={styles.outcomeCard}>
                            <strong>Funnel Analysis</strong>
                            <span>Find the leaks where users are falling out of your product.</span>
                        </div>
                    </div>
                </div>
            </section>

            <section style={styles.section}>
                <h3>🔦 Vanity vs. Success Metrics</h3>
                <div style={styles.grid}>
                    <div style={{ ...styles.card, borderTop: '6px solid #ff5252' }}>
                        <h4 style={{ color: '#ff5252' }}>❌ Vanity Metrics</h4>
                        <p>Numbers that look good on a slide but don't inform decisions.</p>
                        <ul style={{ paddingLeft: '1.2rem', color: '#666' }}>
                            <li>Registered Users</li>
                            <li>Page Views / Sessions</li>
                            <li>Social Media Followers</li>
                        </ul>
                    </div>
                    <div style={{ ...styles.card, borderTop: '6px solid #4caf50' }}>
                        <h4 style={{ color: '#4caf50' }}>✅ Success Metrics</h4>
                        <p>Numbers that measure actual value delivery and retention.</p>
                        <ul style={{ paddingLeft: '1.2rem', color: '#666' }}>
                            <li>DAU/MAU Ratio (Stickiness)</li>
                            <li>Conversion Rate (Action)</li>
                            <li>Churn Rate (Loss)</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section style={styles.section}>
                <h3>🖥️ SQL for PMs (The Power of Data Self-Service)</h3>
                <p>You don't need to be a Data Engineer. Understanding the structure of a query allows you to ask the right questions.</p>
                <div style={styles.sqlBox}>
                    <div style={styles.sqlHeader}>Query: Finding Failed Payments</div>
                    <code>
                        <span style={{ color: '#ff79c6' }}>SELECT</span> user_id, <span style={{ color: '#50fa7b' }}>count</span>(*) <br />
                        <span style={{ color: '#ff79c6' }}>FROM</span> transactions <br />
                        <span style={{ color: '#ff79c6' }}>WHERE</span> status = <span style={{ color: '#f1fa8c' }}>'failed'</span> <br />
                        <span style={{ color: '#ff79c6' }}>GROUP BY</span> user_id <br />
                        <span style={{ color: '#ff79c6' }}>HAVING</span> <span style={{ color: '#50fa7b' }}>count</span>(*)  <span style={{ color: '#bd93f9' }}>3</span>;
                    </code>
                </div>
            </section>

            <PmInsight
                title="Data Informed, Not Data Driven"
                description="Data tells you what is happening, but it doesn't always tell you why. Use data to find the 'Where', but use User Research to find the 'Why'."
                tradeOffs={[
                    "Don't optimize for local maximums (e.g., clicking a button) while losing the big picture (user trust).",
                    "Beware of 'Sample Size'—don't change your roadmap based on outliers."
                ]}
            />
        </div>
    );

    const renderPractice = () => {
        const round = rounds[currentRound];

        return (
            <div style={styles.tabContent}>
                <section style={styles.section}>
                    <div style={styles.labHeader}>
                        <h3>🧪 Metric Triage Lab</h3>
                        <div style={styles.scoreBadge}>Score: {totalScore}</div>
                    </div>

                    <div style={styles.labBox}>
                        {!isRoundComplete ? (
                            <>
                                <div style={styles.scenarioContext}>
                                    <h4>{round.title}</h4>
                                    <p>{round.context}</p>
                                </div>

                                <div style={styles.stepper}>Round {currentRound + 1} of 3</div>

                                <div style={styles.questionList}>
                                    {round.metrics.map((m, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleAnswer(m)}
                                            style={styles.choiceBtn}
                                        >
                                            {m.name}
                                        </button>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <div style={styles.feedbackContainer}>
                                <div style={{
                                    ...styles.feedback,
                                    background: feedback.includes('Success')
                                        ? 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)'
                                        : 'linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%)',
                                    borderLeft: feedback.includes('Success')
                                        ? '4px solid #2e7d32'
                                        : '4px solid #c62828'
                                }}>
                                    {feedback}
                                </div>
                                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                                    {currentRound < rounds.length - 1 ? (
                                        <button onClick={nextRound} style={styles.actionBtn}>Next Round</button>
                                    ) : (
                                        <div style={styles.finalResult}>
                                            <h3>Final Score: {totalScore} / 45</h3>
                                            <p>{totalScore === 45 ? "🔥 Analytical Wizard! You cut through the noise." : "📊 Good start. Remember: if it looks too good to be true, it's probably a vanity metric."}</p>
                                            <button onClick={resetLab} style={styles.resetBtn}>Restart Lab</button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        );
    };

    const renderTask = () => (
        <div style={styles.tabContent}>
            <section style={styles.section}>
                <h3>📝 Task: Defining the North Star</h3>
                <p><strong>Scenario:</strong> You just launched a new "Group Bill Split" feature. Management wants to know if it's "Working".</p>
                <div style={styles.taskPrompt}>
                    <p><strong>Your Goal:</strong> Define 1 Success Metric and 1 Guardrail Metric. A guardrail ensures you don't break the product while chasing growth.</p>
                </div>

                <div style={styles.taskForm}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>🚀 Success Metric (How do we win?):</label>
                        <textarea style={styles.textarea} placeholder="e.g., % of users who complete a split within 2 minutes..."></textarea>
                    </div>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>🛡️ Guardrail Metric (What must we not break?):</label>
                        <textarea style={styles.textarea} placeholder="e.g., Average transaction failure rate during split..."></textarea>
                    </div>
                </div>

                <div style={styles.submitSection}>
                    <button style={styles.actionBtn} onClick={() => alert("Metrics saved! Remember to measure both impact and stability.")}>Save Metrics</button>
                </div>

                <PmInsight
                    title="Instructor Tip"
                    description="A good South Star (Guardrail) prevents you from accidentally turning your app into a slot machine to increase 'Engagement' (Success)."
                />
            </section>
        </div>
    );

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <div style={styles.headerTop}>
                    <div style={styles.badge}>Module 35</div>
                    <div style={styles.levelBadge}>Mid-Level Skill</div>
                </div>
                <h2>Analytical & Technical Skills</h2>
                <p>Developing the numbers-first mindset for product leadership.</p>
            </header>

            <nav style={styles.nav}>
                <button onClick={() => setActiveTab('learn')} style={activeTab === 'learn' ? styles.activeTab : styles.tab}>
                    <span style={{ marginRight: '8px' }}>📖</span> Learn
                </button>
                <button onClick={() => setActiveTab('practice')} style={activeTab === 'practice' ? styles.activeTab : styles.tab}>
                    <span style={{ marginRight: '8px' }}>🎮</span> Lab
                </button>
                <button onClick={() => setActiveTab('task')} style={activeTab === 'task' ? styles.activeTab : styles.tab}>
                    <span style={{ marginRight: '8px' }}>📝</span> Task
                </button>
            </nav>

            <main style={styles.main}>
                {activeTab === 'learn' && renderLearn()}
                {activeTab === 'practice' && renderPractice()}
                {activeTab === 'task' && renderTask()}
            </main>
        </div>
    );
};

const styles = {
    container: {
        padding: '2rem',
        maxWidth: '1000px',
        margin: '0 auto',
        fontFamily: "'Outfit', sans-serif",
        color: '#1a1a1a'
    },
    header: {
        marginBottom: '2.5rem',
        background: 'linear-gradient(135deg, #43a047 0%, #1b5e20 100%)',
        padding: '2.5rem',
        borderRadius: '16px',
        color: 'white',
        boxShadow: '0 10px 30px rgba(27, 94, 32, 0.2)'
    },
    headerTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' },
    badge: { backgroundColor: 'rgba(255,255,255,0.2)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' },
    levelBadge: { backgroundColor: '#ffd600', color: '#000', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' },
    nav: {
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '2.5rem',
        backgroundColor: '#f5f5f5',
        padding: '0.5rem',
        borderRadius: '12px'
    },
    tab: {
        flex: 1,
        padding: '0.8rem 1rem',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: '#666',
        fontWeight: '600',
        borderRadius: '8px',
        transition: 'all 0.2s'
    },
    activeTab: {
        flex: 1,
        padding: '0.8rem 1rem',
        background: 'white',
        border: 'none',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        cursor: 'pointer',
        color: '#2e7d32',
        fontWeight: '700',
        borderRadius: '8px'
    },
    main: {
        backgroundColor: 'white',
        borderRadius: '16px',
        minHeight: '400px'
    },
    tabContent: { animation: 'fadeIn 0.4s ease-out' },
    heroBox: {
        marginBottom: '2rem',
        padding: '1.5rem',
        backgroundColor: '#f1f8f1',
        borderRadius: '12px',
        borderLeft: '6px solid #43a047'
    },
    section: { marginBottom: '3rem' },
    outcomeBox: {
        padding: '2rem',
        backgroundColor: '#fff',
        border: '1px solid #eee',
        borderRadius: '16px',
        margin: '1.5rem 0',
        boxShadow: '0 4px 15px rgba(0,0,0,0.02)'
    },
    outcomeGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1rem' },
    outcomeCard: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        padding: '1rem',
        backgroundColor: '#fafafa',
        borderRadius: '12px'
    },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' },
    card: {
        padding: '1.8rem',
        backgroundColor: 'white',
        border: '1px solid #e0e0e0',
        borderRadius: '16px'
    },
    sqlBox: {
        padding: '1.5rem',
        backgroundColor: '#282a36',
        color: '#f8f8f2',
        fontFamily: "'Fira Code', monospace",
        borderRadius: '16px',
        margin: '1rem 0',
        overflowX: 'auto',
        fontSize: '0.9rem',
        boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
    },
    sqlHeader: { color: '#6272a4', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1rem', borderBottom: '1px solid #44475a', paddingBottom: '0.5rem' },

    labHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
    scoreBadge: { backgroundColor: '#2e7d32', color: 'white', padding: '8px 16px', borderRadius: '40px', fontWeight: 'bold', fontSize: '1.1rem' },
    labBox: {
        padding: '2.5rem',
        background: '#ffffff',
        borderRadius: '24px',
        border: '1px solid #eaeaea',
        boxShadow: '0 20px 40px rgba(0,0,0,0.05)'
    },
    scenarioContext: {
        padding: '1.5rem',
        backgroundColor: '#e3f2fd',
        borderRadius: '16px',
        marginBottom: '2rem',
        border: '1px solid #bbdefb'
    },
    stepper: { fontSize: '0.75rem', color: '#999', marginBottom: '1.2rem', textTransform: 'uppercase', letterSpacing: '1px' },
    questionList: { display: 'flex', flexDirection: 'column', gap: '1rem' },
    choiceBtn: {
        padding: '1.25rem',
        textAlign: 'left',
        backgroundColor: '#fff',
        border: '1px solid #e0e0e0',
        borderRadius: '12px',
        cursor: 'pointer',
        transition: 'all 0.3s',
        fontSize: '1rem',
        fontWeight: '500',
        ':hover': { transform: 'translateX(8px)', borderColor: '#4caf50', backgroundColor: '#f1f8f1' }
    },
    feedbackContainer: { animation: 'fadeIn 0.3s ease-out' },
    feedback: {
        padding: '1.5rem',
        borderRadius: '16px',
        fontSize: '1rem',
        lineHeight: '1.6'
    },
    actionBtn: {
        padding: '0.8rem 2rem',
        backgroundColor: '#2e7d32',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '1rem',
        boxShadow: '0 4px 15px rgba(46, 125, 50, 0.3)'
    },
    resetBtn: { padding: '0.8rem 2rem', background: 'none', border: '1px solid #2e7d32', color: '#2e7d32', borderRadius: '12px', cursor: 'pointer', fontWeight: '600' },

    taskPrompt: { padding: '1.5rem', backgroundColor: '#fff8e1', borderRadius: '12px', borderLeft: '6px solid #ffc107', marginBottom: '1.5rem' },
    taskForm: { display: 'flex', flexDirection: 'column', gap: '2rem' },
    inputGroup: { display: 'flex', flexDirection: 'column', gap: '0.8rem' },
    label: { fontWeight: 'bold', color: '#333' },
    textarea: {
        width: '100%',
        minHeight: '120px',
        padding: '1.5rem',
        borderRadius: '16px',
        border: '2px solid #eee',
        fontSize: '1.05rem',
        fontFamily: 'inherit',
        ':focus': { borderColor: '#4caf50', outline: 'none' }
    },
    submitSection: { display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' },
    finalResult: { padding: '2rem', backgroundColor: '#f8f9fa', borderRadius: '20px' }
};

export default AnalyticalSkillsLesson;

