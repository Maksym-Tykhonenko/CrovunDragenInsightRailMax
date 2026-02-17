import React, { useState, useEffect } from 'react';
import {
    Dimensions as RangeMinsinRila,
    View as Cuvoxbo,
    Image,
    Text,
    TouchableOpacity as DrapatPLZ,
    ScrollView,
} from 'react-native';
import { dranesofnts } from '../dranesofnts';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FarilnuvSavdRdagnOvu() {
    const { width: roinsiwihs, height: sinrhiet } = RangeMinsinRila.get('window');

    const [loading, setLoading] = useState(true);
    const [bookmarkedFacts, setBookmarkedFacts] = useState<string[]>([]);

    useEffect(() => {
        (async () => {
            try {
                const saved = await AsyncStorage.getItem('bookmarkedFacts');
                if (saved) {
                    setBookmarkedFacts(JSON.parse(saved));
                } else {
                    setBookmarkedFacts([]);
                }
            } catch (e) {
                setBookmarkedFacts([]);
            }
            setLoading(false);
        })();
    }, []);

    const handleBookmarkToggle = async (fact: string) => {
        let updated: string[];
        if (bookmarkedFacts.includes(fact)) {
            updated = bookmarkedFacts.filter(f => f !== fact);
        } else {
            updated = [...bookmarkedFacts, fact];
        }
        setBookmarkedFacts(updated);
        await AsyncStorage.setItem('bookmarkedFacts', JSON.stringify(updated));
    };

    if (loading) {
        return null;
    }

    return (
        <Cuvoxbo style={{
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
        }}>
            {bookmarkedFacts.length === 0 ? (
                <Text
                    style={{
                        fontFamily: dranesofnts.inriaSerold,
                        marginTop: - sinrhiet * 0.1,
                        color: '#FBF1D5',
                        textAlign: 'center',
                        paddingHorizontal: roinsiwihs * 0.025,
                        fontSize: roinsiwihs * 0.055,
                    }}
                >
                    You don`t have any saved
                </Text>
            ) : (
                <ScrollView style={{ width: '100%', }}
                    contentContainerStyle={{
                        paddingVertical: sinrhiet * 0.03,
                        alignItems: 'center',
                    }}
                    showsVerticalScrollIndicator={false}
                >
                    {bookmarkedFacts.map((fact, idx) => (
                        <Cuvoxbo
                            key={idx}
                            style={{
                                paddingHorizontal: roinsiwihs * 0.03,
                                paddingVertical: sinrhiet * 0.045,
                                marginBottom: sinrhiet * 0.04,
                                width: roinsiwihs * 0.95,
                                borderRadius: roinsiwihs * 0.012,
                                backgroundColor: 'transparent',
                                position: 'relative',
                                borderWidth: roinsiwihs * 0.0025,
                                borderColor: '#b28240',
                            }}
                        >
                            <Text style={{
                                lineHeight: roinsiwihs * 0.075,
                                fontFamily: dranesofnts.inriaSerold,
                                textAlign: 'center',
                                fontSize: roinsiwihs * 0.052,
                                color: '#FBF1D5',
                            }}
                            >
                                {fact}
                            </Text>
                            <DrapatPLZ
                                style={{
                                    alignItems: 'center',
                                    borderWidth: roinsiwihs * 0.0025,
                                    borderColor: '#b28240',
                                    borderRadius: roinsiwihs * 0.012,
                                    justifyContent: 'center',
                                    width: roinsiwihs * 0.13,
                                    backgroundColor: 'transparent',
                                    marginBottom: -sinrhiet * 0.03,
                                    alignSelf: 'flex-end',
                                    height: sinrhiet * 0.065,
                                }}
                                onPress={() => handleBookmarkToggle(fact)}
                            >
                                <Image source={require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/fullsavd.png')}
                                    style={{ height: roinsiwihs * 0.07, width: roinsiwihs * 0.07, }}
                                    resizeMode="contain"
                                />
                            </DrapatPLZ>
                        </Cuvoxbo>
                    ))}
                </ScrollView>
            )}
        </Cuvoxbo>
    );
}
