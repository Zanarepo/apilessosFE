import React, { useState, useEffect } from 'react';
import PmInsight from './PmInsight';

const ApiVersioningLesson = () => {
    const [activeTab, setActiveTab] = useState('learn');
    const [version, setVersion] = useState('v1');
    const [endpoint, setEndpoint] = useState('register');
    const [method, setMethod] = useState('POST');
    const [requestTab, setRequestTab] = useState('body');
    const [requestBody, setRequestBody] = useState('');
    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);
    const [responseTime, setResponseTime] = useState(null);
    const [fullUrl, setFullUrl] = useState(`https://apilessons.vercel.app/api/v1/ride-hailing//register`);


    const endpoints = {
        v1: [
            { id: 'register', name: 'Register User', method: 'POST', body: { email: "user@example.com", password: "password123", full_name: "John Doe" } },
            { id: 'login', name: 'Login', method: 'POST', body: { email: "user@example.com", password: "password123" } },
            { id: 'forgot-password', name: 'Forgot Password', method: 'POST', body: { email: "user@example.com" } },
            { id: 'reset-password', name: 'Reset Password', method: 'POST', body: { email: "user@example.com", newPassword: "newpassword456" } },
        ],
        v2: [
            { id: 'register', name: 'Register User (v2)', method: 'POST', body: { email: "user@example.com", password: "password123", full_name: "John Doe", phone_number: "+1234567890" } },
            { id: 'login', name: 'Login (v2)', method: 'POST', body: { email: "user@example.com", password: "password123" } },
        ]
    };

    useEffect(() => {
        const defaultEp = endpoints[version].find(e => e.id === endpoint);
        if (defaultEp) {
            setRequestBody(JSON.stringify(defaultEp.body, null, 2));
        }
        setFullUrl(`https://apilessons.vercel.app/api/${version}/ride-hailing/${endpoint}`);
    }, [version, endpoint]);

    const handleSend = async () => {
        setLoading(true);
        const start = performance.now();
        try {
            const res = await fetch(fullUrl, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: method !== 'GET' ? requestBody : undefined
            });

            const data = await res.json();
            const end = performance.now();
            setResponseTime(Math.round(end - start));
            setResponse({
                status: res.status,
                statusText: res.statusText,
                headers: Object.fromEntries(res.headers.entries()),
                body: data
            });
        } catch (error) {
            setResponse({ error: "Could not connect to server. Ensure backend is running." });
        } finally {
            setLoading(false);
        }
    };

    const renderPostmanUI = () => (
        <div style={styles.postmanContainer}>
            {/* Sidebar */}
            <div style={styles.sidebar}>
                <div style={styles.sidebarHeader}>COLLECTIONS</div>
                {['v1', 'v2'].map(v => (
                    <div key={v}>
                        <div style={styles.versionHeader}>📦 Ride-Hailing API {v.toUpperCase()}</div>
                        {endpoints[v].map(ep => (
                            <div
                                key={`${v}-${ep.id}`}
                                style={{
                                    ...styles.endpointItem,
                                    backgroundColor: (version === v && endpoint === ep.id) ? '#e8f0fe' : 'transparent',
                                    color: (version === v && endpoint === ep.id) ? '#1a73e8' : '#333',
                                    fontWeight: (version === v && endpoint === ep.id) ? 'bold' : 'normal'
                                }}
                                onClick={() => { setVersion(v); setEndpoint(ep.id); setMethod(ep.method); }}
                            >
                                <span style={{ ...styles.methodBadge, color: ep.method === 'POST' ? '#f5a623' : '#4caf50' }}>{ep.method}</span>
                                {ep.name}
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            {/* Main Editor */}
            <div style={styles.editorMain}>
                {/* URL Bar */}
                <div style={styles.urlBar}>
                    <div style={styles.methodSelect}>{method}</div>
                    <input
                        style={styles.urlInput}
                        value={fullUrl}
                        onChange={(e) => setFullUrl(e.target.value)}
                        spellCheck="false"
                    />
                    <button style={styles.sendBtn} onClick={handleSend} disabled={loading}>
                        {loading ? 'Sending...' : 'Send'}
                    </button>
                </div>

                {/* Request Tabs */}
                <div style={styles.requestTabs}>
                    {['Params', 'Auth', 'Headers', 'Body'].map(t => (
                        <div
                            key={t}
                            style={{
                                ...styles.tabItem,
                                borderBottom: requestTab === t.toLowerCase() ? '2px solid #ff6c37' : 'none',
                                color: requestTab === t.toLowerCase() ? '#000' : '#444',
                                fontWeight: requestTab === t.toLowerCase() ? 'bold' : 'normal'
                            }}
                            onClick={() => setRequestTab(t.toLowerCase())}
                        >
                            {t}
                        </div>
                    ))}
                </div>

                <div style={styles.tabContentArea}>
                    {requestTab === 'body' && (
                        <div style={styles.bodyEditor}>
                            <div style={styles.bodyHeader}>JSON</div>
                            <textarea
                                style={styles.textarea}
                                value={requestBody}
                                onChange={(e) => setRequestBody(e.target.value)}
                            />
                        </div>
                    )}
                    {requestTab !== 'body' && (
                        <div style={styles.placeholderTab}>
                            <p>This tab is for demonstration. Use the <strong>Body</strong> tab to edit the JSON request.</p>
                        </div>
                    )}
                </div>

                {/* Response Section */}
                <div style={styles.responseSection}>
                    <div style={styles.responseHeader}>
                        <span>Response</span>
                        {response && (
                            <div style={styles.statusMeta}>
                                <span style={{ color: response.status < 300 ? '#4caf50' : '#f44336' }}>
                                    Status: <strong>{response.status} {response.statusText}</strong>
                                </span>
                                <span>Time: <strong style={{ color: '#4caf50' }}>{responseTime} ms</strong></span>
                            </div>
                        )}
                    </div>

                    <div style={styles.responseBody}>
                        {response ? (
                            <pre style={styles.pre}>
                                {JSON.stringify(response.body || response.error, null, 2)}
                            </pre>
                        ) : (
                            <div style={styles.emptyResponse}>
                                <img src="https://voyager.postman.com/illustration/empty-state-response-illustration.svg" alt="empty" style={{ width: '150px', marginBottom: '20px', opacity: 0.5 }} />
                                <p>Enter the URL and click Send to get a response</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );

    const renderLearnContent = () => (
        <div style={styles.learnContent}>
            <h3>📖 API Documentation & Testing Basics</h3>
            <p>Before writing code, product managers and engineers use tools like <strong>Postman</strong> to test and document API endpoints.</p>

            <div style={styles.cardGrid}>
                <div style={styles.infoCard}>
                    <h4>📍 Endpoints & Methods</h4>
                    <p>An endpoint is a URL where your API can be accessed. Methods define the action:</p>
                    <ul>
                        <li><strong>POST:</strong> Create/Submit data (e.g., Register)</li>
                        <li><strong>GET:</strong> Retrieve data</li>
                        <li><strong>PUT/PATCH:</strong> Update data</li>
                        <li><strong>DELETE:</strong> Remove data</li>
                    </ul>
                </div>
                <div style={styles.infoCard}>
                    <h4>📦 Request Body (JSON)</h4>
                    <p>Most modern APIs use JSON to send data. It's a key-value format that's easy for both humans and machines to read.</p>
                </div>
            </div>

            <div style={styles.tipBox}>
                <strong>💡 Tip for PMs:</strong> When reviewing a new feature, ask for the "Collection" (Postman file). This lets you test the API yourself without waiting for the frontend UI to be ready.
            </div>
        </div>
    );

    return (
        <div style={styles.mainWrapper}>
            <div style={styles.lessonHeader}>
                <h2>🧪 Module 31: API Testing Playground</h2>
                <div style={styles.lessonTabBar}>
                    <button style={activeTab === 'learn' ? styles.lessonTabActive : styles.lessonTab} onClick={() => setActiveTab('learn')}>📖 Learn</button>
                    <button style={activeTab === 'playground' ? styles.lessonTabActive : styles.lessonTab} onClick={() => setActiveTab('playground')}>🎮 Postman Playground</button>
                    <button style={activeTab === 'task' ? styles.lessonTabActive : styles.lessonTab} onClick={() => setActiveTab('task')}>📝 Capstone Task</button>
                </div>
            </div>

            <div style={styles.contentContainer}>
                {activeTab === 'learn' && renderLearnContent()}
                {activeTab === 'playground' && (
                    <div style={{ height: '600px' }}>
                        {renderPostmanUI()}
                    </div>
                )}
                {activeTab === 'task' && (
                    <div style={styles.taskArea}>
                        <h3>📝 Task: Experience a Breaking Change</h3>
                        <p>Go to the <strong>Postman Playground</strong> and perform the following:</p>
                        <ol>
                            <li>Select <strong>Register User</strong> under <strong>v1</strong> and click Send. (Should succeed)</li>
                            <li>Select <strong>Register User (v2)</strong> under <strong>v2</strong>.</li>
                            <li>Try to click Send **without** adding a "phone_number" to the JSON body.</li>
                            <li>Observe the 400 error. This is a <strong>Breaking Change</strong>.</li>
                        </ol>
                        <PmInsight
                            title="Versioning is Insurance"
                            description="Imagine if we updated the registration to require phone numbers and didn't version it. Every mobile app in the world would stop working instantly for new users!"
                            tradeOffs={[
                                "v1 remains stable for legacy users.",
                                "v2 introduces new business requirements (compliance).",
                                "API versioning allows for graceful migration."
                            ]}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

const styles = {
    mainWrapper: { display: 'flex', flexDirection: 'column', fontFamily: 'Inter, system-ui, sans-serif', color: '#333' },
    lessonHeader: { padding: '20px', borderBottom: '1px solid #ddd', backgroundColor: '#fff', borderRadius: '8px 8px 0 0' },
    lessonTabBar: { display: 'flex', gap: '10px', marginTop: '15px' },
    lessonTab: { padding: '8px 16px', border: '1px solid #ccc', background: '#f5f5f5', borderRadius: '20px', cursor: 'pointer', transition: '0.2s', color: '#000', fontWeight: 'bold' },
    lessonTabActive: { padding: '8px 16px', border: '1px solid #1a237e', background: '#1a237e', color: '#fff', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold' },
    contentContainer: { flex: 1, overflow: 'hidden', padding: '20px' },

    // Postman UI
    postmanContainer: { display: 'flex', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', height: '100%', backgroundColor: '#fff' },
    sidebar: { width: '250px', borderRight: '1px solid #ddd', backgroundColor: '#f9f9f9', overflowY: 'auto', padding: '15px' },
    sidebarHeader: { fontSize: '0.75rem', fontWeight: 'bold', color: '#212121', marginBottom: '15px', letterSpacing: '0.05em' },
    versionHeader: { fontSize: '0.85rem', fontWeight: 'bold', color: '#000', marginTop: '20px', marginBottom: '10px' },
    endpointItem: { padding: '8px 10px', fontSize: '0.85rem', cursor: 'pointer', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', color: '#333' },
    methodBadge: { fontWeight: 'bold', fontSize: '0.7rem' },

    editorMain: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' },
    urlBar: { padding: '15px', borderBottom: '1px solid #ddd', display: 'flex', gap: '10px', alignItems: 'center' },
    methodSelect: { padding: '8px 15px', border: '1px solid #ddd', borderRadius: '4px', fontWeight: 'bold', color: '#f5a623', backgroundColor: '#fff' },
    urlInput: { flex: 1, padding: '8px 12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.9rem', backgroundColor: '#fff', color: '#1a73e8', fontWeight: 'bold' },

    sendBtn: { padding: '8px 25px', backgroundColor: '#0970e6', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' },

    requestTabs: { display: 'flex', borderBottom: '1px solid #ddd', padding: '0 15px' },
    tabItem: { padding: '12px 15px', fontSize: '0.85rem', cursor: 'pointer', marginRight: '10px' },
    tabContentArea: { flex: 1, padding: '15px', minHeight: '200px', borderBottom: '1px solid #ddd', display: 'flex', flexDirection: 'column' },
    bodyEditor: { flex: 1, display: 'flex', flexDirection: 'column' },
    bodyHeader: { fontSize: '0.75rem', fontWeight: 'bold', color: '#666', marginBottom: '10px' },
    textarea: { flex: 1, padding: '15px', fontFamily: 'monospace', fontSize: '0.9rem', border: '1px solid #ddd', borderRadius: '4px', resize: 'none', backgroundColor: '#fafafa' },
    placeholderTab: { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#999' },

    responseSection: { height: '300px', display: 'flex', flexDirection: 'column', backgroundColor: '#fff' },
    responseHeader: { padding: '10px 15px', borderBottom: '1px solid #ddd', fontSize: '0.85rem', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    statusMeta: { display: 'flex', gap: '15px', fontWeight: 'normal', color: '#666' },
    responseBody: { flex: 1, overflowY: 'auto', padding: '15px', backgroundColor: '#fff' },
    pre: { margin: 0, fontSize: '0.85rem', color: '#2e7d32', whiteSpace: 'pre-wrap' },
    emptyResponse: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#999', fontSize: '0.9rem' },

    // Learn Tab
    learnContent: { padding: '20px', lineHeight: '1.6' },
    cardGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' },
    infoCard: { padding: '20px', border: '1px solid #eee', borderRadius: '12px', backgroundColor: '#fcfcfc' },
    tipBox: { marginTop: '30px', padding: '15px', backgroundColor: '#fff9c4', borderLeft: '5px solid #fbc02d', borderRadius: '4px' },
    taskArea: { padding: '20px' }
};

export default ApiVersioningLesson;
