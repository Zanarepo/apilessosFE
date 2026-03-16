import React, { useState } from 'react';
import PmInsight from './PmInsight';

const ProductExecutionLesson = () => {
    const [activeTab, setActiveTab] = useState('learn');

    // Execution Lab State
    const [currentTicket, setCurrentTicket] = useState(0);
    const [feedback, setFeedback] = useState("");
    const [totalScore, setTotalScore] = useState(0);
    const [isLabComplete, setIsLabComplete] = useState(false);

    const tickets = [
        {
            id: 'PROD-101',
            title: "App crashes when user tries to pay with a 16-digit card",
            type: "Critical Bug",
            priority: "Blocker (P0)",
            description: "Core payment flow is broken for physical card users.",
            correctAction: "P0",
            justification: "Massive! This is a core functionality failure. You cannot launch a payment app that can't take payments. This is a launch-blocker."
        },
        {
            id: 'DEV-402',
            title: "Update API documentation for new auth headers",
            type: "Tech Debt",
            priority: "Medium (P2)",
            description: "External developers might get confused if docs aren't updated.",
            correctAction: "P2",
            justification: "Correct. Important for the ecosystem, but not an immediate crash or blockers for current users."
        },
        {
            id: 'UI-007',
            title: "Logo on the receipt is slightly blurred on iPhone 15",
            type: "Cosmetic",
            priority: "Low (P3)",
            description: "Visual polish issue in the receipt view.",
            correctAction: "P3",
            justification: "Correct. This is a cosmetic issue. While it affects 'polish', it does not prevent the user from completing their core task."
        }
    ];

    const handleTriage = (priority) => {
        const ticket = tickets[currentTicket];
        if (priority === ticket.correctAction) {
            setFeedback(`✅ Correct! ${ticket.justification}`);
            setTotalScore(s => s + 20);
        } else {
            setFeedback(`❌ Not quite. This should be ${ticket.correctAction} because: ${ticket.justification}`);
        }

        setTimeout(() => {
            if (currentTicket < tickets.length - 1) {
                setCurrentTicket(currentTicket + 1);
                setFeedback("");
            } else {
                setIsLabComplete(true);
            }
        }, 3500);
    };

    const resetLab = () => {
        setCurrentTicket(0);
        setFeedback("");
        setTotalScore(0);
        setIsLabComplete(false);
    };

    const renderLearn = () => (
        <div style={styles.tabContent}>
            <section style={styles.section}>
                <div style={styles.heroBox}>
                    <h3>⚙️ Product Execution: The Engine</h3>
                    <p>Execution is the ability to move from <strong>"Idea"</strong> to <strong>"Live"</strong> without the wheels falling off. Thousands of great ideas die because of poor execution.</p>
                </div>
                <div style={styles.outcomeBox}>
                    <h4>Execution is NOT just Project Management:</h4>
                    <div style={styles.outcomeGrid}>
                        <div style={styles.outcomeCard}>
                            <strong>Quality Control</strong>
                            <span>Ensure it doesn't just 'exist', but actually 'works'.</span>
                        </div>
                        <div style={styles.outcomeCard}>
                            <strong>Operational Rhythm</strong>
                            <span>Maintaining a high velocity with Scrum or Kanban.</span>
                        </div>
                        <div style={styles.outcomeCard}>
                            <strong>Risk Mitigation</strong>
                            <span>Identifying blockers before they stall the roadmap.</span>
                        </div>
                    </div>
                </div>
            </section>

            <section style={styles.section}>
                <h3>🔄 The Scrum Rhythm</h3>
                <div style={styles.rhythmGrid}>
                    <div style={styles.rhythmCard}>
                        <div style={styles.rhythmIcon}>📅</div>
                        <h4>Planning</h4>
                        <p>What are we building in the next 2 weeks?</p>
                    </div>
                    <div style={styles.rhythmCard}>
                        <div style={styles.rhythmIcon}>🚶</div>
                        <h4>Daily Standup</h4>
                        <p>Progress, Plans, and Blockers.</p>
                    </div>
                    <div style={styles.rhythmCard}>
                        <div style={styles.rhythmIcon}>🔍</div>
                        <h4>Review/Retro</h4>
                        <p>Show results and improve the process.</p>
                    </div>
                </div>
            </section>

            <section style={styles.section}>
                <h3>✅ The 'Definition of Done' (DoD)</h3>
                <p>Code is not 'Done' when the engineer finishes typing. A PM ensure quality via the DoD:</p>
                <div style={styles.dodList}>
                    <div style={styles.dodItem}>
                        <div style={styles.dodCheck}>✔</div>
                        <span>Code is Peer-Reviewed & Merged.</span>
                    </div>
                    <div style={styles.dodItem}>
                        <div style={styles.dodCheck}>✔</div>
                        <span>Unit & Integration Tests Pass.</span>
                    </div>
                    <div style={styles.dodItem}>
                        <div style={styles.dodCheck}>✔</div>
                        <span>QA signs off in the Staging environment.</span>
                    </div>
                    <div style={styles.dodItem}>
                        <div style={styles.dodCheck}>✔</div>
                        <span>User documentation/release notes are ready.</span>
                    </div>
                </div>
            </section>

            <PmInsight
                title="Removing Blockers, Not Creating Them"
                description="Your job isn't to nag developers. It's to clear the path. If a sprint is behind, ask: 'What scope can we cut to hit our goal?' instead of 'Why is this late?'"
                tradeOffs={[
                    "Ship late with high quality vs. ship on time with bugs.",
                    "Long-term stability vs. short-term feature pressure."
                ]}
            />
        </div>
    );

    const renderPractice = () => {
        const ticket = tickets[currentTicket];

        return (
            <div style={styles.tabContent}>
                <section style={styles.section}>
                    <div style={styles.labHeader}>
                        <h3>🎫 The Triage Lab</h3>
                        <div style={styles.scoreBadge}>XP: {totalScore}</div>
                    </div>

                    <div style={styles.labBox}>
                        {!isLabComplete ? (
                            <>
                                <div style={styles.ticketContainer}>
                                    <div style={styles.ticketHeader}>
                                        <span style={styles.ticketId}>{ticket.id}</span>
                                        <span style={styles.ticketType}>{ticket.type}</span>
                                    </div>
                                    <h4 style={styles.ticketTitle}>{ticket.title}</h4>
                                    <p style={styles.ticketDesc}>{ticket.description}</p>
                                </div>

                                <div style={styles.stepper}>Triage Ticket {currentTicket + 1} of {tickets.length}</div>

                                <div style={styles.actionGrid}>
                                    <button onClick={() => handleTriage('P0')} style={{ ...styles.actionBtn, background: '#d32f2f' }}>🔥 P0: Blocker</button>
                                    <button onClick={() => handleTriage('P1')} style={{ ...styles.actionBtn, background: '#f57c00' }}>⚡ P1: High</button>
                                    <button onClick={() => handleTriage('P2')} style={{ ...styles.actionBtn, background: '#1976d2' }}>📋 P2: Medium</button>
                                    <button onClick={() => handleTriage('P3')} style={{ ...styles.actionBtn, background: '#388e3c' }}>🛋️ P3: Low</button>
                                </div>

                                {feedback && (
                                    <div style={{
                                        ...styles.feedback,
                                        background: feedback.includes('✅')
                                            ? 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)'
                                            : 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)',
                                        borderLeft: feedback.includes('✅')
                                            ? '4px solid #2e7d32'
                                            : '4px solid #e65100'
                                    }}>
                                        {feedback}
                                    </div>
                                )}
                            </>
                        ) : (
                            <div style={styles.finalResult}>
                                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚢</div>
                                <h4>Sprint Complete!</h4>
                                <p>You've triaged the backlog and cleared the path for launch.</p>
                                <div style={styles.finalScore}>Final XP: {totalScore} / 60</div>
                                <button onClick={resetLab} style={styles.resetBtn}>Reset Sprint</button>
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
                <h3>📝 Task: Defining the DoD</h3>
                <p><strong>Scenario:</strong> You are launching a new "Add New Bank Account" feature for PayFlow.</p>
                <div style={styles.taskPrompt}>
                    <p><strong>Your Goal:</strong> Write a 4-item "Definition of Done" checklist. It must address <strong>Security</strong>, <strong>QA</strong>, and <strong>Analytics</strong>.</p>
                </div>

                <div style={styles.taskForm}>
                    <textarea
                        style={styles.textarea}
                        placeholder="1. Security: Encryption at rest verified...&#10;2. QA: Verified on both iOS and Android...&#10;3. Analytics: Tracking events for 'connect_success' are live..."
                    ></textarea>

                    <div style={styles.submitSection}>
                        <button style={styles.actionBtnMain} onClick={() => alert("DoD Saved! This will be your contract with engineering.")}>Save Checklist</button>
                    </div>
                </div>

                <PmInsight
                    title="The PM's Gut Check"
                    description="If you wouldn't feel comfortable putting your own money into the feature, it's not 'Done'. Use your DoD to hold the line on quality."
                />
            </section>
        </div>
    );

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <div style={styles.headerTop}>
                    <div style={styles.badge}>Module 37</div>
                    <div style={styles.opsBadge}>Operational Excellence</div>
                </div>
                <h2>Product Execution</h2>
                <p>Developing the rhythm and discipline to ship high-quality products.</p>
            </header>

            <nav style={styles.nav}>
                <button onClick={() => setActiveTab('learn')} style={activeTab === 'learn' ? styles.activeTab : styles.tab}>📖 Learn</button>
                <button onClick={() => setActiveTab('practice')} style={activeTab === 'practice' ? styles.activeTab : styles.tab}>🎮 Lab</button>
                <button onClick={() => setActiveTab('task')} style={activeTab === 'task' ? styles.activeTab : styles.tab}>📝 Task</button>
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
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        padding: '2.5rem',
        borderRadius: '16px',
        color: 'white',
        boxShadow: '0 10px 30px rgba(15, 23, 42, 0.2)'
    },
    headerTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' },
    badge: { backgroundColor: 'rgba(255,255,255,0.2)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' },
    opsBadge: { backgroundColor: '#fb8c00', color: '#fff', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' },
    nav: {
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '2.5rem',
        backgroundColor: '#f1f5f9',
        padding: '0.5rem',
        borderRadius: '12px'
    },
    tab: {
        flex: 1,
        padding: '0.8rem 1rem',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: '#64748b',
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
        color: '#0f172a',
        fontWeight: '700',
        borderRadius: '8px'
    },
    main: { backgroundColor: 'white', minHeight: '400px' },
    tabContent: { animation: 'fadeIn 0.4s ease-out' },
    heroBox: {
        marginBottom: '2rem',
        padding: '1.5rem',
        backgroundColor: '#f8fafc',
        borderRadius: '12px',
        borderLeft: '6px solid #fb8c00'
    },
    section: { marginBottom: '3.5rem' },
    outcomeBox: {
        padding: '2rem',
        backgroundColor: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '16px',
        margin: '1.5rem 0'
    },
    outcomeGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '1rem' },
    outcomeCard: { padding: '1rem', backgroundColor: '#fff7ed', borderRadius: '12px', border: '1px solid #ffedd5' },
    rhythmGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' },
    rhythmCard: {
        padding: '1.8rem',
        backgroundColor: 'white',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        textAlign: 'center',
        transition: 'transform 0.2s',
        ':hover': { transform: 'translateY(-5px)' }
    },
    rhythmIcon: { fontSize: '2.5rem', marginBottom: '1rem' },
    dodList: { display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '1.5rem' },
    dodItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '1rem',
        backgroundColor: '#f8fafc',
        borderRadius: '12px',
        border: '1px solid #e2e8f0'
    },
    dodCheck: { color: '#388e3c', fontWeight: 'bold', fontSize: '1.2rem' },

    labHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
    scoreBadge: { backgroundColor: '#0f172a', color: 'white', padding: '8px 16px', borderRadius: '40px', fontWeight: 'bold' },
    labBox: {
        padding: '2.5rem',
        backgroundColor: '#f8fafc',
        borderRadius: '24px',
        border: '1px solid #e2e8f0',
        minHeight: '400px',
        display: 'flex',
        flexDirection: 'column'
    },
    ticketContainer: {
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '16px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
        marginBottom: '2rem',
        border: '1px solid #cbd5e1'
    },
    ticketHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' },
    ticketId: { color: '#64748b', fontSize: '0.85rem', fontWeight: 'bold' },
    ticketType: { backgroundColor: '#fee2e2', color: '#b91c1c', padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold' },
    ticketTitle: { fontSize: '1.25rem', marginBottom: '0.75rem', color: '#0f172a' },
    ticketDesc: { color: '#64748b', fontSize: '1rem', lineHeight: '1.5' },
    stepper: { fontSize: '0.75rem', color: '#94a3b8', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '1px' },
    actionGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' },
    actionBtn: {
        padding: '1rem',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '0.9rem',
        transition: 'opacity 0.2s',
        ':hover': { opacity: 0.9 }
    },
    feedback: { marginTop: '1.5rem', padding: '1.5rem', borderRadius: '12px', color: '#1a1a1a', lineHeight: '1.5' },
    finalResult: { textAlign: 'center', padding: '3rem 0' },
    finalScore: { fontSize: '1.5rem', fontWeight: 'bold', margin: '1.5rem 0', color: '#0f172a' },
    resetBtn: { padding: '0.8rem 2rem', background: '#0f172a', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: '600' },

    taskPrompt: { padding: '1.5rem', backgroundColor: '#fff8e1', borderRadius: '12px', borderLeft: '6px solid #ffc107', marginBottom: '1.5rem' },
    taskForm: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
    textarea: {
        width: '100%',
        minHeight: '180px',
        padding: '1.5rem',
        borderRadius: '16px',
        border: '2px solid #e2e8f0',
        fontSize: '1rem',
        fontFamily: 'inherit',
        resize: 'vertical'
    },
    submitSection: { display: 'flex', justifyContent: 'flex-end' },
    actionBtnMain: {
        padding: '0.8rem 2rem',
        backgroundColor: '#fb8c00',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
        fontWeight: '600',
        boxShadow: '0 4px 15px rgba(251, 140, 0, 0.3)'
    }
};

export default ProductExecutionLesson;

