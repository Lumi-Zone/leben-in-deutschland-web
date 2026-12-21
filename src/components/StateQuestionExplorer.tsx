import { useEffect, useMemo, useState } from 'react';
import { getPath } from '../utils/navigation';
import { trackEvent } from '../utils/analytics';

interface StateQuestion {
    id: number;
    text: string;
    questionDe: string;
    answer: string;
    answerDe: string;
    imagePath: string | null;
}

interface Labels {
    answer: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    sortLabel: string;
    sortDefault: string;
    sortIdAsc: string;
    sortIdDesc: string;
    viewLabel: string;
    viewGrid: string;
    viewList: string;
    clearSearch: string;
    results: string;
    emptyTitle: string;
    emptySubtitle: string;
}

interface Props {
    lang: string;
    stateName: string;
    questions: StateQuestion[];
    labels: Labels;
}

export default function StateQuestionExplorer({ lang, stateName, questions, labels }: Props) {
    const [query, setQuery] = useState('');
    const [sortBy, setSortBy] = useState<'default' | 'id-asc' | 'id-desc'>('default');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [isQuerySynced, setIsQuerySynced] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const initialQuery = params.get('q') || '';
        const initialSort = params.get('sort');
        const initialView = params.get('view');

        setQuery(initialQuery);
        if (initialSort === 'id-asc' || initialSort === 'id-desc' || initialSort === 'default') {
            setSortBy(initialSort);
        }
        if (initialView === 'grid' || initialView === 'list') {
            setViewMode(initialView);
        }

        setIsQuerySynced(true);
    }, []);

    useEffect(() => {
        if (!isQuerySynced) return;

        const params = new URLSearchParams(window.location.search);
        if (query.trim()) params.set('q', query.trim());
        else params.delete('q');

        if (sortBy === 'default') params.delete('sort');
        else params.set('sort', sortBy);

        if (viewMode === 'grid') params.delete('view');
        else params.set('view', viewMode);

        const search = params.toString();
        const nextUrl = `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`;
        window.history.replaceState({}, '', nextUrl);
    }, [isQuerySynced, query, sortBy, viewMode]);

    const filteredQuestions = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();

        let result = questions.filter((question) => {
            if (!normalizedQuery) return true;
            const localized = question.text.toLowerCase();
            const german = question.questionDe.toLowerCase();
            return localized.includes(normalizedQuery) || german.includes(normalizedQuery);
        });

        if (sortBy === 'id-asc') {
            result = [...result].sort((a, b) => a.id - b.id);
        } else if (sortBy === 'id-desc') {
            result = [...result].sort((a, b) => b.id - a.id);
        }

        return result;
    }, [query, questions, sortBy]);

    const resultsText = labels.results
        .replace('{shown}', String(filteredQuestions.length))
        .replace('{total}', String(questions.length));

    const handleSortChange = (value: 'default' | 'id-asc' | 'id-desc') => {
        setSortBy(value);
        trackEvent('state-filter-changed', {
            lang,
            state: stateName,
            filter: 'sort',
            value,
        });
    };

    const handleViewModeChange = (value: 'grid' | 'list') => {
        setViewMode(value);
        trackEvent('state-filter-changed', {
            lang,
            state: stateName,
            filter: 'view',
            value,
        });
    };

    const handleClearFilters = () => {
        trackEvent('state-filters-cleared', {
            lang,
            state: stateName,
            had_query: Boolean(query.trim()),
            sort: sortBy,
            view: viewMode,
        });
        setQuery('');
        setSortBy('default');
        setViewMode('grid');
    };

    const trackQuestionOpen = (questionId: number) => {
        trackEvent('state-question-opened', {
            lang,
            state: stateName,
            question_id: questionId,
            view: viewMode,
        });
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="premium-panel p-4 md:p-5 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto] gap-3">
                    <label className="relative block">
                        <span className="sr-only">{labels.searchAriaLabel}</span>
                        <svg
                            className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z"
                            />
                        </svg>
                        <input
                            type="search"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder={labels.searchPlaceholder}
                            aria-label={labels.searchAriaLabel}
                            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
                        />
                    </label>

                    <label className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="whitespace-nowrap font-medium">{labels.sortLabel}</span>
                        <select
                            value={sortBy}
                            onChange={(event) =>
                                handleSortChange(event.target.value as 'default' | 'id-asc' | 'id-desc')
                            }
                            className="rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
                        >
                            <option value="default">{labels.sortDefault}</option>
                            <option value="id-asc">{labels.sortIdAsc}</option>
                            <option value="id-desc">{labels.sortIdDesc}</option>
                        </select>
                    </label>

                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="whitespace-nowrap font-medium">{labels.viewLabel}</span>
                        <div className="inline-flex rounded-xl border border-gray-200 bg-white p-1">
                            <button
                                type="button"
                                onClick={() => handleViewModeChange('grid')}
                                aria-pressed={viewMode === 'grid'}
                                className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                                    viewMode === 'grid'
                                        ? 'bg-blue-50 text-blue-700'
                                        : 'text-gray-600 hover:bg-gray-50'
                                }`}
                            >
                                {labels.viewGrid}
                            </button>
                            <button
                                type="button"
                                onClick={() => handleViewModeChange('list')}
                                aria-pressed={viewMode === 'list'}
                                className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                                    viewMode === 'list'
                                        ? 'bg-blue-50 text-blue-700'
                                        : 'text-gray-600 hover:bg-gray-50'
                                }`}
                            >
                                {labels.viewList}
                            </button>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleClearFilters}
                        className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                        {labels.clearSearch}
                    </button>
                </div>

                <div className="mt-3 text-sm text-gray-600">
                    {resultsText}
                    <span className="ml-2 text-gray-400">•</span>
                    <span className="ml-2 text-gray-500">{stateName}</span>
                </div>
            </div>

            {filteredQuestions.length === 0 ? (
                <div className="empty-state p-10">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{labels.emptyTitle}</h3>
                    <p className="text-gray-600">{labels.emptySubtitle}</p>
                </div>
            ) : (
                <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-3'}>
                    {filteredQuestions.map((question) => (
                        <article key={question.id} id={`frage-${question.id}`}
                            className="premium-panel-soft flex min-w-0 scroll-mt-24 flex-col p-5 hover:border-blue-400">
                            <a
                                href={getPath(`${lang}/frage/${question.id}`)}
                                onClick={() => trackQuestionOpen(question.id)}
                                className="group block flex-1 pb-4"
                            >
                                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                    <bdi dir="ltr" className="rounded-md bg-blue-50 px-2.5 py-1 text-sm font-semibold text-blue-700">
                                        #{question.id}
                                    </bdi>
                                    <span lang="de" className="rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-600">
                                        {stateName}
                                    </span>
                                </div>
                                <h2 className="font-semibold leading-relaxed text-gray-900 group-hover:text-blue-700 group-hover:underline">
                                    {question.text} ↗
                                </h2>
                                {lang !== 'de' && <p lang="de" dir="ltr" className="mt-2 text-sm text-slate-600">{question.questionDe}</p>}
                                {question.imagePath && (
                                    <img src={getPath(question.imagePath)} alt={question.text} loading="lazy"
                                        className="mx-auto mt-3 h-44 w-full object-contain" />
                                )}
                            </a>
                            <details data-state-answer={question.id} className="border-t border-slate-200">
                                <summary className="cursor-pointer pt-3 font-semibold text-emerald-900">{labels.answer}</summary>
                                <p className="mt-2 font-semibold">{question.answer}</p>
                                {question.answer !== question.answerDe && (
                                    <p lang="de" dir="ltr" className="mt-1 text-sm text-slate-600">{question.answerDe}</p>
                                )}
                            </details>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
