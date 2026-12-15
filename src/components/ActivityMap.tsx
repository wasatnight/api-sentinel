import { t, getLocale, localizeMessage } from '../lib/i18n';
import { useState, type KeyboardEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Activity, ArrowUpRight } from 'lucide-react';
import { request } from '../hooks/useWorkspace';

type Cell = { time: string; status: string; samples: number };
type ActivityData = {
    rows: { id: string; name: string; cells: Cell[] }[];
    total_services: number;
};

const states: Record<string, [string, string]> = {
    healthy: ['healthy', 'Healthy'],
    degraded: ['warning', 'Degraded'],
    down: ['danger', 'Down'],
    unknown: ['unknown', 'No data']
};
const hour = (cell: Cell) => new Date(cell.time).toLocaleTimeString(getLocale(), {hour: '2-digit', hour12: false});

export function ActivityMap({ onService }: { onService: (id: string) => void }) {
    const query = useQuery({
        queryKey: ['activity'],
        queryFn: ({ signal }) => request<ActivityData>('/activity', 'GET', undefined, signal),
        retry: false,
        refetchInterval: 10000
    });
    const [activeHour, setActiveHour] = useState<Record<string, number>>({});
    function moveHour(event: KeyboardEvent<HTMLButtonElement>, id: string, index: number, count: number) {
        const moves = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: count - 1};
        if (!Object.hasOwn(moves, event.key)) return;
        event.preventDefault();
        const next = Math.min(count - 1, Math.max(0, moves[event.key as keyof typeof moves]));
        const cell = event.currentTarget.parentElement?.children.item(next);
        if (cell instanceof HTMLButtonElement) {
            setActiveHour(previous => ({...previous, [id]: next}));
            cell.focus();
        }
    }
    const rows = query.data?.rows ?? [];
    const hours = rows[0]?.cells ?? [];
    return <section className="panel spectrum-panel">
        <header className="panel-head">
            <div><h2>{t('Activity spectrum')}</h2><p>{t('Last 24 hours · one point per hour')}</p></div>
            <div className="spectrum-legend">
                {Object.values(states).map(([tone, label]) =>
                    <span key={tone}><i className={'heat ' + tone}/>{t(label)}</span>)}
            </div>
        </header>
        {query.isPending ? <p className="empty" role="status">{t('Loading activity…')}</p>
            : query.error ? <div className="empty error" role="alert">
                <p>{localizeMessage(query.error.message)}</p>
                <button className="secondary" onClick={() => query.refetch()}>{t('Retry')}</button>
            </div>
            : rows.length === 0 ? <div className="empty"><Activity size={24}/><p>{t('Add services to view their activity.')}</p></div>
            : <div className="spectrum-scroll" tabIndex={0} role="region" aria-label={t('Activity by hour')}>
                <div className="spectrum-grid">
                    <div className="spectrum-row spectrum-axis"><span>{t('Service')}</span><div>
                        {hours.map((cell, index) => <span key={cell.time}>{index % 4 === 0 ? hour(cell) : ''}</span>)}
                    </div></div>
                    {rows.map(row => <div className="spectrum-row" key={row.id}>
                        <button className="spectrum-service" onClick={() => onService(row.id)} title={row.name}>{row.name}<ArrowUpRight size={13}/></button>
                        <div>{row.cells.map((cell, index) => {
                            const [tone, label] = states[cell.status] ?? states.unknown;
                            const description = [row.name, new Date(cell.time).toLocaleString(getLocale()), t(tone === 'unknown' && cell.samples ? 'Unclassified' : label), cell.samples + t(' samples')].join(', ');
                            return <button key={cell.time} className="spectrum-cell" tabIndex={index === (activeHour[row.id] ?? 0) ? 0 : -1} onKeyDown={event => moveHour(event, row.id, index, row.cells.length)} title={description} aria-label={description} onClick={() => onService(row.id)}><i className={'heat ' + tone}/></button>;
                        })}</div>
                    </div>)}
                </div>
            </div>}
        {(query.data?.total_services ?? 0) > 8 && <p className="analytics-note">{t('Showing the first 8 services by name.')}</p>}
    </section>;
}
