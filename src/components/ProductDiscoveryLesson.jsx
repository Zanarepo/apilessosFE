import React, { useState } from 'react';
import PmInsight from './PmInsight';

const ProductDiscoveryLesson = () => {
    const [activeTab, setActiveTab] = useState('learn');

    // Interview Lab State
    const [currentScenario, setCurrentScenario] = useState(0);
    const [interviewStep, setInterviewStep] = useState(0);
    const [feedback, setFeedback] = useState("");
    const [totalScore, setTotalScore] = useState(0);
    const [isScenarioComplete, setIsScenarioComplete] = useState(false);

    const scenarios = [
        {
            title: "Scenario 1: The Fuel Tracker",
            role: "Site Engineer Steve",
            context: "Steve manages a fleet of construction vehicles. He constantly complains about fuel costs, but rarely logs data.",
            questions: [
                {
                    text: "Do you like the idea of a fuel tracking app?",
                    type: "bad",
                    feedback: "Leading question! Users often say 'yes' to be polite. You learn nothing about their actual behavior."
                },
                {
                    text: "Tell me about the last time you forgot to log your fuel usage.",
                    type: "good",
                    feedback: "Excellent! Focuses on a specific past behavior and identifies a pain point (forgetting)."
                },
                {
                    text: "How much would you pay for an automated fuel sensor?",
                    type: "bad",
                    feedback: "Hypothetical question. Users are notoriously bad at predicting future spending. Focus on current pain instead."
                },
                {
                    text: "Walk me through your current process for logging fuel after a trip.",
                    type: "good",
                    feedback: "Great! This reveals the 'Workflow' and helps you spot friction points they might not even notice."
                }
            ]
        },
        {
            title: "Scenario 2: Legacy Migration",
            role: "Accountant Annie",
            context: "Annie uses an Excel sheet from 2004 to manage payroll. It's slow and prone to errors, but she's 'used to it'.",
            questions: [
                {
                    text: "If we built a cloud-based payroll system, would you switch tomorrow?",
                    type: "bad",
                    feedback: "Hypothetical and binary. Doesn't uncover why she clings to the spreadsheet."
                },
                {
                    text: "What is the one thing in your spreadsheet that you are most afraid of breaking?",
                    type: "good",
                    feedback: "Brilliant. This identifies the 'Critical Path' and the emotional attachment/fear associated with the legacy tool."
                },
                {
                    text: "How many hours a week do you spend on manual data entry?",
                    type: "good",
                    feedback: "Quantifying pain. This helps you build a business case for the migration."
                },
                {
                    text: "Do you agree that Excel is outdated for payroll management?",
                    type: "bad",
                    feedback: "Leading and judgmental. Annie might feel attacked and get defensive, shutting down the interview."
                }
            ]
        },
        {
            title: "Scenario 3: AI Feature Validation",
            role: "Logistics Manager Larry",
            context: "Larry spends 4 hours a day manually routing delivery trucks. You want to pitch an 'AI Auto-Router'.",
            questions: [
                {
                    text: "Would you trust an AI to handle your routing decisions?",
                    type: "bad",
                    feedback: "Too abstract. 'Trust' is hard to quantify without seeing the tool. Most people will say 'Maybe'."
                },
                {
                    text: "Show me a 'nightmare' routing situation you had to solve last month.",
                    type: "good",
                    feedback: "Perfect. It grounds the conversation in reality and shows you the complexity the AI needs to handle."
                },
                {
                    text: "What are the three most important rules you use when deciding which truck goes where?",
                    type: "good",
                    feedback: "Data harvesting. You are literally gathering the requirements/heuristics for your AI model."
                },
                {
                    text: "Do you think AI is the future of logistics?",
                    type: "bad",
                    feedback: "Philosophical and useless. High-level opinions don't help you build local features."
                }
            ]
        }
    ];

    const handleAnswer = (q) => {
        setFeedback(q.feedback);
        if (q.type === 'good') setTotalScore(s => s + 10);

        if (interviewStep < 1) {
            setInterviewStep(1);
        } else {
            setIsScenarioComplete(true);
        }
    };

    const nextScenario = () => {
        if (currentScenario < scenarios.length - 1) {
            setCurrentScenario(currentScenario + 1);
            setInterviewStep(0);
            setFeedback("");
            setIsScenarioComplete(false);
        }
    };

    const resetLab = () => {
        setCurrentScenario(0);
        setInterviewStep(0);
        setFeedback("");
        setTotalScore(0);
        setIsScenarioComplete(false);
    };

    const renderLearn = () => (
        <div style={styles.tabContent}>
            <section style={styles.section}>
                <div style={styles.heroBox}>
                    <h3>🔍 Introduction to Product Discovery</h3>
                    <p>Discovery is the process of <strong>reducing risk</strong>. Before you write a single line of code, you must answer: "Is this a problem worth solving?" and "Will users actually use this?"</p>
                </div>
                <div style={styles.quoteBox}>
                    "If I had an hour to save the world, I would spend 55 minutes defining the problem and 5 minutes finding the solution." — <em>Albert Einstein (PM Edition)</em>
                </div>
            </section>

            <section style={styles.section}>
                <h3>🧠 The Discovery Mental Model: The Detective</h3>
                <p>A PM is a detective, not a judge. Your goal is to gather clues (user feedback) and identify patterns (pain points) without jumping to conclusions (features).</p>
                <div style={styles.grid}>
                    <div style={styles.card}>
                        <div style={styles.cardHeader}>🕵️‍♂️ The Clues</div>
                        <p>User interviews, support tickets, churn data, heatmaps, and competitive analysis.</p>
                    </div>
                    <div style={styles.card}>
                        <div style={styles.cardHeader}>🧩 The Patterns</div>
                        <p>"Users are dropping off at the payment screen because they fear security, not price."</p>
                    </div>
                </div>
            </section>

            <div style={styles.theoryBox}>
                <h4>🛠️ Core Techniques</h4>
                <div style={styles.bulletList}>
                    <div style={styles.bulletItem}>
                        <strong>Continuous Discovery</strong>: Talking to at least 2-3 users every single week, not just before a project.
                    </div>
                    <div style={styles.bulletItem}>
                        <strong>Empathy Mapping</strong>: Mapping what users Say, Do, Think, and Feel to get beyond the surface.
                    </div>
                    <div style={styles.bulletItem}>
                        <strong>Persona Development</strong>: Creating archetypes (e.g., "Legacy Annie") to keep the team laser-focused.
                    </div>
                </div>
            </div>

            <PmInsight
                title="The 'Why' over the 'What'"
                description="Discovery is about falling in love with the problem, not the solution. If your solution fails, you still have the problem to solve."
                tradeOffs={[
                    "Discovery takes time today to save months of wasted engineering tomorrow.",
                    "Beware of 'Observation Bias'—users often say one thing and do another."
                ]}
            />
        </div>
    );

    const renderPractice = () => {
        const scenario = scenarios[currentScenario];
        const currentQuestions = scenario.questions.slice(interviewStep * 2, (interviewStep + 1) * 2);

        return (
            <div style={styles.tabContent}>
                <section style={styles.section}>
                    <div style={styles.labHeader}>
                        <h3>🧪 The Interview Lab</h3>
                        <div style={styles.scoreBadge}>Score: {totalScore}</div>
                    </div>

                    <div style={styles.labBox}>
                        {!isScenarioComplete ? (
                            <>
                                <div style={styles.scenarioContext}>
                                    <h4>{scenario.title}</h4>
                                    <div style={styles.roleTag}>Talking to: {scenario.role}</div>
                                    <p>{scenario.context}</p>
                                </div>

                                <div style={styles.stepper}>Question {interviewStep + 1} of 2 in this Scenario</div>

                                <div style={styles.questionList}>
                                    {currentQuestions.map((q, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleAnswer(q)}
                                            style={styles.choiceBtn}
                                        >
                                            {q.text}
                                        </button>
                                    ))}
                                </div>

                                {feedback && (
                                    <div style={{
                                        ...styles.feedback,
                                        background: feedback.includes('Excellent') || feedback.includes('Great') || feedback.includes('Brilliant') || feedback.includes('Perfect')
                                            ? 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)'
                                            : 'linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%)',
                                        borderLeft: feedback.includes('Excellent') || feedback.includes('Great') || feedback.includes('Brilliant') || feedback.includes('Perfect')
                                            ? '4px solid #2e7d32'
                                            : '4px solid #c62828'
                                    }}>
                                        {feedback}
                                    </div>
                                )}
                            </>
                        ) : (
                            <div style={styles.scenarioComplete}>
                                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                                <h4>Scenario Complete!</h4>
                                <p>You've gathered the clues from {scenario.role}.</p>
                                {currentScenario < scenarios.length - 1 ? (
                                    <button onClick={nextScenario} style={styles.actionBtn}>Next Scenario</button>
                                ) : (
                                    <div style={styles.finalResult}>
                                        <h3>Final Score: {totalScore} / 60</h3>
                                        <p>{totalScore >= 50 ? "🏅 Master Detective! You uncover truth with ease." : "🕵️ Keep practicing. Focus on open-ended past-behavior questions."}</p>
                                        <button onClick={resetLab} style={styles.resetBtn}>Restart All Scenarios</button>
                                    </div>
                                )}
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
                <h3>📝 Task: The Discovery Plan</h3>
                <p><strong>Scenario:</strong> Users are abandoning the "Profile 100% Completion" flow. Management wants to add a "Gamification Streak" to fix it.</p>
                <div style={styles.taskPrompt}>
                    <p><strong>Your Goal:</strong> Write 3 open-ended questions to validate if a streak is actually what users need, or if there is a deeper technical friction point (e.g., slow image uploads, confusing form fields).</p>
                </div>

                <textarea style={styles.textarea} placeholder="1. Tell me about the last time you tried to update your profile...&#10;2. How do you handle it when you encounter an error in the app?&#10;3. ..."></textarea>

                <div style={styles.submitSection}>
                    <button style={styles.actionBtn} onClick={() => alert("Task saved! Great job focusing on behavior.")}>Save Plan</button>
                </div>

                <PmInsight
                    title="Instructor Tip"
                    description="Avoid 'Would you' questions. Focus on 'How' and 'Why' of their current behavior. Search for the friction that creates the need for gamification, rather than pitching the gamification itself."
                />
            </section>
        </div>
    );

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <div style={styles.headerTop}>
                    <div style={styles.badge}>Module 34</div>
                    <div style={styles.levelBadge}>Beginner PM</div>
                </div>
                <h2>Product Discovery & User Research</h2>
                <p>Finding the right problem before building the solution.</p>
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
        background: 'linear-gradient(135deg, #1a237e 0%, #0d47a1 100%)',
        padding: '2.5rem',
        borderRadius: '16px',
        color: 'white',
        boxShadow: '0 10px 30px rgba(13, 71, 161, 0.2)'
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
        color: '#1a237e',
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
        backgroundColor: '#f8faff',
        borderRadius: '12px',
        borderLeft: '6px solid #1a237e'
    },
    section: { marginBottom: '3rem' },
    quoteBox: {
        padding: '2rem',
        backgroundColor: '#fff',
        border: '1px solid #eee',
        borderRadius: '12px',
        fontStyle: 'italic',
        margin: '1.5rem 0',
        color: '#444',
        boxShadow: '0 4px 15px rgba(0,0,0,0.02)'
    },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' },
    card: {
        padding: '1.8rem',
        backgroundColor: 'white',
        border: '1px solid #e0e0e0',
        borderRadius: '16px',
        transition: 'transform 0.2s',
        ':hover': { transform: 'translateY(-5px)' }
    },
    cardHeader: { fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.8rem', color: '#1a237e' },
    theoryBox: {
        padding: '2rem',
        backgroundColor: '#fafafa',
        borderRadius: '16px',
        marginBottom: '2rem',
        border: '1px dashed #ccc'
    },
    bulletList: { display: 'flex', flexDirection: 'column', gap: '1.2rem', marginTop: '1rem' },
    bulletItem: { paddingLeft: '1.5rem', position: 'relative', fontSize: '1rem', lineHeight: '1.6', ':before': { content: '"•"', position: 'absolute', left: 0, color: '#1a237e', fontWeight: 'bold' } },

    labHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
    scoreBadge: { backgroundColor: '#1a237e', color: 'white', padding: '8px 16px', borderRadius: '40px', fontWeight: 'bold', fontSize: '1.1rem' },
    labBox: {
        padding: '2.5rem',
        background: '#ffffff',
        borderRadius: '24px',
        border: '1px solid #eaeaea',
        boxShadow: '0 20px 40px rgba(0,0,0,0.05)'
    },
    scenarioContext: {
        padding: '1.5rem',
        backgroundColor: '#fff3e0',
        borderRadius: '16px',
        marginBottom: '2rem',
        border: '1px solid #ffe0b2'
    },
    roleTag: { display: 'inline-block', padding: '4px 12px', backgroundColor: '#fb8c00', color: 'white', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '0.8rem' },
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
        boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
        ':hover': { transform: 'translateX(8px)', borderColor: '#1a237e', backgroundColor: '#f0f2ff' }
    },
    feedback: {
        marginTop: '2rem',
        padding: '1.5rem',
        borderRadius: '16px',
        fontSize: '1rem',
        lineHeight: '1.6',
        animation: 'slideUp 0.3s ease-out'
    },
    scenarioComplete: { textAlign: 'center', padding: '2rem' },
    actionBtn: {
        marginTop: '1.5rem',
        padding: '0.8rem 2rem',
        backgroundColor: '#1a237e',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '1rem',
        boxShadow: '0 4px 15px rgba(26, 35, 126, 0.3)',
        transition: 'transform 0.2s'
    },
    resetBtn: { marginTop: '1.5rem', padding: '0.8rem 2rem', background: 'none', border: '1px solid #1a237e', color: '#1a237e', borderRadius: '12px', cursor: 'pointer', fontWeight: '600' },

    taskPrompt: { padding: '1.5rem', backgroundColor: '#f0f4f8', borderRadius: '12px', borderLeft: '6px solid #2979ff', marginBottom: '1.5rem' },
    textarea: {
        width: '100%',
        minHeight: '200px',
        padding: '1.5rem',
        borderRadius: '16px',
        border: '2px solid #eee',
        marginTop: '1rem',
        fontSize: '1.05rem',
        fontFamily: 'inherit',
        transition: 'border-color 0.3s',
        ':focus': { borderColor: '#1a237e', outline: 'none' }
    },
    submitSection: { display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' },
    finalResult: { marginTop: '2rem', padding: '2rem', backgroundColor: '#f8f9fa', borderRadius: '20px' }
};

export default ProductDiscoveryLesson;

