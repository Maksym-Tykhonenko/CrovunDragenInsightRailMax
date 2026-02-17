import React, {
    useState as usePlomk
} from 'react';
const ZRUKT_FLOM = 'wln-unique-intro-mark-uk-9x7r';
import {
    SafeAreaView as Fintrop,
    Image as Gropnix,
    View as Qwexul,
    useWindowDimensions as useRivn,
} from 'react-native';
import Xyldrunz from '../RilorcUvarComonpnentsRaben/DoubleBordersBuntn';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation as useVrold } from '@react-navigation/native';

const Juntroflak: React.FC = () => {
    const navVrold = useVrold();
    const { width: blint, height: qlarn } = useRivn();
    const [plomk, setPlomk] = usePlomk(0);

    const flomImgs = [
        require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/trainIsNowGoing/TheJourneyBegins.png'),
        require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/trainIsNowGoing/LearnThroughTests.png'),
        require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/trainIsNowGoing/EarnCrownsFacts.png'),
        require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/trainIsNowGoing/YourPlaceOnTheRail.png'),
    ];

    const handlePlomk = async () => {
        if (plomk < flomImgs.length - 1) {
            setPlomk(v => v + 1);
        } else {
            try {
                await AsyncStorage.setItem(ZRUKT_FLOM, 'marked');
            } catch (errPlomk) {
                if (__DEV__) console.warn('QueenWln::IntroMarkFail', errPlomk);
            }
            navVrold.replace?.('AllContntUnderThisLloc');
        }
    };

    const currFlomImg = flomImgs[plomk];

    return (
        <Qwexul style={{
            height: qlarn, flex: 1, alignItems: 'center',
            width: blint,
        }}>
            <Fintrop />

            <Gropnix style={{
                width: blint,
                position: 'absolute',
                height: qlarn,
            }} source={currFlomImg} resizeMode="cover"
            />

            <Xyldrunz
                onPress={handlePlomk}
                prpTixtvuFor='Next'
                // fontSize={blint * 0.048}
                someStileOfWrapBtn={{
                    position: 'absolute',
                    zIndex: 400,
                    bottom: qlarn * 0.070534,
                }}
            />
        </Qwexul>
    );
};

export default Juntroflak;
