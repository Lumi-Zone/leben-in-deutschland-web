import { useEffect, useMemo, useState } from 'react';
import { getPath } from '../utils/navigation';
import { readLearningProgress, type LearningProgress } from '../utils/learningProgress';
import { trackEvent } from '../utils/analytics';

interface Labels {
    title: string;
    subtitle: string;
    continueCta: string;
    startCta: string;
    solvedLabel: string;
    lastLabel: string;
}

interface Props {
    lang: string;
    totalQuestions: number;
    labels: Labels;
}

const defaultProgress: LearningProgress = {
    answeredIds: [],
    lastQuestionId: null,
    updatedAt: 0,
};

export default function ContinueLearningCard({ lang, totalQuestions, labels }: Props) {
    const [progress, setProgress] = useState<LearningProgress>(defaultProgress);

    useEffect(() => {
        setProgress(readLearningProgress());
    }, []);

    const solvedCount = Math.min(progress.answeredIds.length, totalQuestions);
    const progressPercent = useMemo(() => {
        if (!totalQuestions) return 0;
        return Math.min(100, Math.round((solvedCount / totalQuestions) * 100));
    }, [solvedCount, totalQuestions]);

    const continueHref = getPath(`${lang}/frage/${progress.lastQuestionId}`);
    const startHref = getPath(`${lang}/frage/1`);

    // First-time visitors have nothing to continue; the hero already offers the start.
    if (!progress.lastQuestionId) return null;

    return (
        <section>
            <div className="container mx-auto px-4">
                <div className="max-w-5xl mx-auto premium-panel p-6 md:p-8">
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                        <div className="max-w-2xl">
                            <span className="chip mb-4">
                                {labels.title}
                            </span>
                            <h2 className="section-heading mb-2">
                                {labels.subtitle}
                            </h2>
                            <p className="text-sm text-slate-600 mb-5">
                                {labels.solvedLabel}: <strong>{solvedCount}</strong> / {totalQuestions}
                            </p>

                            <div className="ui-progress-track mb-3">
                                <div
                                    className="ui-progress-fill transition-all"
                                    style={{ width: `${progressPercent}%` }}
                                />
                            </div>
                            <div className="text-sm text-slate-600">
                                {labels.lastLabel}: <strong>#{progress.lastQuestionId}</strong>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <a
                                href={continueHref}
                                onClick={() =>
                                    trackEvent('continue-learning-click', {
                                        lang,
                                        has_progress: true,
                                        target_question_id: progress.lastQuestionId,
                                    })
                                }
                                className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors shadow-sm"
                            >
                                {labels.continueCta}
                            </a>
                            <a
                                href={startHref}
                                onClick={() =>
                                    trackEvent('start-learning-click', {
                                        lang,
                                        target_question_id: 1,
                                    })
                                }
                                className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-blue-200 text-blue-700 bg-white hover:bg-blue-50 font-semibold transition-colors"
                            >
                                {labels.startCta}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
