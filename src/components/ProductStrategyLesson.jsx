import React, { useState, useEffect } from 'react';
import PmInsight from './PmInsight';

const ProductStrategyLesson = () => {
    const [activeTab, setActiveTab] = useState('learn');

    // RICE Comparison State
    const [features, setFeatures] = useState([
        { id: 1, name: "Dark Mode", r: 1000, i: 1, c: 90, e: 2 },
        { id: 2, name: "Login Bug Fix", r: 200, i: 3, c: 100, e: 1 },
        { id: 3, name: "Loyalty Program", r: 800, i: 2, c: 50, e: 8 }
    ]);

    const calculateScore = (f) => {
        return (f.r * f.i * (f.c / 100)) / f.e;
    };

    const sortedFeatures = [...features].sort((a, b) => calculateScore(b) - calculateScore(a));

    const updateFeature = (id, field, value) => {
        setFeatures(prev => prev.map(f =>
            f.id === id ? { ...f, [field]: parseFloat(value) || 0 } : f
        ));
    };

    const renderLearn = () => (
        <div style={styles.tabContent}>
            <section style={styles.section}>
                <div style={styles.heroBox}>
                    <h3>🗺️ Strategy vs. Planning</h3>
                    <p>Strategy is the <strong>"Where"</strong> and <strong>"Why"</strong>. Planning is the <strong>"When"</strong> and <strong>"How"</strong>. Without a strategy, your roadmap is just a list of features with no direction.</p>
                </div>
                <div style={styles.quoteBox}>
                    "Strategy is at least as much about what you don't do as what you do." — <em>Steve Jobs</em>
                </div>
            </section>

            <section style={styles.section}>
                <h3>🧠 The Strategy Funnel</h3>
                <div style={styles.funnelContainer}>
                    <div style={{ ...styles.funnelStep, width: '90%', background: '#1a237e' }}>
                        <div style={styles.stepNum}>1</div>
                        <div style={styles.stepText}><strong>Vision:</strong> Our 10-year North Star.</div>
                    </div>
                    <div style={{ ...styles.funnelStep, width: '75%', background: '#283593', transform: 'translateY(-5px)' }}>
                        <div style={styles.stepNum}>2</div>
                        <div style={styles.stepText}><strong>Mission:</strong> How we achieve the vision.</div>
                    </div>
                    <div style={{ ...styles.funnelStep, width: '60%', background: '#303f9f', transform: 'translateY(-10px)' }}>
                        <div style={styles.stepNum}>3</div>
                        <div style={styles.stepText}><strong>Goals (OKRs):</strong> What we measure this year.</div>
                    </div>
                    <div style={{ ...styles.funnelStep, width: '45%', background: '#3f51b5', transform: 'translateY(-15px)' }}>
                        <div style={styles.stepNum}>4</div>
                        <div style={styles.stepText}><strong>Roadmap:</strong> The specific tactical steps.</div>
                    </div>
                </div>
                <p style={{ marginTop: '0.5rem', textAlign: 'center', color: '#666', fontSize: '0.9rem' }}>The funnel helps filter 10,000 requests into 10 high-impact wins.</p>
            </section>

            <section style={styles.section}>
                <h3>⚖️ Prioritization: The RICE Framework</h3>
                <p>Prioritizing based on 'gut feeling' leads to bias. RICE provides a standard scale for every idea.</p>
                <div style={styles.riceGrid}>
                    <div style={styles.riceCard}>
                        <div style={styles.riceIcon}>📈</div>
                        <strong>Reach</strong>
                        <span>Users per month.</span>
                    </div>
                    <div style={styles.riceCard}>
                        <div style={styles.riceIcon}>💥</div>
                        <strong>Impact</strong>
                        <span>Value (0.5 to 3x).</span>
                    </div>
                    <div style={styles.riceCard}>
                        <div style={styles.riceIcon}>🎯</div>
                        <strong>Confidence</strong>
                        <span>Evidence level (%).</span>
                    </div>
                    <div style={{ ...styles.riceCard, borderBottom: '4px solid #ff5252' }}>
                        <div style={styles.riceIcon}>⏳</div>
                        <strong>Effort</strong>
                        <span>Weeks of work.</span>
                    </div>
                </div>
            </section>

            <PmInsight
                title="Saying 'No' with Data"
                description="When a CEO pushes a 'shiny new object', don't say no. Show them the RICE table and ask: 'Which of our top 2 priorities should we kill to make room for this?'"
                tradeOffs={[
                    "Avoiding 'The Loudest Voice' in the room.",
                    "Focusing on outcomes, not outputs."
                ]}
            />
        </div>
    );

    const renderPractice = () => (
        <div style={styles.tabContent}>
            <section style={styles.section}>
                <h3>🧪 The RICE Simulator</h3>
                <p>Compare multiple features live. Adjust the sliders to see how the priority stack-rank changes.</p>

                <div style={styles.labBox}>
                    <div style={styles.featuresTable}>
                        <div style={styles.tableHeader}>
                            <span style={{ flex: 2 }}>Feature Name</span>
                            <span style={styles.col}>Reach</span>
                            <span style={styles.col}>Impact</span>
                            <span style={styles.col}>Conf %</span>
                            <span style={styles.col}>Effort</span>
                            <span style={styles.col}>Score</span>
                        </div>
                        {features.map(f => (
                            <div key={f.id} style={styles.tableRow}>
                                <div style={{ flex: 2, fontWeight: 'bold' }}>{f.name}</div>
                                <div style={styles.col}>
                                    <input
                                        type="number"
                                        value={f.r}
                                        onChange={(e) => updateFeature(f.id, 'r', e.target.value)}
                                        style={styles.inlineInput}
                                    />
                                </div>
                                <div style={styles.col}>
                                    <select
                                        value={f.i}
                                        onChange={(e) => updateFeature(f.id, 'i', e.target.value)}
                                        style={styles.inlineSelect}
                                    >
                                        <option value="3">3</option>
                                        <option value="2">2</option>
                                        <option value="1">1</option>
                                        <option value="0.5">0.5</option>
                                    </select>
                                </div>
                                <div style={styles.col}>
                                    <input
                                        type="number"
                                        value={f.c}
                                        onChange={(e) => updateFeature(f.id, 'c', e.target.value)}
                                        style={styles.inlineInput}
                                    />
                                </div>
                                <div style={styles.col}>
                                    <input
                                        type="number"
                                        value={f.e}
                                        onChange={(e) => updateFeature(f.id, 'e', e.target.value)}
                                        style={styles.inlineInput}
                                    />
                                </div>
                                <div style={{ ...styles.col, fontWeight: 'bold', color: '#1a237e' }}>
                                    {calculateScore(f).toFixed(0)}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={styles.resultsPanel}>
                        <h4>🏆 Priority Ranking:</h4>
                        <div style={styles.rankList}>
                            {sortedFeatures.map((f, i) => (
                                <div key={f.id} style={styles.rankItem}>
                                    <span style={styles.rankNum}>{i + 1}</span>
                                    <span style={styles.rankName}>{f.name}</span>
                                    <span style={styles.rankScore}>Score: {calculateScore(f).toFixed(0)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );

    const renderTask = () => (
        <div style={styles.tabContent}>
            <section style={styles.section}>
                <h3>📝 Task: Roadmap Justification</h3>
                <p><strong>Scenario:</strong> You have a backlog of 10 items but only budget for 2 this quarter. Use your analysis above to justify your top 2 choices.</p>
                <div style={styles.taskPrompt}>
                    <p>Think about: Which feature has the best <strong>Impact-to-Effort</strong> ratio? Which one has enough <strong>Confidence</strong> to bet on?</p>
                </div>

                <div style={styles.taskForm}>
                    <textarea
                        style={styles.textarea}
                        placeholder="My top choice is [Feature] because its RICE score is [X]... Although [Other Feature] has high reach, the effort required makes it a lower priority..."
                    ></textarea>

                    <div style={styles.buttonRow}>
                        <button style={styles.actionBtn} onClick={() => alert("Roadmap strategy saved!")}>Lock Strategy</button>
                    </div>
                </div>

                <PmInsight
                    title="Instructor Note"
                    description="Strategy is dynamic. A 'Login Bug Fix' has high impact because it blocks users, even if its Reach is lower than a new 'Cool Feature'. Always prioritize stability for core flows."
                />
            </section>
        </div>
    );

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <div style={styles.headerTop}>
                    <div style={styles.badge}>Module 36</div>
                    <div style={styles.typeBadge}>Foundational</div>
                </div>
                <h2>Product Strategy & Planning</h2>
                <p>The art of saying 'No' to 90% of ideas to focus on the 10% that matter.</p>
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
        background: 'linear-gradient(135deg, #1a237e 0%, #311b92 100%)',
        padding: '2.5rem',
        borderRadius: '16px',
        color: 'white',
        boxShadow: '0 10px 30px rgba(26, 35, 126, 0.2)'
    },
    headerTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' },
    badge: { backgroundColor: 'rgba(255,255,255,0.2)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' },
    typeBadge: { backgroundColor: '#ffd600', color: '#000', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' },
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
        color: '#3f51b5',
        fontWeight: '700',
        borderRadius: '8px'
    },
    main: { backgroundColor: 'white', minHeight: '400px' },
    tabContent: { animation: 'fadeIn 0.4s ease-out' },
    heroBox: {
        marginBottom: '2rem',
        padding: '1.5rem',
        backgroundColor: '#e8eaf6',
        borderRadius: '12px',
        borderLeft: '6px solid #3f51b5'
    },
    section: { marginBottom: '3.5rem' },
    quoteBox: {
        padding: '1.5rem',
        backgroundColor: '#f5f5f5',
        borderLeft: '4px solid #3f51b5',
        fontStyle: 'italic',
        margin: '1.5rem 0',
        color: '#555',
        fontSize: '1.1rem'
    },
    funnelContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        margin: '3rem 0'
    },
    funnelStep: {
        color: 'white',
        padding: '1.25rem',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        marginBottom: '2px'
    },
    stepNum: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontWeight: 'bold'
    },
    stepText: { fontSize: '0.95rem' },
    riceGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' },
    riceCard: {
        padding: '1.8rem',
        backgroundColor: '#fff',
        borderRadius: '16px',
        textAlign: 'center',
        border: '1px solid #eee',
        boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        borderBottom: '4px solid #3f51b5'
    },
    riceIcon: { fontSize: '2rem', marginBottom: '0.5rem' },
    labBox: {
        padding: '2rem',
        backgroundColor: '#fafafa',
        borderRadius: '24px',
        border: '1px solid #eee'
    },
    featuresTable: { display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' },
    tableHeader: {
        display: 'flex',
        padding: '0.75rem 1rem',
        backgroundColor: '#f1f1f1',
        borderRadius: '8px',
        fontSize: '0.8rem',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        color: '#666'
    },
    tableRow: {
        display: 'flex',
        alignItems: 'center',
        padding: '1rem',
        backgroundColor: 'white',
        borderRadius: '12px',
        border: '1px solid #eee',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
    },
    col: { flex: 1, textAlign: 'center' },
    inlineInput: { width: '60px', padding: '0.4rem', borderRadius: '4px', border: '1px solid #ddd', fontSize: '0.9rem', textAlign: 'center' },
    inlineSelect: { padding: '0.4rem', borderRadius: '4px', border: '1px solid #ddd', fontSize: '0.9rem' },
    resultsPanel: {
        backgroundColor: '#e8eaf6',
        padding: '2rem',
        borderRadius: '16px',
        border: '1px solid #c5cae9'
    },
    rankList: { display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '1.2rem' },
    rankItem: {
        display: 'flex',
        alignItems: 'center',
        padding: '1rem',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
    },
    rankNum: {
        backgroundColor: '#3f51b5',
        color: 'white',
        width: '28px',
        height: '28px',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: '1rem',
        fontWeight: 'bold'
    },
    rankName: { flex: 1, fontWeight: '600' },
    rankScore: { fontWeight: 'bold', color: '#3f51b5' },

    taskPrompt: { padding: '1.5rem', backgroundColor: '#fff8e1', borderRadius: '12px', borderLeft: '6px solid #ffc107', marginBottom: '1.5rem' },
    taskForm: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
    textarea: {
        width: '100%',
        minHeight: '200px',
        padding: '1.5rem',
        borderRadius: '16px',
        border: '2px solid #eee',
        fontSize: '1.05rem',
        fontFamily: 'inherit',
        resize: 'vertical'
    },
    buttonRow: { display: 'flex', justifyContent: 'flex-end' },
    actionBtn: {
        padding: '0.8rem 2rem',
        backgroundColor: '#3f51b5',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
        fontWeight: '600',
        boxShadow: '0 4px 15px rgba(63, 81, 181, 0.3)'
    }
};

export default ProductStrategyLesson;

