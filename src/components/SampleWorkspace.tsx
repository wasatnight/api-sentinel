import { t } from '../lib/i18n';
import { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

const fixtures = [
    { name: 'Catalog API', results: [[200, 92], [200, 104], [200, 86]] },
    { name: 'Payments API', results: [[503, 310], [200, 420], [200, 137]] },
    { name: 'Notifications API', results: [[200, 118], [200, 103], [200, 111]] }
];

export function SampleWorkspace() {
    const [selected, setSelected] = useState(1);
    const [counts, setCounts] = useState([0, 0, 0]);
    const service = fixtures[selected];
    const current = counts[selected] % service.results.length;
    const [code, latency] = service.results[current];
    const status = code >= 500 ? 'Down' : latency >= 400 ? 'Degraded' : 'Healthy';
    const tone = code >= 500 ? 'danger' : latency >= 400 ? 'warning' : 'healthy';
    return <div className="sample-content">
        <p>{t('Fictional services and results. This exercise runs in your browser.')}</p>
        <label>{t('Service')}
            <select value={selected} onChange={event => setSelected(Number(event.target.value))}>
                {fixtures.map(({ name }, index) => <option key={name} value={index}>{name}</option>)}
            </select>
        </label>
        <div className="sample-result" role="status">
            <span className={'status ' + tone}><i className="dot"/>{t(status)}</span>
            <strong>{t('Simulated HTTP {code}', {code})}</strong>
            <span>{latency} ms</span>
        </div>
        <div className="sample-strip" aria-hidden="true">
            {Array.from({length: 24}, (_, i) => {
                const [sampleCode, sampleLatency] = service.results[Math.floor(i / 8)];
                const mark = i > 7 + current * 8 ? 'unknown' : sampleCode >= 500 ? 'danger' : sampleLatency >= 400 ? 'warning' : 'healthy';
                return <span key={i} className={'heat ' + mark}/>;
            })}
        </div>
        <div className="heading-actions">
            <button className="primary" onClick={() => setCounts(previous => previous.map((n, index) => index === selected ? n + 1 : n))}><Play size={16}/>{t('Run sample check')}</button>
            <button className="secondary" onClick={() => { setCounts([0, 0, 0]); setSelected(1); }}><RotateCcw size={16}/>{t('Reset sample')}</button>
        </div>
    </div>;
}
