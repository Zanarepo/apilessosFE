
import React from 'react';

const modules = [
    { id: 26, title: 'Module 26: Technical Fluency', desc: 'PM as Translator' },
    { id: 27, title: 'Module 27: System Architecture', desc: 'The Request Lifecycle' },
    { id: 28, title: 'Module 28: Technical Docs', desc: 'Happy vs Unhappy Paths' },
    { id: 29, title: 'Module 29: Dev Collaboration', desc: 'Handling Tech Debt' },
    { id: 30, title: 'Module 30: API Testing & GitHub', desc: 'Validation & Delivery' },
    { id: 31, title: 'Module 31: API Versioning & Auth', desc: 'Breaking Changes & Security' },
    { id: 34, title: 'Module 34: Product Discovery', desc: 'Finding the Right Problem' },
    { id: 35, title: 'Module 35: Analytical Skills', desc: 'Data-Driven PM' },
    { id: 36, title: 'Module 36: Product Strategy', desc: 'Prioritization & Roadmaps' },
    { id: 37, title: 'Module 37: Product Execution', desc: 'From Idea to Live' },
    { id: 38, title: 'Module 38: Stakeholder Management', desc: 'Leading through Influence' },
];


const CourseOutline = ({ onSelectModule }) => {
    return (
        <div style={styles.container}>
            <h2>🎓 Technical Product Management Curriculum</h2>
            <p>Select a module to begin your "Living Lab" exercises.</p>

            <div style={styles.grid}>
                {modules.map((mod) => (
                    <div key={mod.id} style={styles.card} onClick={() => onSelectModule(mod.id)}>
                        <div style={styles.badge}>Module {mod.id}</div>
                        <h3>{mod.title}</h3>
                        <p>{mod.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles = {
    container: {
        padding: '2rem',
        maxWidth: '1000px',
        margin: '0 auto',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.5rem',
        marginTop: '2rem',
    },
    card: {
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '1.5rem',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        backgroundColor: 'white',
        color: '#333',
        ':hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        }
    },
    badge: {
        display: 'inline-block',
        padding: '4px 8px',
        backgroundColor: '#e3f2fd',
        color: '#1565c0',
        borderRadius: '4px',
        fontSize: '0.8rem',
        marginBottom: '0.5rem',
        fontWeight: 'bold',
    }
};

export default CourseOutline;
