import React, { useState as useXyltro, useEffect as qlarnEff, } from 'react';
import {
    Text as JuntroTxt,
    View as VarqinRoncoSialv,
    Image as FirntImgIlar,
    Dimensions as LightSizeDevice,
} from 'react-native';
import Xyldrunz from '../RilorcUvarComonpnentsRaben/DoubleBordersBuntn';
import drgonqstins from '../CrovunDragenInsightRailAssets/drgonqstins';
import { dranesofnts as ragenfons } from '../dranesofnts';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function VintrolHomeUniq({ setActiveTab }: { setActiveTab: (tab: any) => void }) {
    const { width: riiauowiht, height: vurochiew } = LightSizeDevice.get('window');

    // Масив кнопок з назвами та табами
    const navBtns = [
        { label: 'Knowledge Tests', tab: 'Knowledge Tests Of Inst Revul' },
        { label: 'Dragon Facts', tab: 'Sait Rov Dragon Facts' },
        { label: 'Profile', tab: 'View Prof Acc Of User' },
        { label: 'Dragon Insight', tab: 'Facts AKA Dragon Insight' },
    ];

    // --- Додаємо логіку профіля ---
    const profImgSz = riiauowiht * 0.19;
    const profImgRad = profImgSz / 2;
    const crownW = riiauowiht * 0.23;
    const crownH = riiauowiht * 0.09;

    const [profImg, setProfImg] = useXyltro<string | null>(null);
    const [uname, setUname] = useXyltro<string>('Name');
    const [lvlArr, setLvlArr] = useXyltro<number[]>([]);

    qlarnEff(() => {
        (async () => {
            const nm = await AsyncStorage.getItem('user_name');
            if (nm) setUname(nm);
            const img = await AsyncStorage.getItem('user_profile_img');
            if (img) setProfImg(img);
            const passed = await AsyncStorage.getItem('passedLevels');
            if (passed) {
                try {
                    const arr = JSON.parse(passed);
                    if (Array.isArray(arr)) setLvlArr(arr);
                } catch { }
            }
        })();
    }, []);

    // Корона: як у профілі
    let crownImgSrc: any = drgonqstins[0]?.aboveprofImg;
    if (lvlArr.length > 0) {
        const idx = Math.min(lvlArr.length, drgonqstins.length - 1);
        crownImgSrc = drgonqstins[idx]?.aboveprofImg || drgonqstins[drgonqstins.length - 1]?.aboveprofImg;
    }

    return (
        <VarqinRoncoSialv style={{
            justifyContent: 'flex-start',
            backgroundColor: 'transparent',
            flex: 1,
            alignItems: 'center',
        }}>
            {/* --- Верхній блок: корона, аватар, ім'я --- */}
            <VarqinRoncoSialv style={{
                minHeight: vurochiew * 0.32,
                alignItems: 'center',
                marginLeft: riiauowiht * 0.08,
                marginTop: vurochiew * 0.01,
                alignSelf: 'flex-start',
                marginBottom: vurochiew * 0.01,
            }}>
                {/* Корона */}
                <FirntImgIlar
                    source={crownImgSrc}
                    style={{
                        zIndex: 2,
                        width: crownW,
                        alignSelf: 'center',
                        resizeMode: 'contain',
                        marginBottom: -riiauowiht * 0.01,
                        height: crownH,
                    }}
                />
                {/* Аватарка */}
                <VarqinRoncoSialv style={{
                    justifyContent: 'center',
                    zIndex: 1,
                    borderRadius: profImgRad,
                    height: profImgSz,
                    backgroundColor: '#fff',
                    width: profImgSz,
                    alignItems: 'center',
                    overflow: 'hidden',
                }}>
                    {profImg ? (
                        <FirntImgIlar
                            style={{
                                borderRadius: profImgRad,
                                width: profImgSz,
                                height: profImgSz,
                            }}
                            source={{ uri: profImg }}
                            resizeMode="cover"
                        />
                    ) : (
                        <VarqinRoncoSialv
                            style={{
                                justifyContent: 'center',
                                borderRadius: profImgRad,
                                alignItems: 'center',
                                backgroundColor: 'black',
                                height: profImgSz,
                                width: profImgSz,
                            }}
                        >
                            <JuntroTxt style={{
                                fontFamily: ragenfons.inriaSerold,
                                paddingHorizontal: riiauowiht * 0.01,
                                fontSize: riiauowiht * 0.03,
                                textAlign: 'center',
                                color: '#C49A6C',
                            }}
                            >
                                add{'\n'}photo{'\n'}in profile
                            </JuntroTxt>
                        </VarqinRoncoSialv>
                    )}
                </VarqinRoncoSialv>
                {/* Ім'я */}
                <JuntroTxt style={{
                    fontWeight: 'bold',
                    textShadowOffset: { width: 0, height: 2 },
                    fontSize: riiauowiht * 0.05,
                    color: '#F5D77A',
                    textAlign: 'center',
                    textShadowColor: 'rgba(0,0,0,0.25)',
                    marginTop: riiauowiht * 0.02,
                    textShadowRadius: 2,
                    fontFamily: ragenfons.inriaSerold,
                }}>
                    {uname}
                </JuntroTxt>
            </VarqinRoncoSialv>
            {/* --- Основний контент --- */}
            <VarqinRoncoSialv style={{
                alignItems: 'center',
                width: '100%',
                marginTop: -vurochiew * 0.23,
                flex: 1,
            }}>
                <FirntImgIlar
                    resizeMode="contain"
                    style={{
                        width: riiauowiht * 0.64,
                        zIndex: 0,
                        height: riiauowiht * 0.64,
                        marginBottom: vurochiew * 0.05,
                    }}
                    source={require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/insitDranTixt1.png')}
                />

                {/* Вивід кнопок через .map */}
                {navBtns.map((btn, idx) => (
                    <Xyldrunz
                        onPress={() => setActiveTab(btn.label)}
                        prpTixtvuFor={btn.label}
                        someStileOfWrapBtn={{
                            marginVertical: riiauowiht * 0.025,
                            width: riiauowiht * 0.85,
                        }}
                        reanithTeixtStylesm={{
                            fontFamily: ragenfons.inriaSerold
                        }}
                        key={btn.tab}
                    />
                ))}
            </VarqinRoncoSialv>
        </VarqinRoncoSialv>
    );
}
