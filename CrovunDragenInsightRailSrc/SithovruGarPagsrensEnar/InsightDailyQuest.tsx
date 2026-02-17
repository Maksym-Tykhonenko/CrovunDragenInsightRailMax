import React, { useEffect, useState, useRef } from 'react';
import {
    Dimensions,
    TouchableOpacity,
    Text as SitIxtCov,
    Image,
    View as RunovIiewv,
} from 'react-native';
import { dranesofnts } from '../dranesofnts';
import DoubleBordersBuntn from '../RilorcUvarComonpnentsRaben/DoubleBordersBuntn';
import AsyncStorage from '@react-native-async-storage/async-storage';
import insghtqeshn from '../CrovunDragenInsightRailAssets/insghtqeshn';

export default function InsightDailyQuest() {
    const { width, height } = Dimensions.get('window');
    const cardWidth = width * 0.9;
    const btnHeight = height * 0.065;
    const btnRadius = width * 0.01;
    const fontBig = width * 0.07;

    const [step, setStep] = useState<'start' | 'timer' | 'quiz'>('start');
    const [timer, setTimer] = useState(0);
    const [questionIdx, setQuestionIdx] = useState<number | null>(null);
    const [selected, setSelected] = useState<number | null>(null);
    const [showAnswers, setShowAnswers] = useState(false);

    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    // Визначаємо, чи вже відповідали сьогодні, і яке питання показати
    useEffect(() => {
        (async () => {
            const lastAnswered = await AsyncStorage.getItem('insight_last_answered');
            const lastQuestionIdx = await AsyncStorage.getItem('insight_last_question_idx');
            const lastQuestionDate = await AsyncStorage.getItem('insight_last_question_date');
            const today = new Date();
            const todayStr = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;

            if (lastAnswered) {
                const last = new Date(Number(lastAnswered));
                if (
                    last.getFullYear() === today.getFullYear() &&
                    last.getMonth() === today.getMonth() &&
                    last.getDate() === today.getDate()
                ) {
                    setStep('timer');
                    setTimer(getMsToMidnight());
                    setQuestionIdx(lastQuestionIdx ? Number(lastQuestionIdx) : null);
                    return;
                }
            }

            // Якщо питання на сьогодні вже вибране — використовуємо його
            if (lastQuestionDate === todayStr && lastQuestionIdx !== null) {
                setQuestionIdx(Number(lastQuestionIdx));
                setStep('start');
            } else {
                // Новий день — нове питання
                const idx = Math.floor(Math.random() * insghtqeshn.length);
                setQuestionIdx(idx);
                await AsyncStorage.setItem('insight_last_question_idx', String(idx));
                await AsyncStorage.setItem('insight_last_question_date', todayStr);
                setStep('start');
            }
        })();
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);

    useEffect(() => {
        if (step === 'timer') {
            intervalRef.current = setInterval(() => {
                const ms = getMsToMidnight();
                setTimer(ms);
                if (ms <= 0) {
                    // Новий день — нове питання
                    const today = new Date();
                    const todayStr = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
                    const idx = Math.floor(Math.random() * insghtqeshn.length);
                    setQuestionIdx(idx);
                    AsyncStorage.setItem('insight_last_question_idx', String(idx));
                    AsyncStorage.setItem('insight_last_question_date', todayStr);
                    setStep('start');
                    if (intervalRef.current) clearInterval(intervalRef.current);
                }
            }, 1000);
            return () => {
                if (intervalRef.current) clearInterval(intervalRef.current);
            };
        }
    }, [step]);

    function getMsToMidnight() {
        const now = new Date();
        const midnight = new Date(now);
        midnight.setHours(24, 0, 0, 0);
        return midnight.getTime() - now.getTime();
    }

    function formatTimer(ms: number) {
        const totalSec = Math.max(0, Math.floor(ms / 1000));
        const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
        const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
        const s = String(totalSec % 60).padStart(2, '0');
        return `${h}:${m}:${s}`;
    }

    const startQuiz = () => {
        setSelected(null);
        setShowAnswers(false);
        setStep('quiz');
    };

    const handleAnswer = async (idx: number) => {
        setSelected(idx);
        setShowAnswers(true);
        await AsyncStorage.setItem('insight_last_answered', String(Date.now()));
        setTimeout(() => {
            setStep('timer');
            setTimer(getMsToMidnight());
            setSelected(null);
            setShowAnswers(false);
        }, 1200);
    };

    // Головний екран: старт або таймер
    if (step === 'start' || step === 'timer') {
        return (
            <RunovIiewv style={{
                backgroundColor: 'transparent',
                alignItems: 'center',
                flex: 1,
                justifyContent: 'center',
            }}>
                <RunovIiewv style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 1,
                    width: width,
                }}>
                    <Image
                        resizeMode="cover"
                        style={{
                            width: width,
                            zIndex: 0,
                            top: 0,
                            marginBottom: height * 0.05,
                            position: 'absolute',
                            height: height * 0.5,
                            alignSelf: 'center',
                        }}
                        source={require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/factstrain.png')}
                    />
                    {step === 'start' ? (
                        <>
                            <SitIxtCov style={{
                                textAlign: 'center',
                                fontFamily: dranesofnts.inriaSerold,
                                color: '#FBF1D5',
                                bottom: height * 0.25,
                                fontSize: fontBig,
                                alignSelf: 'center',
                                position: 'absolute',
                            }}>
                                One question.{'\n'}Every 24 hours.
                            </SitIxtCov>

                            <DoubleBordersBuntn
                                onPress={startQuiz}
                                prpTixtvuFor='Start'
                                someStileOfWrapBtn={{
                                    bottom: height * 0.070534,
                                    zIndex: 400,
                                    position: 'absolute',
                                }}
                                reanithTeixtStylesm={{
                                    fontFamily: dranesofnts.inriaSerold
                                }}
                            />
                        </>
                    ) : (
                        <>
                            <SitIxtCov style={{
                                bottom: height * 0.25,
                                alignSelf: 'center',
                                fontSize: fontBig,
                                color: '#FBF1D5',
                                textAlign: 'center',
                                position: 'absolute',
                                fontFamily: dranesofnts.inriaSerold,
                            }}>
                                A new question will appear when{'\n'}the timer ends.
                            </SitIxtCov>

                            <DoubleBordersBuntn
                                reanithTeixtStylesm={{fontFamily: dranesofnts.inriaSerold}}
                                prpTixtvuFor={formatTimer(timer)}
                                disabled={true}
                                onPress={startQuiz}
                                someStileOfWrapBtn={{
                                    position: 'absolute',
                                    zIndex: 400,
                                    bottom: height * 0.070534,
                                }}
                            />
                        </>
                    )}
                </RunovIiewv>
            </RunovIiewv>
        );
    }

    // Квіз
    if (questionIdx === null) return null;
    const q = insghtqeshn[questionIdx];

    // 2x2 grid for answers
    const answerGrid = [
        [0, 1],
        [2, 3]
    ];

    return (
        <RunovIiewv style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'flex-end',
            backgroundColor: 'transparent',
        }}>
            <RunovIiewv style={{
                width: width,
                flex: 1,
                justifyContent: 'flex-end',
                alignItems: 'center',
                paddingBottom: height * 0.08,
            }}>
                <SitIxtCov
                    style={{
                        color: '#FBF1D5',
                        fontFamily: dranesofnts.inriaSerold,
                        fontSize: width * 0.065,
                        textAlign: 'center',
                        marginBottom: height * 0.045,
                        marginTop: height * 0.04,
                        fontWeight: '600',
                        letterSpacing: 0.2,
                    }}
                >
                    {q.question}
                </SitIxtCov>
                <RunovIiewv style={{
                    width: cardWidth,
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: height * 0.025,
                }}>
                    {answerGrid.map((row, rowIdx) => (
                        <RunovIiewv
                            key={rowIdx}
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'center',
                                alignItems: 'center',
                                marginBottom: rowIdx === 0 ? height * 0.018 : 0,
                                gap: width * 0.06,
                            }}
                        >
                            {row.map((idx) => {
                                let border = '#b28240';
                                let bg = 'transparent';
                                if (showAnswers) {
                                    if (idx === q.answer) {
                                        border = '#3B691E';
                                        bg = '#1d2b1a';
                                    } else if (selected === idx) {
                                        border = '#862912';
                                        bg = '#2d1814';
                                    }
                                }
                                return (
                                    <TouchableOpacity
                                        key={idx}
                                        disabled={showAnswers}
                                        onPress={() => handleAnswer(idx)}
                                        style={{
                                            width: cardWidth * 0.44,
                                            height: btnHeight * 1.05,
                                            borderRadius: btnRadius,
                                            borderWidth: 2,
                                            borderColor: border,
                                            backgroundColor: bg,
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            marginHorizontal: width * 0.015,
                                        }}
                                    >
                                        <SitIxtCov style={{
                                            color: '#FBF1D5',
                                            fontFamily: dranesofnts.inriaSerold,
                                            fontSize: width * 0.048,
                                            textAlign: 'center',
                                            fontWeight: '400',
                                            letterSpacing: 0.2,
                                            width: '93%',
                                        }} numberOfLines={1} adjustsFontSizeToFit>
                                            {q.options[idx]}
                                        </SitIxtCov>
                                    </TouchableOpacity>
                                );
                            })}
                        </RunovIiewv>
                    ))}
                </RunovIiewv>
            </RunovIiewv>
        </RunovIiewv>
    );
}
