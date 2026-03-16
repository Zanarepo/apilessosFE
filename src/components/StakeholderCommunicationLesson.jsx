import React, { useState } from 'react';
import PmInsight from './PmInsight';

const StakeholderCommunicationLesson = () => {
    const [activeTab, setActiveTab] = useState('learn');

    // Crisis Lab State
    const [currentScenario, setCurrentScenario] = useState(0);
    const [feedback, setFeedback] = useState("");
    const [socialCapital, setSocialCapital] = useState(100);
    const [isLabComplete, setIsLabComplete] = useState(false);

    const scenarios = [
        {
            role: "CEO",
            avatar: "👤",
            message: "I just heard the Biometric Login feature is delayed. I already told the board it would be live Friday. What's going on?",
            options: [
                {
                    text: "The engineers are being slow, so we can't launch. Sorry.",
                    impact: -30,
                    feedback: "❌ Never throw your team under the bus! This destroys trust with the CEO AND the dev team if they find out."
                },
                {
                    text: "To ensure a 100% secure experience, we found an API edge case that needs 2 days of QA. We'll be ready Monday.",
                    impact: 10,
                    feedback: "✅ Perfect. Focuses on 'Security' (value) and provides a clear, committed timeline."
                }
            ]
        },
        {
            role: "Head of Sales",
            avatar: "💼",
            message: "A big client needs a custom dashboard by tomorrow or they won't sign. Can we just hack something together?",
            options: [
                {
                    text: "We can provide a manual CSV export by tomorrow to buy us time while we build the real dashboard properly.",
                    impact: 20,
                    feedback: "✅ Great negotiation! You solved the immediate pain without creating massive technical debt."
                },
                {
                    text: "No, engineering is full this sprint. We can't do custom requests.",
                    impact: -20,
                    feedback: "❌ Too rigid. Sales feels unheard. Always try to find the 'MVP of the request' instead of a flat 'No'."
                }
            ]
        }
    ];

    const handleResponse = (option) => {
        setFeedback(option.feedback);
        setSocialCapital(prev => Math.max(0, Math.min(100, prev + option.impact)));

        setTimeout(() => {
            if (currentScenario < scenarios.length - 1) {
                setCurrentScenario(currentScenario + 1);
                setFeedback("");
            } else {
                setIsLabComplete(true);
            }
        }, 3500);
    };

    const resetLab = () => {
        setCurrentScenario(0);
        setFeedback("");
        setSocialCapital(100);
        setIsLabComplete(false);
    };

    const renderLearn = () => (
        <div style={styles.tabContent}>
            <section style={styles.section}>
                <div style={styles.heroBox}>
                    <h3>🤝 Leading Through Influence</h3>
                    <p>As a PM, you have <strong>all the responsibility</strong> but <strong>none of the authority</strong>. No one reports to you, yet you must lead the team to a shared vision.</p>
                </div>
                <div style={styles.outcomeBox}>
                    <h4>Key Communication Pillars:</h4>
                    <div style={styles.outcomeGrid}>
                        <div style={styles.outcomeCard}>
                            <strong>Storytelling</strong>
                            <span>Turning a dry roadmap into a mission people want to join.</span>
                        </div>
                        <div style={styles.outcomeCard}>
                            <strong>Radical Transparency</strong>
                            <span>Sharing bad news early—before it becomes a disaster.</span>
                        </div>
                        <div style={styles.outcomeCard}>
                            <strong>Strategic Empathy</strong>
                            <span>Understanding what Sales, Eng, and Design actually care about.</span>
                        </div>
                    </div>
                </div>
            </section>

            <section style={styles.section}>
                <h3>⚖️ Managing 'Social Capital'</h3>
                <p>Trust is the currency of the PM. You build it by delivering value and burn it by surprising people with bad news.</p>
                <div style={styles.trustGrid}>
                    <div style={{ ...styles.trustCard, borderLeft: '6px solid #4db6ac' }}>
                        <h4 style={{ color: '#00796b' }}>💰 Earning Trust</h4>
                        <ul style={styles.list}>
                            <li>Giving credit to the team publicly.</li>
                            <li>Admitting mistakes immediately.</li>
                            <li>Saying 'No' early to unrealistic requests.</li>
                        </ul>
                    </div>
                    <div style={{ ...styles.trustCard, borderLeft: '6px solid #e57373' }}>
                        <h4 style={{ color: '#c62828' }}>📉 Burning Trust</h4>
                        <ul style={styles.list}>
                            <li>Over-promising and under-delivering.</li>
                            <li>Surprising stakeholders with delays.</li>
                            <li>Taking credit for engineering wins.</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section style={styles.section}>
                <h3>💬 The 'Win-Win' Framework</h3>
                <p>Negotiation isn't about winning; it's about alignment. Use the 'Yes, and...' or 'Yes, if...' approach:</p>
                <div style={styles.quoteBox}>
                    "We can definitely build that custom report (Yes), <strong>if</strong> we push back the Dark Mode launch by 2 weeks. Does that trade-off work for the business?"
                </div>
            </section>

            <PmInsight
                title="The Diplomat PM"
                description="Your job is to be the buffer. Protect the engineering team from 'distractions' while ensuring business leaders feel heard and updated."
                tradeOffs={[
                    "Being too 'Technical' can alienate the business.",
                    "Being too 'Business' can make engineers feel undervalued."
                ]}
            />
        </div>
    );

    const renderPractice = () => {
        const scenario = scenarios[currentScenario];

        return (
            <div style={styles.tabContent}>
                <section style={styles.section}>
                    <div style={styles.labHeader}>
                        <h3>🧬 Crisis Management Lab</h3>
                        <div style={styles.capitalBadge}>Social Capital: {socialCapital}%</div>
                    </div>

                    <div style={styles.labBox}>
                        {!isLabComplete ? (
                            <>
                                <div style={styles.chatContainer}>
                                    <div style={styles.chatMessage}>
                                        <div style={styles.avatar}>{scenario.avatar}</div>
                                        <div style={styles.messageBubble}>
                                            <div style={styles.senderName}>{scenario.role}</div>
                                            <p>{scenario.message}</p>
                                        </div>
                                    </div>
                                </div>

                                <div style={styles.stepper}>Interaction {currentScenario + 1} of {scenarios.length}</div>

                                <div style={styles.optionsList}>
                                    {scenario.options.map((opt, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleResponse(opt)}
                                            style={styles.optionBtn}
                                        >
                                            {opt.text}
                                        </button>
                                    ))}
                                </div>

                                {feedback && (
                                    <div style={{
                                        ...styles.feedback,
                                        background: feedback.includes('✅')
                                            ? 'linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%)'
                                            : 'linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%)',
                                        borderLeft: feedback.includes('✅')
                                            ? '4px solid #00796b'
                                            : '4px solid #c62828'
                                    }}>
                                        {feedback}
                                    </div>
                                )}
                            </>
                        ) : (
                            <div style={styles.finalResult}>
                                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤝</div>
                                <h4>Simulation Complete!</h4>
                                <p>You've managed the expectations of high-pressure stakeholders.</p>
                                <div style={styles.finalCapital}>Final Social Capital: {socialCapital}%</div>
                                <button onClick={resetLab} style={styles.resetBtn}>Restart Simulation</button>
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
                <h3>📝 Task: The Negotiation Proposal</h3>
                <p><strong>Scenario:</strong> The Head of Sales promised a custom dashboard to a big client by Friday. Engineering says it takes 3 weeks.</p>
                <div style={styles.taskPrompt}>
                    <p><strong>Your Goal:</strong> Draft a slack message to the Head of Sales. Propose an <strong>'Alternative MVP'</strong> that buys time without breaking the roadmap.</p>
                </div>

                <div style={styles.taskForm}>
                    <div style={styles.emailUi}>
                        <div style={styles.emailHeader}>To: head_of_sales@payflow.com</div>
                        <textarea
                            style={styles.emailBody}
                            placeholder="Hi [Name], I heard about the client request! While the full dashboard isn't possible by Friday because... I propose we... This will allow us to..."
                        ></textarea>
                    </div>

                    <div style={styles.submitSection}>
                        <button style={styles.sendBtn} onClick={() => alert("Message Sent! Wait for stakeholder response...")}>Send Proposal</button>
                    </div>
                </div>

                <PmInsight
                    title="The PM's Secret Weapon"
                    description="The 'Manual MVP'. Often, a stakeholder just needs the data. A one-time CSV export can satisfy a client for 2 weeks while you build the real thing properly."
                />
            </section>
        </div>
    );

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <div style={styles.headerTop}>
                    <div style={styles.badge}>Module 38</div>
                    <div style={styles.leadershipBadge}>Leadership</div>
                </div>
                <h2>Communication & Stakeholder Management</h2>
                <p>Mastering the art of influence, negotiation, and high-stakes storytelling.</p>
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
        background: 'linear-gradient(135deg, #006064 0%, #00838f 100%)',
        padding: '2.5rem',
        borderRadius: '16px',
        color: 'white',
        boxShadow: '0 10px 30px rgba(0, 96, 100, 0.2)'
    },
    headerTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' },
    badge: { backgroundColor: 'rgba(255,255,255,0.2)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' },
    leadershipBadge: { backgroundColor: '#ffd600', color: '#000', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' },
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
        color: '#006064',
        fontWeight: '700',
        borderRadius: '8px'
    },
    main: { backgroundColor: 'white', minHeight: '400px' },
    tabContent: { animation: 'fadeIn 0.4s ease-out' },
    heroBox: {
        marginBottom: '2rem',
        padding: '1.5rem',
        backgroundColor: '#e0f2f1',
        borderRadius: '12px',
        borderLeft: '6px solid #006064'
    },
    section: { marginBottom: '3.5rem' },
    outcomeBox: {
        padding: '2rem',
        backgroundColor: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '16px',
        margin: '1.5rem 0'
    },
    outcomeGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1rem' },
    outcomeCard: { padding: '1rem', backgroundColor: '#f0f4f8', borderRadius: '12px' },
    trustGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' },
    trustCard: { padding: '1.8rem', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e0e0e0' },
    list: { paddingLeft: '1.2rem', color: '#555', marginTop: '1rem', lineHeight: '1.8' },
    quoteBox: {
        padding: '1.5rem',
        backgroundColor: '#fafafa',
        borderLeft: '4px solid #006064',
        fontStyle: 'italic',
        margin: '1.5rem 0',
        fontSize: '1.1rem',
        color: '#444'
    },

    labHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
    capitalBadge: { backgroundColor: '#004d40', color: 'white', padding: '8px 16px', borderRadius: '40px', fontWeight: 'bold' },
    labBox: {
        padding: '2.5rem',
        backgroundColor: '#f1f5f9',
        borderRadius: '24px',
        border: '1px solid #e2e8f0'
    },
    chatContainer: { marginBottom: '2.5rem' },
    chatMessage: { display: 'flex', gap: '1rem', alignItems: 'flex-start' },
    avatar: { fontSize: '2.5rem', backgroundColor: '#fff', padding: '10px', borderRadius: '50%', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' },
    messageBubble: {
        backgroundColor: 'white',
        padding: '1.5rem',
        borderRadius: '4px 20px 20px 20px',
        boxShadow: '0 10px 20px rgba(0,0,0,0.05)',
        maxWidth: '500px'
    },
    senderName: { fontWeight: 'bold', color: '#006064', marginBottom: '0.5rem', fontSize: '0.85rem', textTransform: 'uppercase' },
    stepper: { fontSize: '0.75rem', color: '#94a3b8', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '1px' },
    optionsList: { display: 'flex', flexDirection: 'column', gap: '1rem' },
    optionBtn: {
        padding: '1.25rem',
        textAlign: 'left',
        backgroundColor: 'white',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        cursor: 'pointer',
        fontSize: '1rem',
        fontWeight: '500',
        transition: 'all 0.2s',
        ':hover': { transform: 'translateX(8px)', borderColor: '#00838f', backgroundColor: '#f0f4f8' }
    },
    feedback: { marginTop: '1.5rem', padding: '1.5rem', borderRadius: '12px', lineHeight: '1.6' },
    finalResult: { textAlign: 'center', padding: '2rem 0' },
    finalCapital: { fontSize: '1.8rem', fontWeight: 'bold', margin: '1.5rem 0', color: '#004d40' },
    resetBtn: { padding: '0.8rem 2rem', background: '#006064', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: '600' },

    taskPrompt: { padding: '1.5rem', backgroundColor: '#fffde7', borderRadius: '12px', borderLeft: '6px solid #fdd835', marginBottom: '1.5rem' },
    taskForm: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
    emailUi: { border: '1px solid #e0e0e0', borderRadius: '16px', overflow: 'hidden' },
    emailHeader: { backgroundColor: '#f1f5f9', padding: '0.75rem 1.5rem', fontSize: '0.85rem', color: '#64748b', borderBottom: '1px solid #e0e0e0' },
    emailBody: {
        width: '100%',
        minHeight: '200px',
        padding: '1.5rem',
        border: 'none',
        fontSize: '1rem',
        fontFamily: 'inherit',
        resize: 'none',
        ':focus': { outline: 'none' }
    },
    submitSection: { display: 'flex', justifyContent: 'flex-end' },
    sendBtn: {
        padding: '0.8rem 2rem',
        backgroundColor: '#00838f',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
        fontWeight: '600',
        boxShadow: '0 4px 15px rgba(0, 131, 143, 0.3)'
    }
};

export default StakeholderCommunicationLesson;

