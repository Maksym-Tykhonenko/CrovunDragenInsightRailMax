import {
    TouchableOpacity as Patlracit,
    TouchableWithoutFeedback,
    Image,
    Dimensions as Rilarsin,
    Text as RengaixEtx,
    Keyboard,
    KeyboardAvoidingView,
    TextInput,
    Platform,
    View as SifhoiHDOA,
} from 'react-native';
const placeholderBg = '#C79963';
import AsyncStorage from '@react-native-async-storage/async-storage';
const placeholderColor = '#C49A6C';
import { dranesofnts } from '../dranesofnts';
import { launchImageLibrary } from 'react-native-image-picker';
import DoubleBordersBuntn from '../RilorcUvarComonpnentsRaben/DoubleBordersBuntn';
import React, { useState, useEffect, useRef } from 'react';
import drgonqstins from '../CrovunDragenInsightRailAssets/drgonqstins';

const ranks = [
    { min: 0, max: 1, name: 'Initiate' },
    { min: 2, max: 2, name: 'Learner' },
    { min: 3, max: 3, name: 'Adept' },
    { min: 4, max: 4, name: 'Master' },
    { min: 5, max: Infinity, name: 'Legend' },
];

function getRank(levels: number) {
    return ranks.find(r => levels >= r.min && levels <= r.max)?.name || 'Initiate';
}

export default function ProfiVroDranScne({ setActiveTab }: { setActiveTab: (tab: any) => void }) {
    const { width: dranwshr, height: rivovsy } = Rilarsin.get('window');
    const profileImgSize = dranwshr * 0.4;
    const profileImgRadius = dranwshr * 0.01;
    const placeholderSize = profileImgSize;
    const placeholderRadius = profileImgRadius;
    const nameBarHeight = dranwshr * 0.09;
    const nameBarRadius = dranwshr * 0.01;

    const [levels, setLevels] = useState(0);
    const [profileImg, setProfileImg] = useState<string | null>(null);
    const [userName, setUserName] = useState('Name');
    const [isEditingName, setIsEditingName] = useState(false);
    const [tempName, setTempName] = useState('');
    const inputRef = useRef<TextInput>(null);
    const [passedLevels, setPassedLevels] = useState<number[]>([]);

    useEffect(() => {
        (async () => {
            // Приклад: отримати кількість рівнів та ім'я з AsyncStorage
            const lvl = await AsyncStorage.getItem('user_levels');
            setLevels(Number(lvl) || 0);
            const nm = await AsyncStorage.getItem('user_name');
            if (nm) setUserName(nm);
            const img = await AsyncStorage.getItem('user_profile_img');
            if (img) setProfileImg(img);
            // Отримати масив пройдених рівнів з AsyncStorage
            const passed = await AsyncStorage.getItem('passedLevels');
            if (passed) {
                try {
                    const arr = JSON.parse(passed);
                    if (Array.isArray(arr)) setPassedLevels(arr);
                } catch { }
            }
        })();
    }, []);

    useEffect(() => {
        setTempName(userName || 'Name');
    }, [userName]);

    const handleNameSubmit = async () => {
        setUserName(tempName.trim() || 'Name');
        setIsEditingName(false);
        await AsyncStorage.setItem('user_name', tempName.trim() || 'Name');
    };

    useEffect(() => {
        if (isEditingName && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isEditingName]);

    const handlePickImage = async () => {
        const res = await launchImageLibrary({ mediaType: 'photo', quality: 0.8 });
        if (res.assets && res.assets.length > 0) {
            setProfileImg(res.assets[0].uri);
            await AsyncStorage.setItem('user_profile_img', res.assets[0].uri || '');
        }
    };

    // Корона: завжди показуємо, джерело залежить від кількості пройдених рівнів
    let aboveProfImgSrc: any = drgonqstins[0]?.aboveprofImg;
    if (passedLevels.length > 0) {
        const idx = Math.min(passedLevels.length, drgonqstins.length - 1);
        aboveProfImgSrc = drgonqstins[idx]?.aboveprofImg || drgonqstins[drgonqstins.length - 1]?.aboveprofImg;
    }

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
                <SifhoiHDOA style={{
                    justifyContent: 'center',
                    flex: 1,
                    alignItems: 'center',
                }}>
                    {/* Корона над профілем */}
                    <Image
                        source={aboveProfImgSrc}
                        style={{
                            resizeMode: 'contain',
                            marginBottom: dranwshr * 0.01,
                            height: dranwshr * 0.13,
                            width: dranwshr * 0.48,
                        }}
                    />

                    {/* Профільне фото або плейсхолдер */}
                    <Patlracit
                        activeOpacity={0.8}
                        onPress={handlePickImage}
                        style={{
                            marginBottom: dranwshr * 0.04,
                        }}
                    >
                        {profileImg ? (
                            <Image
                                source={{ uri: profileImg }}
                                style={{
                                    width: profileImgSize,
                                    height: profileImgSize * 1.25,
                                    borderRadius: profileImgRadius,
                                    backgroundColor: '#fff',
                                }}
                                resizeMode="cover"
                            />
                        ) : (
                            <SifhoiHDOA style={{
                                justifyContent: 'center',
                                borderColor: placeholderColor,
                                borderRadius: placeholderRadius,
                                backgroundColor: placeholderBg,
                                alignItems: 'center',
                                height: profileImgSize * 1.25,
                                borderWidth: dranwshr * 0.012,
                                width: placeholderSize,
                            }}>
                                <RengaixEtx style={{
                                    fontSize: dranwshr * 0.09,
                                    color: 'black',
                                    fontWeight: '400',
                                }}>+</RengaixEtx>
                            </SifhoiHDOA>
                        )}
                    </Patlracit>

                    {/* Ім'я (редаговане поле) */}
                    <SifhoiHDOA style={{
                        justifyContent: 'center',
                        height: nameBarHeight,
                        marginBottom: dranwshr * 0.03,
                        borderRadius: nameBarRadius,
                        alignItems: 'center',
                        backgroundColor: '#A96F3B',
                        width: dranwshr * 0.6,
                    }}>
                        {isEditingName ? (
                            <TextInput
                                onChangeText={setTempName}
                                onSubmitEditing={handleNameSubmit}
                                value={tempName}
                                onBlur={handleNameSubmit}
                                ref={inputRef}
                                style={{
                                    color: '#2D1B0B',
                                    fontWeight: 'bold',
                                    padding: 0,
                                    fontSize: dranwshr * 0.06,
                                    textAlign: 'center',
                                    width: '100%',
                                    fontFamily: dranesofnts.inriaSerold,
                                }}
                                selectionColor="#2D1B0B"
                                returnKeyType="done"
                                maxLength={32}
                            />
                        ) : (
                            <Patlracit
                                onPress={() => setIsEditingName(true)}
                                activeOpacity={0.7}
                                style={{ width: '100%', alignItems: 'center' }}
                            >
                                <RengaixEtx style={{
                                    fontWeight: 'bold',
                                    fontSize: dranwshr * 0.06,
                                    fontFamily: dranesofnts.inriaSerold,
                                    color: '#2D1B0B',
                                }}>
                                    {userName}
                                </RengaixEtx>
                            </Patlracit>
                        )}
                    </SifhoiHDOA>

                    {/* Ранк */}
                    <RengaixEtx style={{
                        color: '#F5E6C6',
                        marginBottom: dranwshr * 0.01,
                        fontSize: dranwshr * 0.055,
                        fontFamily: dranesofnts.inriaSerold,
                    }}>
                        Rank:
                    </RengaixEtx>
                    <RengaixEtx style={{
                        marginBottom: dranwshr * 0.04,
                        color: '#F5E6C6',
                        fontSize: dranwshr * 0.07,
                        fontFamily: dranesofnts.inriaSerold,
                    }}>
                        {getRank(levels)}
                    </RengaixEtx>

                    {/* Кнопка Saved */}
                    <DoubleBordersBuntn
                        reanithTeixtStylesm={{
                            fontSize: dranwshr * 0.06,
                            color: '#F5E6C6',
                            fontFamily: dranesofnts.inriaSerold,
                        }}
                        someStileOfWrapBtn={{
                            width: dranwshr * 0.85,
                            marginVertical: dranwshr * 0.025,
                        }}
                        prpTixtvuFor={'Saved'}
                        onPress={() => setActiveTab('Saved facts')}
                    />
                </SifhoiHDOA>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
}
