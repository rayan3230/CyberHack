import React, { useState, useEffect } from 'react';
import { Mail, Shield, AlertCircle, Eye, EyeOff, Lock, User, FileText, CheckCircle } from 'lucide-react';

const PhishingSimulation = () => {
    const [selectedEmail, setSelectedEmail] = useState(null);
    const [view, setView] = useState('inbox'); // 'inbox', 'read'
    const [analyzed, setAnalyzed] = useState(false);
    
    const emails = [
        {
            id: 1,
            from: "IT-Security Support <security-noreply@apex-corp-support.net>",
            subject: "URGENT: Password Expiry Notification",
            body: `Dear Employee,\n\nYour corporate account password expires in 2 hours. To maintain access to the internal network, you must verify your identity immediately.\n\nPlease click the secure link below to reset your password:\nhttps://auth.apex-corp-internal.com/verify?id=8829\n\nFailure to comply will result in an automatic account lockout.\n\nRegards,\nApex IT Support`,
            isPhish: true,
            tells: [
                "Sender domain is 'apex-corp-support.net' instead of 'apex-corp.internal'.",
                "Creates a false sense of urgency ('expires in 2 hours').",
                "Link leads to a non-standard domain (.com instead of internal network)."
            ]
        },
        {
            id: 2,
            from: "HR Department <hr@apex-corp.internal>",
            subject: "Monthly Benefits Statement",
            body: `Hi Team,\n\nPlease find your benefits statement for this month attached in the HR portal.\n\nBest,\nSarah Jenkins`,
            isPhish: false,
            tells: []
        }
    ];

    const reportEmail = () => {
        if (selectedEmail.isPhish) {
            alert("Correct! You identified the phishing attempt. FLAG: SHADOW_FLAG{HUM4N_F1R3W4LL_PRO}");
            localStorage.setItem('room_09_step', 'completed');
        } else {
            alert("This was a legitimate email. Be careful not to block real corporate communication.");
        }
    };

    return (
        <div className="mail-container">
            <div className="mail-header">
                <Mail size={18} />
                <span>Apex Outlook Web Portal</span>
            </div>
            
            <div className="mail-body">
                {view === 'inbox' ? (
                    <div className="inbox-view">
                        <div className="inbox-title">Inbox (Primary)</div>
                        <div className="email-list">
                            {emails.map(email => (
                                <div key={email.id} className="email-row" onClick={() => { setSelectedEmail(email); setView('read'); setAnalyzed(false); }}>
                                    <div className="sender-circle">{email.from[0]}</div>
                                    <div className="email-summary">
                                        <div className="email-from">{email.from}</div>
                                        <div className="email-subj">{email.subject}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="read-view">
                        <button className="back-btn" onClick={() => setView('inbox')}>← Back to Inbox</button>
                        <div className="email-full">
                            <div className="email-header-info">
                                <h3>{selectedEmail.subject}</h3>
                                <div className="detail-row"><span>From:</span> <strong>{selectedEmail.from}</strong></div>
                                <div className="detail-row"><span>To:</span> Me (Employee 8829)</div>
                            </div>
                            
                            <div className="email-content">
                                {selectedEmail.body.split('\n').map((line, i) => <p key={i}>{line}</p>)}
                            </div>

                            <div className="email-actions">
                                <button className="analyze-btn" onClick={() => setAnalyzed(!analyzed)}>
                                    {analyzed ? <EyeOff size={16}/> : <Eye size={16}/>} 
                                    {analyzed ? "Hide Insights" : "Analyze Metadata"}
                                </button>
                                <button className="report-btn" onClick={reportEmail}>
                                    <Shield size={16}/> Report Phishing
                                </button>
                            </div>

                            {analyzed && selectedEmail.isPhish && (
                                <div className="analysis-box">
                                    <h4><AlertCircle size={14}/> Security Analysis</h4>
                                    <ul>
                                        {selectedEmail.tells.map((tell, i) => <li key={i}>{tell}</li>)}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            <style>{`
                .mail-container {
                    background: #fdfdfd;
                    color: #333;
                    border-radius: 8px;
                    overflow: hidden;
                    height: 550px;
                    display: flex;
                    flex-direction: column;
                    border: 1px solid #e0e0e0;
                    font-family: 'Segoe UI', sans-serif;
                }
                .mail-header {
                    background: #0078d4;
                    color: white;
                    padding: 12px 15px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    font-weight: 500;
                }
                .mail-body { flex: 1; overflow-y: auto; }
                
                .inbox-view { padding: 0; }
                .inbox-title { padding: 15px; font-weight: 600; color: #666; font-size: 14px; border-bottom: 1px solid #eee; }
                
                .email-list { display: flex; flex-direction: column; }
                .email-row {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    padding: 15px;
                    border-bottom: 1px solid #f0f0f0;
                    cursor: pointer;
                    transition: background 0.1s;
                }
                .email-row:hover { background: #f3f9ff; }
                .sender-circle {
                    width: 40px;
                    height: 40px;
                    background: #e1dfdd;
                    color: #323130;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                }
                .email-summary { flex: 1; }
                .email-from { font-size: 14px; font-weight: 600; color: #323130; margin-bottom: 2px; }
                .email-subj { font-size: 13px; color: #605e5c; }
                
                .read-view { padding: 20px; }
                .back-btn { border: none; background: none; color: #0078d4; cursor: pointer; margin-bottom: 20px; font-size: 14px; }
                .email-header-info { border-bottom: 1px solid #eee; padding-bottom: 15px; margin-bottom: 20px; }
                .email-header-info h3 { margin-bottom: 12px; font-size: 18px; }
                .detail-row { font-size: 13px; margin-bottom: 5px; color: #666; }
                .detail-row strong { color: #333; }
                
                .email-content { font-size: 14px; line-height: 1.6; color: #333; margin-bottom: 30px; }
                
                .email-actions { display: flex; gap: 10px; margin-bottom: 20px; }
                .analyze-btn, .report-btn {
                    padding: 8px 16px;
                    border-radius: 4px;
                    font-size: 13px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-weight: 500;
                    border: 1px solid #ddd;
                }
                .analyze-btn { background: white; color: #333; }
                .report-btn { background: #d32f2f; color: white; border-color: #d32f2f; }
                
                .analysis-box {
                    background: #fff8e1;
                    border: 1px solid #ffe082;
                    padding: 15px;
                    border-radius: 6px;
                }
                .analysis-box h4 { margin-top: 0; font-size: 14px; color: #795548; display: flex; align-items: center; gap: 6px; }
                .analysis-box ul { margin: 10px 0 0 0; padding-left: 20px; font-size: 13px; color: #5d4037; }
                .analysis-box li { margin-bottom: 5px; }
            `}</style>
        </div>
    );
};

export default PhishingSimulation;
