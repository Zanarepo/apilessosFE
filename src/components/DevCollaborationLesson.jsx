import React, { useState } from 'react';
import PmInsight from './PmInsight';

const DevCollaborationLesson = () => {
    // Tab State
    const [activeTab, setActiveTab] = useState('learn');

    // Tech Debt Calculator State
    const [debtPrincipal, setDebtPrincipal] = useState(5);
    const [interestRate, setInterestRate] = useState(20);
    const [sprints, setSprints] = useState(3);

    // Scalability Simulator State
    const [selectedStrategy, setSelectedStrategy] = useState('vertical');

    // Prioritization State
    const [allocation, setAllocation] = useState({ feature: 5, debt: 3, bug: 2 });

    // Task State
    const [taskAllocation, setTaskAllocation] = useState({ transaction: 4, debt: 3, newFeature: 3 });
    const [taskJustification, setTaskJustification] = useState('');
    const [showTaskAnswer, setShowTaskAnswer] = useState(false);

    const calculateDebtCost = () => {
        let total = debtPrincipal;
        for (let i = 0; i < sprints; i++) {
            total += total * (interestRate / 100);
        }
        return total.toFixed(1);
    };

    const scalabilityStrategies = {
        vertical: {
            name: 'Vertical Scaling',
            icon: '📈',
            description: 'Upgrade to a bigger server',
            pros: ['Fast to implement', 'No architecture changes', 'Simple to manage'],
            cons: ['Has a ceiling', 'Expensive at scale', 'Single point of failure'],
            useCase: 'Early-stage products, temporary traffic spikes'
        },
        horizontal: {
            name: 'Horizontal Scaling',
            icon: '📊',
            description: 'Add more servers',
            pros: ['Unlimited theoretical capacity', 'Better fault tolerance', 'Cost-effective at scale'],
            cons: ['Complex to implement', 'Requires load balancing', 'Data consistency challenges'],
            useCase: 'Products with sustained growth expectations'
        },
        caching: {
            name: 'Caching',
            icon: '⚡',
            description: 'Store frequently accessed data closer to users',
            pros: ['Dramatically improves read performance', 'Reduces database load', 'Lower latency for users'],
            cons: ['Cache invalidation complexity', 'Stale data risk', 'Memory costs'],
            useCase: 'Read-heavy systems like feeds, dashboards, catalogs'
        }
    };

    const handleAllocationChange = (type, value) => {
        const newValue = parseInt(value);
        const others = Object.entries(allocation).filter(([k]) => k !== type);
        const remaining = 10 - newValue;
        const otherTotal = others.reduce((sum, [, v]) => sum + v, 0);

        if (otherTotal === 0) {
            setAllocation({
                ...allocation,
                [type]: newValue,
                [others[0][0]]: Math.floor(remaining / 2),
                [others[1][0]]: remaining - Math.floor(remaining / 2)
            });
        } else {
            const ratio = remaining / otherTotal;
            setAllocation({
                [type]: newValue,
                [others[0][0]]: Math.round(others[0][1] * ratio),
                [others[1][0]]: remaining - Math.round(others[0][1] * ratio)
            });
        }
    };

    // Render the LEARN tab content (detailed theory)
    const renderLearnContent = () => (
        <div style={styles.learnContainer}>
            {/* Section 1: Purpose */}
            <section style={styles.learnSection}>
                <h3>📚 Purpose of This Section</h3>
                <p>This section teaches PMs how to <strong>collaborate strategically with engineering teams</strong> and advocate for long-term technical health without losing stakeholder trust. Many PMs understand what tech debt is, but struggle to:</p>

                <ul>
                    <li>Explain it to non-technical leaders</li>
                    <li>Prioritize it against feature work</li>
                    <li>Decide when to take shortcuts and when not to</li>
                </ul>

                <div style={styles.outcomeBox}>
                    <strong>Goal:</strong> Help you make trade-offs <strong>explicit and defensible</strong>.
                </div>
            </section>

            {/* Section 2: Core Learning Outcomes */}
            <section style={styles.learnSection}>
                <h3>🎯 Core Learning Outcomes</h3>
                <p>By the end of this section, you will be able to:</p>
                <ol style={styles.numberedList}>
                    <li>Explain tech debt in <strong>business terms</strong></li>
                    <li>Quantify the cost of ignoring technical health</li>
                    <li>Balance feature delivery with system sustainability</li>
                    <li>Communicate scalability decisions clearly to executives</li>
                </ol>
            </section>

            {/* Section 3: Tech Debt Is a Business Decision */}
            <section style={styles.learnSection}>
                <h3>💳 Key Concept: Tech Debt Is a Business Decision</h3>

                <div style={styles.conceptBox}>
                    <h4>What Tech Debt Really Is</h4>
                    <p>Tech debt is the result of <strong>choosing speed today over maintainability tomorrow</strong>.</p>

                    <p><strong>Examples:</strong></p>
                    <ul>
                        <li>Hardcoding values instead of using configuration</li>
                        <li>Skipping automated tests to ship faster</li>
                        <li>Building a feature without considering scale</li>
                    </ul>
                </div>

                <div style={styles.instructorNote}>
                    <strong>Important framing:</strong> Tech debt is not bad engineering — it's a <strong>conscious trade-off</strong>.
                </div>

                <div style={styles.warningBox}>
                    <h4>⚠️ Why PMs Own the Trade-Off</h4>
                    <p>Engineers understand <strong>how</strong> debt is created.<br />
                        PMs decide <strong>when</strong> it is acceptable.</p>

                    <p><strong>If PMs don't engage:</strong></p>
                    <ul>
                        <li>Engineers either over-optimize, OR</li>
                        <li>Silently accumulate debt that slows the team later</li>
                    </ul>
                </div>
            </section>

            {/* Section 4: Interest vs. Principal Analogy */}
            <section style={styles.learnSection}>
                <h3>🏦 The Interest vs. Principal Analogy</h3>

                <div style={styles.twoColumnGrid}>
                    <div style={styles.principalCard}>
                        <h4>💵 Principal</h4>
                        <p>The original shortcut taken.</p>

                        <div style={styles.exampleBox}>
                            <strong>Example:</strong> Hardcoding tax rates instead of building a flexible pricing system.
                        </div>

                        <p><strong>Why it happens:</strong></p>
                        <ul>
                            <li>Deadline pressure</li>
                            <li>Uncertain requirements</li>
                            <li>MVP mindset</li>
                        </ul>
                    </div>

                    <div style={styles.interestCard}>
                        <h4>📈 Interest</h4>
                        <p>The <strong>ongoing cost</strong> of that shortcut.</p>

                        <p><strong>Examples:</strong></p>
                        <ul>
                            <li>Bugs every time the tax rate changes</li>
                            <li>Extra QA cycles</li>
                            <li>Slower feature development</li>
                        </ul>
                    </div>
                </div>

                <div style={styles.instructorNote}>
                    <strong>Key insight:</strong> Interest compounds over time, just like financial debt.
                </div>
            </section>

            {/* Section 5: Quantifying Tech Debt */}
            <section style={styles.learnSection}>
                <h3>📊 Teaching PMs to Quantify Tech Debt</h3>

                <div style={styles.transformBox}>
                    <div style={styles.transformBefore}>
                        <h4>❌ Instead of:</h4>
                        <p>"This codebase is messy."</p>
                    </div>
                    <div style={styles.transformArrow}>→</div>
                    <div style={styles.transformAfter}>
                        <h4>✅ Say:</h4>
                        <ul>
                            <li>Feature development takes 20% longer</li>
                            <li>Bugs are increasing release delays</li>
                            <li>Engineers spend 2 days per sprint on workarounds</li>
                        </ul>
                    </div>
                </div>

                <div style={styles.useCaseBox}>
                    <h4>Use Case</h4>
                    <p><strong>Engineer says:</strong> "If we don't refactor this service, everything will slow down."</p>
                    <p><strong>PM reframes for stakeholders:</strong> "If we don't fix this now, next month's roadmap will slip by one sprint."</p>
                </div>

                <div style={styles.instructorNote}>
                    <strong>PM responsibility:</strong> Translate engineering pain into measurable business impact.
                </div>
            </section>

            {/* Section 6: Scalability Fundamentals */}
            <section style={styles.learnSection}>
                <h3>📐 Scalability Fundamentals for PMs</h3>

                <div style={styles.conceptBox}>
                    <h4>What Scalability Means</h4>
                    <p>Scalability is the system's ability to <strong>handle growth without breaking</strong>.</p>

                    <p><strong>Growth could be:</strong></p>
                    <div style={styles.growthGrid}>
                        <span style={styles.growthItem}>👥 More users</span>
                        <span style={styles.growthItem}>📊 More data</span>
                        <span style={styles.growthItem}>✨ More features</span>
                        <span style={styles.growthItem}>⚡ More traffic at peak times</span>
                    </div>
                </div>

                <div style={styles.instructorNote}>
                    <strong>PMs don't design scalability — they plan for it.</strong>
                </div>

                <h4>Scalability Pillars</h4>

                <div style={styles.pillarGrid}>
                    <div style={styles.pillarCard}>
                        <h5>📈 Vertical Scaling</h5>
                        <p>Getting a bigger server.</p>
                        <ul>
                            <li>✅ Fast to implement</li>
                            <li>✅ Limited ceiling</li>
                            <li>❌ Often expensive</li>
                        </ul>
                        <div style={styles.useCaseTag}>Early-stage or short-term spikes</div>
                    </div>

                    <div style={styles.pillarCard}>
                        <h5>📊 Horizontal Scaling</h5>
                        <p>Adding more servers.</p>
                        <ul>
                            <li>⚠️ More complex</li>
                            <li>✅ Better long-term</li>
                            <li>⚠️ Requires planning</li>
                        </ul>
                        <div style={styles.useCaseTag}>Sustained growth expectations</div>
                    </div>

                    <div style={styles.pillarCard}>
                        <h5>⚡ Caching</h5>
                        <p>Storing data closer to users.</p>
                        <ul>
                            <li>✅ Improves performance</li>
                            <li>✅ Reduces backend load</li>
                            <li>⚠️ Invalidation complexity</li>
                        </ul>
                        <div style={styles.useCaseTag}>Read-heavy systems</div>
                    </div>
                </div>
            </section>

            {/* Section 7: Good Debt vs Bad Debt */}
            <section style={styles.learnSection}>
                <h3>💡 Advanced Q&A: Good Debt vs. Bad Debt</h3>

                <div style={styles.qnaBox}>
                    <p><strong>Q:</strong> When is tech debt actually good debt?</p>
                    <p><strong>A:</strong> Tech debt is acceptable when:</p>
                    <ul>
                        <li>You are validating market fit</li>
                        <li>The feature may be temporary</li>
                        <li>You have an explicit plan to refactor later</li>
                    </ul>
                    <div style={styles.instructorNote}>
                        <strong>Key condition:</strong> The debt must be <strong>intentional and visible</strong>.
                    </div>
                </div>

                <div style={styles.warningBox}>
                    <h4>⚠️ Warning Signs of Bad Debt</h4>
                    <ul>
                        <li>No owner</li>
                        <li>No plan to address it</li>
                        <li>No shared understanding of the cost</li>
                    </ul>
                </div>
            </section>

            {/* Section 8: Real-World Scenario */}
            <section style={styles.learnSection}>
                <h3>🌍 Real-World PM Scenario</h3>

                <div style={styles.useCaseBox}>
                    <p><strong>A PM ignores tech debt for 6 months.</strong></p>

                    <h4>What happens:</h4>
                    <ul>
                        <li>Velocity drops</li>
                        <li>Bugs increase</li>
                        <li>Engineers burn out</li>
                        <li>Stakeholders lose confidence</li>
                    </ul>

                    <div style={styles.lessonBox}>
                        <strong>Lesson:</strong> Tech debt always gets paid — the only question is <strong>when</strong> and with <strong>how much interest</strong>.
                    </div>
                </div>
            </section>

            {/* Section 9: Key Takeaways */}
            <section style={styles.learnSection}>
                <h3>🎓 Key Takeaways</h3>
                <div style={styles.takeawayGrid}>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>♟️</span>
                        <p>Tech debt is a <strong>strategic choice</strong>, not an engineering failure</p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>⚖️</span>
                        <p>PMs are responsible for <strong>prioritization trade-offs</strong></p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>🔮</span>
                        <p>Scalability <strong>planning</strong> prevents painful rewrites</p>
                    </div>
                    <div style={styles.takeawayCard}>
                        <span style={styles.takeawayIcon}>💬</span>
                        <p>Clear communication builds <strong>trust</strong> with both engineers and executives</p>
                    </div>
                </div>
            </section>

            {/* Discussion Questions */}
            <section style={styles.learnSection}>
                <h3>🤔 Discussion Questions</h3>
                <ol style={styles.numberedList}>
                    <li>When have you seen tech debt slow a team?</li>
                    <li>How would you explain scalability to a non-technical exec?</li>
                    <li>What signals tell you debt has crossed the danger line?</li>
                </ol>
            </section>

            <div style={styles.proceedBox}>
                <p>Ready to practice? Switch to the <strong>Practice</strong> tab to use the Tech Debt Calculator and Prioritization Matrix! 🚀</p>
                <button onClick={() => setActiveTab('practice')} style={styles.proceedBtn}>
                    Go to Practice →
                </button>
            </div>
        </div>
    );

    // Render the PRACTICE tab content (simulations)
    const renderPracticeContent = () => (
        <div>
            {/* Section 1: Tech Debt Calculator */}
            <div style={styles.section}>
                <h3>💳 Tech Debt Calculator</h3>
                <p>See how shortcuts compound over time.</p>

                <div style={styles.calculatorGrid}>
                    <div style={styles.inputGroup}>
                        <label>Principal (hours of "shortcut" taken)</label>
                        <input
                            type="range"
                            min="1"
                            max="20"
                            value={debtPrincipal}
                            onChange={(e) => setDebtPrincipal(parseInt(e.target.value))}
                        />
                        <span style={styles.valueDisplay}>{debtPrincipal} hours</span>
                    </div>

                    <div style={styles.inputGroup}>
                        <label>Interest Rate (% extra work per sprint)</label>
                        <input
                            type="range"
                            min="5"
                            max="50"
                            value={interestRate}
                            onChange={(e) => setInterestRate(parseInt(e.target.value))}
                        />
                        <span style={styles.valueDisplay}>{interestRate}%</span>
                    </div>

                    <div style={styles.inputGroup}>
                        <label>Sprints ignored</label>
                        <input
                            type="range"
                            min="1"
                            max="12"
                            value={sprints}
                            onChange={(e) => setSprints(parseInt(e.target.value))}
                        />
                        <span style={styles.valueDisplay}>{sprints} sprints</span>
                    </div>
                </div>

                <div style={styles.resultCard}>
                    <div style={styles.resultLabel}>Total Cost After {sprints} Sprints:</div>
                    <div style={styles.resultValue}>{calculateDebtCost()} hours</div>
                    <div style={styles.resultContext}>
                        Started with {debtPrincipal}h, now costs {calculateDebtCost()}h to fix
                        ({((calculateDebtCost() / debtPrincipal - 1) * 100).toFixed(0)}% increase)
                    </div>
                </div>
            </div>

            {/* Section 2: Scalability Simulator */}
            <div style={styles.section}>
                <h3>📊 Scalability Strategy Simulator</h3>
                <p>Compare different approaches to handling growth.</p>

                <div style={styles.strategySelector}>
                    {Object.entries(scalabilityStrategies).map(([key, strategy]) => (
                        <button
                            key={key}
                            style={selectedStrategy === key ? styles.strategyActive : styles.strategyBtn}
                            onClick={() => setSelectedStrategy(key)}
                        >
                            {strategy.icon} {strategy.name}
                        </button>
                    ))}
                </div>

                <div style={styles.strategyCard}>
                    <h4>{scalabilityStrategies[selectedStrategy].name}</h4>
                    <p style={styles.strategyDesc}>{scalabilityStrategies[selectedStrategy].description}</p>

                    <div style={styles.prosConsGrid}>
                        <div style={styles.prosCard}>
                            <h5>✅ Pros</h5>
                            <ul>
                                {scalabilityStrategies[selectedStrategy].pros.map((pro, i) => (
                                    <li key={i}>{pro}</li>
                                ))}
                            </ul>
                        </div>
                        <div style={styles.consCard}>
                            <h5>❌ Cons</h5>
                            <ul>
                                {scalabilityStrategies[selectedStrategy].cons.map((con, i) => (
                                    <li key={i}>{con}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div style={styles.useCaseBox}>
                        <strong>Best Use Case:</strong> {scalabilityStrategies[selectedStrategy].useCase}
                    </div>
                </div>
            </div>

            {/* Section 3: Prioritization Matrix */}
            <div style={styles.section}>
                <h3>⚖️ Prioritization Matrix</h3>
                <p>You have <strong>10 engineering points</strong> this sprint. Allocate them wisely.</p>

                <div style={styles.allocationGrid}>
                    <div style={styles.allocationItem}>
                        <div style={styles.allocationHeader}>
                            <span>✨ Feature A</span>
                            <span style={styles.allocationValue}>{allocation.feature}</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="10"
                            value={allocation.feature}
                            onChange={(e) => handleAllocationChange('feature', e.target.value)}
                            style={styles.allocationSlider}
                        />
                        <div style={styles.allocationDesc}>High ROI, generates $10k/month</div>
                    </div>

                    <div style={styles.allocationItem}>
                        <div style={styles.allocationHeader}>
                            <span>🔧 Tech Debt</span>
                            <span style={styles.allocationValue}>{allocation.debt}</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="10"
                            value={allocation.debt}
                            onChange={(e) => handleAllocationChange('debt', e.target.value)}
                            style={styles.allocationSlider}
                        />
                        <div style={styles.allocationDesc}>If ignored, velocity drops 20% next sprint</div>
                    </div>

                    <div style={styles.allocationItem}>
                        <div style={styles.allocationHeader}>
                            <span>🐛 Critical Bug</span>
                            <span style={styles.allocationValue}>{allocation.bug}</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="10"
                            value={allocation.bug}
                            onChange={(e) => handleAllocationChange('bug', e.target.value)}
                            style={styles.allocationSlider}
                        />
                        <div style={styles.allocationDesc}>Affects 5% of transactions</div>
                    </div>
                </div>

                <div style={styles.justificationBox}>
                    <strong>Your Justification to CEO:</strong>
                    <p>
                        "We're allocating {allocation.feature} points to the feature for revenue,
                        {allocation.debt} points to tech debt to maintain velocity,
                        and {allocation.bug} points to fix the critical bug affecting transactions."
                    </p>
                </div>
            </div>

            <PmInsight
                title="PMs Translate Engineering Pain to Business Impact"
                description="Don't say 'the codebase is messy.' Say 'feature development takes 20% longer, and next month's roadmap will slip by one sprint.'"
                tradeOffs={[
                    "Tech debt compounds like interest - 5 hours today becomes 15 hours in 3 sprints",
                    "Scalability decisions depend on growth timeline and budget",
                    "Intentional debt with a payback plan is strategic; invisible debt is dangerous"
                ]}
            />
        </div>
    );

    // Render the TASK tab content (capstone exercise)
    const renderTaskContent = () => (
        <div style={styles.learnContainer}>
            {/* Capstone Scenario */}
            <section style={styles.learnSection}>
                <h3>📋 Capstone: Prioritization Challenge</h3>

                <div style={styles.scenarioCard}>
                    <h4>🏦 Continuing the PayFlow Scenario</h4>
                    <p>You've written the mini PRD and mapped the system. Now, leadership gives you <strong>10 engineering points</strong> for this sprint to allocate.</p>

                    <div style={styles.leadershipBox}>
                        <strong>🎯 Your Task:</strong>
                        <p>Allocate the points and write a justification that a non-technical stakeholder (like the CEO) would understand.</p>
                    </div>
                </div>
            </section>

            {/* The Options */}
            <section style={styles.learnSection}>
                <h3>🎯 Your Options</h3>

                <div style={styles.optionsGrid}>
                    <div style={styles.optionCard}>
                        <div style={styles.optionHeader}>
                            <span style={styles.optionIcon}>📊</span>
                            <h4>Transaction History Improvements</h4>
                        </div>
                        <p>Better status visibility, real-time updates, clearer error states</p>
                        <div style={styles.optionMeta}>
                            <span>🔥 High customer impact</span>
                            <span>⭐ Reduces support tickets by 30%</span>
                        </div>
                    </div>

                    <div style={styles.optionCard}>
                        <div style={styles.optionHeader}>
                            <span style={styles.optionIcon}>🔧</span>
                            <h4>Tech Debt Reduction</h4>
                        </div>
                        <p>Refactor the transaction service to improve reliability</p>
                        <div style={styles.optionMeta}>
                            <span>⏳ If ignored: 20% velocity drop next sprint</span>
                            <span>🚨 Accumulating since Q2</span>
                        </div>
                    </div>

                    <div style={styles.optionCard}>
                        <div style={styles.optionHeader}>
                            <span style={styles.optionIcon}>✨</span>
                            <h4>New Feature: Recurring Payments</h4>
                        </div>
                        <p>Allow users to schedule automated recurring transfers</p>
                        <div style={styles.optionMeta}>
                            <span>💰 Projected $50K/month revenue</span>
                            <span>📅 Competitor launching in 4 weeks</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Student Task */}
            <section style={styles.learnSection}>
                <h3>✍️ Your Allocation (10 Points Total)</h3>

                <div style={styles.allocationGrid}>
                    <div style={styles.allocationItem}>
                        <div style={styles.allocationHeader}>
                            <span>📊 Transaction Improvements</span>
                            <span style={styles.allocationValue}>{taskAllocation.transaction}</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="10"
                            value={taskAllocation.transaction}
                            onChange={(e) => {
                                const val = parseInt(e.target.value);
                                const remaining = 10 - val;
                                const debtPct = taskAllocation.debt / (taskAllocation.debt + taskAllocation.newFeature) || 0.5;
                                setTaskAllocation({
                                    transaction: val,
                                    debt: Math.round(remaining * debtPct),
                                    newFeature: remaining - Math.round(remaining * debtPct)
                                });
                            }}
                            style={styles.allocationSlider}
                        />
                    </div>

                    <div style={styles.allocationItem}>
                        <div style={styles.allocationHeader}>
                            <span>🔧 Tech Debt</span>
                            <span style={styles.allocationValue}>{taskAllocation.debt}</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="10"
                            value={taskAllocation.debt}
                            onChange={(e) => {
                                const val = parseInt(e.target.value);
                                const remaining = 10 - val;
                                const transPct = taskAllocation.transaction / (taskAllocation.transaction + taskAllocation.newFeature) || 0.5;
                                setTaskAllocation({
                                    transaction: Math.round(remaining * transPct),
                                    debt: val,
                                    newFeature: remaining - Math.round(remaining * transPct)
                                });
                            }}
                            style={styles.allocationSlider}
                        />
                    </div>

                    <div style={styles.allocationItem}>
                        <div style={styles.allocationHeader}>
                            <span>✨ New Feature</span>
                            <span style={styles.allocationValue}>{taskAllocation.newFeature}</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="10"
                            value={taskAllocation.newFeature}
                            onChange={(e) => {
                                const val = parseInt(e.target.value);
                                const remaining = 10 - val;
                                const transPct = taskAllocation.transaction / (taskAllocation.transaction + taskAllocation.debt) || 0.5;
                                setTaskAllocation({
                                    transaction: Math.round(remaining * transPct),
                                    debt: remaining - Math.round(remaining * transPct),
                                    newFeature: val
                                });
                            }}
                            style={styles.allocationSlider}
                        />
                    </div>
                </div>

                <div style={styles.justificationInput}>
                    <label style={styles.taskLabel}>💬 Your Justification to the CEO</label>
                    <p style={styles.taskHint}>Write 2-3 sentences explaining why you allocated points this way. Use business language, not technical jargon.</p>
                    <textarea
                        style={styles.taskTextarea}
                        placeholder="We're allocating X points to... because... The trade-off is..."
                        value={taskJustification}
                        onChange={(e) => setTaskJustification(e.target.value)}
                    />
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

                    <div style={styles.modelAllocation}>
                        <h4>Recommended Allocation</h4>
                        <div style={styles.recommendedGrid}>
                            <div style={styles.recommendedCard}>
                                <span style={styles.recommendedPoints}>4</span>
                                <span style={styles.recommendedLabel}>Transaction Improvements</span>
                            </div>
                            <div style={styles.recommendedCard}>
                                <span style={styles.recommendedPoints}>3</span>
                                <span style={styles.recommendedLabel}>Tech Debt</span>
                            </div>
                            <div style={styles.recommendedCard}>
                                <span style={styles.recommendedPoints}>3</span>
                                <span style={styles.recommendedLabel}>New Feature</span>
                            </div>
                        </div>
                    </div>

                    <div style={styles.modelJustification}>
                        <h4>🎯 Model Justification (CEO-Ready)</h4>
                        <blockquote style={styles.justificationQuote}>
                            "This sprint, we're prioritizing customer experience and long-term velocity. We're putting 4 points into transaction improvements, which will reduce support tickets by 30% — that's real cost savings.
                            <br /><br />
                            We're allocating 3 points to technical health. If we ignore this, next sprint's delivery will slow by 20%, which affects our Q4 roadmap.
                            <br /><br />
                            Finally, 3 points go to the new feature — enough to make meaningful progress and stay competitive. Full launch next sprint."
                        </blockquote>
                    </div>

                    <div style={styles.explanationSection}>
                        <h4>🧠 Why This Works</h4>
                        <ul>
                            <li><strong>Business language:</strong> "support tickets," "cost savings," "roadmap," "competitive"</li>
                            <li><strong>No jargon:</strong> Avoids "refactor," "service," "codebase"</li>
                            <li><strong>Trade-offs explicit:</strong> Shows what happens if debt is ignored</li>
                            <li><strong>Outcome-focused:</strong> Ties allocation to measurable results</li>
                        </ul>
                    </div>

                    <div style={styles.gradingNote}>
                        <h5>📝 Grading Criteria</h5>
                        <ul>
                            <li><strong>Full marks:</strong> Clear allocation + business-language justification + trade-off awareness</li>
                            <li><strong>Partial credit:</strong> Good allocation but technical language</li>
                            <li><strong>Weak:</strong> No justification or pure feature focus</li>
                        </ul>
                    </div>
                </section>
            )}
        </div>
    );

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2>🤝 Module 29: Developer Collaboration & Strategy</h2>
                <p>Tech Debt & Prioritization</p>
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

    twoColumnGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' },
    principalCard: { padding: '20px', background: '#e3f2fd', borderRadius: '8px', borderTop: '4px solid #1a237e' },
    interestCard: { padding: '20px', background: '#fff3e0', borderRadius: '8px', borderTop: '4px solid #ff9800' },

    transformBox: { display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', padding: '20px', background: '#fafafa', borderRadius: '8px' },
    transformBefore: { padding: '15px', background: '#ffebee', borderRadius: '8px', flex: '1 1 200px' },
    transformArrow: { fontSize: '2rem', color: '#4caf50' },
    transformAfter: { padding: '15px', background: '#e8f5e9', borderRadius: '8px', flex: '1 1 200px' },

    useCaseBox: { padding: '20px', background: '#fafafa', borderRadius: '8px', marginTop: '15px' },
    lessonBox: { padding: '15px', background: '#e3f2fd', borderRadius: '6px', marginTop: '15px' },
    qnaBox: { padding: '20px', background: '#f5f5f5', borderRadius: '8px', marginBottom: '15px' },

    growthGrid: { display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' },
    growthItem: { padding: '8px 15px', background: '#e8eaf6', borderRadius: '20px', fontSize: '0.9rem' },

    pillarGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '15px' },
    pillarCard: { padding: '15px', background: '#fafafa', borderRadius: '8px', border: '1px solid #e0e0e0' },
    useCaseTag: { padding: '8px', background: '#e3f2fd', borderRadius: '6px', fontSize: '0.85rem', marginTop: '10px', textAlign: 'center' },

    takeawayGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' },
    takeawayCard: { padding: '20px', background: '#f5f5f5', borderRadius: '8px', textAlign: 'center' },
    takeawayIcon: { fontSize: '2rem', display: 'block', marginBottom: '10px' },

    proceedBox: { padding: '25px', background: '#e8f5e9', borderRadius: '12px', textAlign: 'center', marginTop: '30px' },
    proceedBtn: { padding: '15px 30px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem', marginTop: '15px' },

    // Practice tab styles
    section: { marginBottom: '50px', padding: '25px', border: '1px solid #e0e0e0', borderRadius: '12px', background: '#fafafa' },

    calculatorGrid: { display: 'grid', gap: '20px', marginBottom: '20px' },
    inputGroup: { display: 'grid', gap: '8px' },
    valueDisplay: { fontWeight: 'bold', color: '#1a237e' },

    resultCard: { background: 'linear-gradient(135deg, #1a237e, #3949ab)', color: 'white', padding: '25px', borderRadius: '12px', textAlign: 'center' },
    resultLabel: { fontSize: '0.9rem', opacity: 0.9 },
    resultValue: { fontSize: '2.5rem', fontWeight: 'bold', margin: '10px 0' },
    resultContext: { fontSize: '0.85rem', opacity: 0.8 },

    strategySelector: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' },
    strategyBtn: { padding: '10px 20px', background: 'white', border: '1px solid #ddd', borderRadius: '8px', cursor: 'pointer' },
    strategyActive: { padding: '10px 20px', background: '#1a237e', color: 'white', border: '1px solid #1a237e', borderRadius: '8px', cursor: 'pointer' },

    strategyCard: { background: 'white', padding: '20px', borderRadius: '10px', border: '1px solid #ddd' },
    strategyDesc: { color: '#666', marginBottom: '20px' },
    prosConsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' },
    prosCard: { padding: '15px', background: '#e8f5e9', borderRadius: '8px' },
    consCard: { padding: '15px', background: '#ffebee', borderRadius: '8px' },

    allocationGrid: { display: 'grid', gap: '20px', marginBottom: '20px' },
    allocationItem: { background: 'white', padding: '15px', borderRadius: '8px', border: '1px solid #ddd' },
    allocationHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontWeight: 'bold' },
    allocationValue: { background: '#1a237e', color: 'white', padding: '4px 12px', borderRadius: '20px' },
    allocationSlider: { width: '100%' },
    allocationDesc: { fontSize: '0.85rem', color: '#666', marginTop: '8px' },

    justificationBox: { padding: '20px', background: '#e8f5e9', borderRadius: '8px' },

    // Task tab styles
    scenarioCard: { padding: '25px', background: '#f5f5f5', borderRadius: '12px', marginBottom: '20px' },
    leadershipBox: { padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '15px', borderLeft: '4px solid #ff9800' },
    optionsGrid: { display: 'grid', gap: '20px' },
    optionCard: { padding: '20px', background: '#fafafa', borderRadius: '12px', border: '1px solid #e0e0e0' },
    optionHeader: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' },
    optionIcon: { fontSize: '2rem' },
    optionMeta: { display: 'flex', gap: '15px', marginTop: '10px', flexWrap: 'wrap', fontSize: '0.85rem', color: '#666' },
    justificationInput: { marginTop: '20px' },
    taskLabel: { fontWeight: 'bold', fontSize: '1.1rem', color: '#1a237e', display: 'block', marginBottom: '5px' },
    taskHint: { color: '#666', fontSize: '0.9rem', marginBottom: '10px' },
    taskTextarea: { width: '100%', minHeight: '100px', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem', resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit' },
    button: { padding: '12px 24px', background: '#1a237e', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginTop: '20px' },
    modelAllocation: { padding: '20px', background: '#fafafa', borderRadius: '8px', marginBottom: '20px' },
    recommendedGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginTop: '15px' },
    recommendedCard: { padding: '20px', background: 'white', borderRadius: '8px', textAlign: 'center', border: '2px solid #1a237e' },
    recommendedPoints: { display: 'block', fontSize: '2rem', fontWeight: 'bold', color: '#1a237e' },
    recommendedLabel: { fontSize: '0.85rem', color: '#666' },
    modelJustification: { padding: '20px', background: '#e8f5e9', borderRadius: '8px', marginBottom: '20px' },
    justificationQuote: { margin: '15px 0 0 0', padding: '15px 20px', borderLeft: '4px solid #4caf50', fontStyle: 'italic', background: 'white', borderRadius: '0 8px 8px 0' },
    explanationSection: { padding: '20px', background: '#fafafa', borderRadius: '8px' },
    gradingNote: { padding: '15px', background: '#fff9c4', borderRadius: '8px', marginTop: '20px' }
};

export default DevCollaborationLesson;
