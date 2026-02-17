import {
    Image,
    View as IrilNemsOxbor,
    Modal,
    Share,
    Text,
    TouchableOpacity as PliptSantr,
    Dimensions as GardinAlisinS,
} from 'react-native';
import DoubleBordersBuntn from '../RilorcUvarComonpnentsRaben/DoubleBordersBuntn';
import drgonqstins from '../CrovunDragenInsightRailAssets/drgonqstins';
import React, { useEffect, useState } from 'react';
import { dranesofnts } from '../dranesofnts';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OpenKnowledgeTest() {
    const { width: dranwshr, height: liarhiht } = GardinAlisinS.get('window');
    const rconiWiw = dranwshr;

    const [selectedLevel, setSelectedLevel] = useState(0);
    const [testStarted, setTestStarted] = useState(false);
    const [currentQIdx, setCurrentQIdx] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [showResult, setShowResult] = useState(false);
    const [correctCount, setCorrectCount] = useState(0);
    const [showAnswerState, setShowAnswerState] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const passedLevelsStr = await AsyncStorage.getItem('passedLevels');
                let passedLevels = [];
                if (passedLevelsStr) {
                    passedLevels = JSON.parse(passedLevelsStr);
                }
                setSelectedLevel(passedLevels.length > 0 ? Math.max(...passedLevels) : 0);
            } catch (e) {
                setSelectedLevel(0);
            }
        })();
    }, []);

    // Визначаємо три рівні для показу
    const getLevelSet = () => {
        let start = Math.max(0, selectedLevel - 1);
        if (start + 3 > drgonqstins.length) start = drgonqstins.length - 3;
        if (start < 0) start = 0;
        return drgonqstins.slice(start, start + 3);
    };
    const levelsToShow = getLevelSet();

    // Потяг позиція
    const trainPosIdx = selectedLevel - levelsToShow[0]?.level;
    const trainLeft = dranwshr * 0.07 + (dranwshr * 0.29 * (trainPosIdx >= 0 ? trainPosIdx : 0));

    // Тест питання
    const currentLevelObj = drgonqstins.find(l => l.level === selectedLevel + 1) || drgonqstins[0];
    const questions = currentLevelObj.questions;

    // Відповідь на питання
    const handleAnswer = (idx: number) => {
        setSelectedAnswer(idx);
        setShowAnswerState(true);
        if (idx === questions[currentQIdx].answer) {
            setCorrectCount(c => c + 1);
        }
        setTimeout(() => {
            setShowAnswerState(false);
            setSelectedAnswer(null);
            if (currentQIdx + 1 < questions.length) {
                setCurrentQIdx(q => q + 1);
            } else {
                setShowResult(true);
                // Зберігаємо рівень як пройдений
                AsyncStorage.getItem('passedLevels').then(str => {
                    let arr = [];
                    if (str) arr = JSON.parse(str);
                    if (!arr.includes(selectedLevel + 1)) {
                        arr.push(selectedLevel + 1);
                        AsyncStorage.setItem('passedLevels', JSON.stringify(arr));
                    }
                });
            }
        }, 1200);
    };

    // Перезапуск тесту
    const restartTest = () => {
        setTestStarted(false);
        setCurrentQIdx(0);
        setSelectedAnswer(null);
        setShowResult(false);
        setCorrectCount(0);
    };

    return (
        <IrilNemsOxbor style={{
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
        }}>
            {/* Екран вибору рівня */}
            {!testStarted && !showResult && (
                <>
                    <Image
                        resizeMode="contain"
                        style={{
                            width: dranwshr * 0.23,
                            height: dranwshr * 0.23,
                            marginBottom: liarhiht * 0.04,
                            marginTop: liarhiht * 0.03,
                        }}
                        source={require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/graqncron.png')}
                    />
                    <IrilNemsOxbor style={{
                        alignItems: 'flex-end',
                        width: dranwshr * 0.93,
                        marginBottom: liarhiht * 0.04,
                        justifyContent: 'center',
                        flexDirection: 'row',
                    }}>
                        {levelsToShow.map((lvl, idx) => (
                            <IrilNemsOxbor key={lvl.level} style={{
                                width: dranwshr * 0.29,
                                alignItems: 'center',
                            }}>
                                <Text style={{
                                    color: idx === trainPosIdx ? '#9e5611' : '#f6cb82',
                                    fontSize: dranwshr * 0.07,
                                    marginBottom: liarhiht * 0.01,
                                    fontFamily: dranesofnts.inriaSerold,
                                }}>
                                    {`Level ${lvl.level}`}
                                </Text>
                            </IrilNemsOxbor>
                        ))}
                    </IrilNemsOxbor>
                    <IrilNemsOxbor style={{
                        alignItems: 'center',
                        marginBottom: liarhiht * 0.04,
                        width: dranwshr * 0.93,
                        position: 'relative',
                        justifyContent: 'center',
                        height: liarhiht * 0.07,
                    }}>
                        <IrilNemsOxbor style={{
                            height: rconiWiw * 0.004,
                            top: liarhiht * 0.03,
                            left: dranwshr * 0.07,
                            position: 'absolute',
                            backgroundColor: '#b28240',
                            width: dranwshr * 0.79,
                        }} />
                        <Image
                            source={require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/lvltrain.png')}
                            style={{
                                width: dranwshr * 0.13,

                                left: trainLeft,




                                position: 'absolute',

                                resizeMode: 'contain',




                                height: dranwshr * 0.07,

                            }}
                        />
                    </IrilNemsOxbor>
                    <DoubleBordersBuntn
                        prpTixtvuFor={`Start level ${selectedLevel + 1}`}
                        onPress={() => setTestStarted(true)}
                        someStileOfWrapBtn={{
                            marginVertical: dranwshr * 0.025,
                            width: dranwshr * 0.85,
                        }}
                        reanithTeixtStylesm={{
                            fontFamily: dranesofnts.inriaSerold,
                            fontSize: dranwshr * 0.07,
                        }}
                    />
                </>
            )}

            {/* Тест */}
            {testStarted && !showResult && (
                <IrilNemsOxbor style={{
                    height: liarhiht * 0.61,
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: dranwshr * 0.93,
                    borderRadius: rconiWiw * 0.04,
                }}>
                    <Image
                        style={{
                            height: '100%',
                            position: 'absolute',
                            opacity: 1,
                            width: '100%',
                        }}
                        resizeMode="contain"
                        source={require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/draqnCardVran.png')}
                    />
                    <IrilNemsOxbor style={{
                        paddingVertical: liarhiht * 0.04,
                        paddingHorizontal: dranwshr * 0.04,
                        width: '100%',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '100%',
                    }}>
                        <Text style={{
                            fontFamily: dranesofnts.inriaSerold,
                            zIndex: 2,
                            marginBottom: liarhiht * 0.04,
                            fontSize: dranwshr * 0.065,
                            color: '#2d1a0b',
                            textAlign: 'center',
                            marginTop: liarhiht * 0.03,
                        }}>
                            {questions[currentQIdx].question}
                        </Text>
                        {questions[currentQIdx].options.map((opt, idx) => {
                            let bgColor = '#A96F3B';
                            if (showAnswerState && selectedAnswer !== null) {
                                if (idx === questions[currentQIdx].answer) bgColor = '#3B691E';
                                else if (idx === selectedAnswer) bgColor = '#862912';
                            }
                            return (
                                <PliptSantr
                                    key={idx}
                                    onPress={() => !showAnswerState && handleAnswer(idx)}
                                    disabled={showAnswerState}
                                    style={{
                                        marginVertical: liarhiht * 0.012,
                                        height: liarhiht * 0.07,
                                        width: dranwshr * 0.75,
                                        borderColor: '#2d1a0b',
                                        borderRadius: rconiWiw * 0.018,
                                        backgroundColor: bgColor,
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderWidth: rconiWiw * 0.002,
                                    }}
                                >
                                    <Text style={{
                                        fontSize: dranwshr * 0.055,
                                        fontFamily: dranesofnts.inriaSerold,
                                        color: '#1a0d03',
                                    }}>
                                        {`${idx === 0 ? 'A.' : 'B.'} ${opt}`}
                                    </Text>
                                </PliptSantr>
                            );
                        })}
                    </IrilNemsOxbor>
                </IrilNemsOxbor>
            )}

            {/* Модалка результату */}
            <Modal visible={showResult} animationType="fade" transparent={false}
            >
                <IrilNemsOxbor style={{
                    justifyContent: 'space-between',
                    backgroundColor: '#000',
                    flex: 1,
                    paddingVertical: liarhiht * 0.05,
                    alignItems: 'center',
                }}>
                    <Image
                        resizeMode="stretch"
                        style={{
                            position: 'absolute',
                            alignSelf: 'center',
                            width: dranwshr,
                            height: liarhiht,
                        }}
                        source={require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/gameoverTrainImage.png')}
                    />
                    <IrilNemsOxbor>
                        <Text style={{
                            marginBottom: liarhiht * 0.03,
                            fontSize: dranwshr * 0.09,
                            fontFamily: dranesofnts.inriaSerold,
                            textAlign: 'center',
                            color: '#f6cb82',
                            marginTop: liarhiht * 0.09,
                        }}>
                            Level completed
                        </Text>
                        <Text style={{
                            textAlign: 'center',
                            color: '#f6cb82',
                            marginBottom: liarhiht * 0.07,
                            fontSize: dranwshr * 0.06,
                            fontFamily: dranesofnts.inriaSerold,
                        }}>
                            The train has reached{'\n'}the station
                        </Text>
                    </IrilNemsOxbor>

                    <IrilNemsOxbor>
                        <DoubleBordersBuntn
                            prpTixtvuFor={'Next Level'}
                            onPress={() => {
                                restartTest();
                                setSelectedLevel(l => Math.min(l + 1, drgonqstins.length - 1));
                            }}
                            someStileOfWrapBtn={{
                                marginVertical: liarhiht * 0.012,
                                width: dranwshr * 0.85,
                            }}
                            reanithTeixtStylesm={{
                                fontFamily: dranesofnts.inriaSerold,
                                fontSize: dranwshr * 0.07,
                            }}
                        />
                        <DoubleBordersBuntn
                            prpTixtvuFor={'Share'}
                            onPress={() => {
                                Share.share({
                                    message: `I have completed level ${selectedLevel + 1} in the Dragon Knowledge Test! I answered ${correctCount} out of ${questions.length} questions correctly. Can you beat my score?`
                                })
                            }}
                            someStileOfWrapBtn={{
                                marginVertical: liarhiht * 0.012,
                                width: dranwshr * 0.85,
                            }}
                            reanithTeixtStylesm={{
                                fontFamily: dranesofnts.inriaSerold,
                                fontSize: dranwshr * 0.07,
                            }}
                        />
                        <DoubleBordersBuntn
                            onPress={restartTest}
                            prpTixtvuFor={'Home'}
                            someStileOfWrapBtn={{
                                marginVertical: liarhiht * 0.012,
                                width: dranwshr * 0.85,
                            }}
                            reanithTeixtStylesm={{
                                fontFamily: dranesofnts.inriaSerold,
                                fontSize: dranwshr * 0.07,
                            }}
                        />
                    </IrilNemsOxbor>
                </IrilNemsOxbor>
            </Modal>
        </IrilNemsOxbor>
    );
}
