import {
    Dimensions,
    View,
    Image,
    Text,
    TouchableOpacity,
} from 'react-native';
import { dranesofnts } from '../dranesofnts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import DoubleBordersBuntn from '../RilorcUvarComonpnentsRaben/DoubleBordersBuntn';
import answeredqstsOpndFacts from '../CrovunDragenInsightRailAssets/answeredqstsOpndFacts';

export default function DragonFacts() {
    const { width: dranwshr, height: rivovsy } = Dimensions.get('window');
    const miyhrtonus = dranwshr; // для зручності
    const [openLevel, setOpenLevel] = useState(0);
    const [currentFactIdx, setCurrentFactIdx] = useState(0);
    const [loading, setLoading] = useState(true);
    const [bookmarkedFacts, setBookmarkedFacts] = useState<string[]>([]);

    useEffect(() => {
        (async () => {
            try {
                const passedLevelsStr = await AsyncStorage.getItem('passedLevels');
                let passedLevels = [];
                if (passedLevelsStr) {
                    passedLevels = JSON.parse(passedLevelsStr);
                }
                setOpenLevel(passedLevels.length);
            } catch (e) {
                setOpenLevel(0);
            }
            // Load bookmarked facts
            try {
                const saved = await AsyncStorage.getItem('bookmarkedFacts');
                if (saved) {
                    setBookmarkedFacts(JSON.parse(saved));
                }
            } catch (e) {
                setBookmarkedFacts([]);
            }
            setLoading(false);
        })();
    }, []);

    const facts = answeredqstsOpndFacts.slice(0, openLevel);

    const handleNext = () => {
        setCurrentFactIdx((prev) => (prev + 1) % facts.length);
    };

    const handlePrev = () => {
        setCurrentFactIdx((prev) => (prev - 1 + facts.length) % facts.length);
    };

    const currentFact = facts[currentFactIdx];
    const isBookmarked = currentFact && bookmarkedFacts.includes(currentFact);

    const handleBookmarkToggle = async () => {
        if (!currentFact) return;
        let updated: string[];
        if (isBookmarked) {
            updated = bookmarkedFacts.filter(f => f !== currentFact);
        } else {
            updated = [...bookmarkedFacts, currentFact];
        }
        setBookmarkedFacts(updated);
        await AsyncStorage.setItem('bookmarkedFacts', JSON.stringify(updated));
    };

    return (
        <View style={{ flex: 1, alignItems: 'center', }}>
            <Image
                resizeMode="cover"
                style={{
                    zIndex: 0,
                    width: dranwshr,
                    height: rivovsy * 0.5,
                    position: 'absolute',
                    marginBottom: rivovsy * 0.05,
                    alignSelf: 'center',
                    bottom: 0,
                }}
                source={require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/factstrain.png')}
            />

            <Text style={{
                fontSize: facts.length > 0 ? dranwshr * 0.05 : dranwshr * 0.07,
                color: '#FBF1D5',
                paddingHorizontal: dranwshr * 0.025,
                textAlign: 'center',
                marginTop: rivovsy * 0.1,
                fontFamily: dranesofnts.inriaSerold,
            }}>
                {facts.length > 0 ? facts[currentFactIdx] : "You don't have open facts"}
            </Text>

            {/* Кнопки */}
            {facts.length > 0 && !loading && (
                <View style={{
                    alignItems: 'center',
                    flexDirection: 'row',
                    marginTop: rivovsy * 0.03,
                    justifyContent: 'center',
                }}>
                    {/* Назад */}
                    <TouchableOpacity
                        onPress={handlePrev}
                        disabled={facts.length === 0}
                        style={{
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderColor: '#b28240',
                            borderRadius: miyhrtonus * 0.012,
                            width: dranwshr * 0.13,
                            height: rivovsy * 0.065,
                            backgroundColor: 'transparent',
                            marginRight: dranwshr * 0.04,
                            borderWidth: miyhrtonus * 0.0039,
                        }}
                    >
                        <Image
                            source={require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/prevFact.png')}
                            style={{ width: dranwshr * 0.07, height: dranwshr * 0.07, }}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>

                    {/* Next */}
                    <DoubleBordersBuntn prpTixtvuFor={'Next'} onPress={handleNext} someStileOfWrapBtn={{
                        borderColor: '#b28240',
                        borderWidth: miyhrtonus * 0.0039,
                        width: dranwshr * 0.33,
                        height: rivovsy * 0.065,
                        borderRadius: miyhrtonus * 0.012,
                        marginHorizontal: dranwshr * 0.04,
                        backgroundColor: 'transparent',
                        marginVertical: 0,
                    }}
                        reanithTeixtStylesm={{
                            color: '#FBF1D5',
                            fontSize: dranwshr * 0.07,
                            fontFamily: dranesofnts.imbueBold,
                        }}
                        disabled={facts.length === 0}
                    />

                    {/* Bookmark */}
                    <TouchableOpacity
                        onPress={handleBookmarkToggle}
                        style={{
                            height: rivovsy * 0.065,
                            borderRadius: miyhrtonus * 0.012,
                            borderWidth: miyhrtonus * 0.0039,
                            alignItems: 'center',
                            backgroundColor: 'transparent',
                            borderColor: '#b28240',
                            width: dranwshr * 0.13,
                            justifyContent: 'center',
                            marginLeft: dranwshr * 0.04,
                        }}
                        disabled={facts.length === 0}
                    >
                        <Image source={
                                isBookmarked
                                    ? require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/fullsavd.png')
                                    : require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/bomarEmpt.png')
                            }
                            style={{
                                width: dranwshr * 0.07,
                                height: dranwshr * 0.07,
                            }}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}
