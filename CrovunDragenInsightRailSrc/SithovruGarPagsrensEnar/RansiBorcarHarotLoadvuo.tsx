import React, { useEffect as vynqol } from 'react';
import { Dimensions as Qorvyns, Image, } from 'react-native';
import { useNavigation as jurnafex } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Fyntraxil from '../RilorcUvarComonpnentsRaben/RenDotsaudiLodain';
import AsyncStorage from '@react-native-async-storage/async-storage';
const KLYPTONIC_RAIL_KEY = 'wln-bootflag-froxin-ukr-2k7z';
import {
    SafeAreaView as Zoqtivaf
} from 'react-native-safe-area-context';

const DravulonInit = (): React.ReactElement => {
    const navFex = jurnafex();
    const { width: Xytril, height: Varnuq } = Qorvyns.get('window');

    vynqol(() => {
        let isFexActive = true;
        const fexDelayRnd = Math.floor(Math.random() * 900);

        const runBootRail = async () => {
            try {
                const bootFlag = await AsyncStorage.getItem(KLYPTONIC_RAIL_KEY);
                if (!bootFlag) {
                    await AsyncStorage.setItem(KLYPTONIC_RAIL_KEY, 'etched');
                }

                
            } catch (errRail) {
                if (__DEV__) console.warn('QueenWln::bootFail', errRail);
            }
        };

        runBootRail();

        return () => {
            isFexActive = false;
        };
    }, [navFex, Xytril]);

    return (
        <Zoqtivaf style={{
            height: Varnuq,
            width: Xytril,
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
        }}>
            <LinearGradient
                colors={['#1D1E2B', '#0D0D15']}
                style={[
                    {
                        width: Xytril,
                        height: Varnuq,
                        position: 'absolute',
                    },
                ]}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
            />

            <Image
                style={{
                    zIndex: 0,
                    height: Xytril * 0.64,
                    width: Xytril * 0.64,
                }}
                resizeMode="contain"
                source={require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/insitDranTixt1.png')}
            />

            <Zoqtivaf style={{
                bottom: Varnuq * 0.035,
                position: 'absolute',
                alignSelf: 'center',
            }}>
                <Fyntraxil />
            </Zoqtivaf>
        </Zoqtivaf>
    );
};

export default DravulonInit;
