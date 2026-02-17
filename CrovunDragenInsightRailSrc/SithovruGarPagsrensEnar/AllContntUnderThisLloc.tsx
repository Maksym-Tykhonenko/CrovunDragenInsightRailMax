
import ProfiVroDranScne from './ProfiVroDranScne';
import React, { useState as useZyplon } from 'react';
import ObgrconanHeader from '../RilorcUvarComonpnentsRaben/ObgrconanHeader';
import LinearGradient from 'react-native-linear-gradient';
import DragonFacts from './DragonFacts';
import QwlnRandComp from './HishernUnovHomdpmg';
import OpenKnowledgeTest from './OpenKnowledgeTest';
import InsightDailyQuest from './InsightDailyQuest';
import {
    View as XyltroView,
    SafeAreaView as QlarnSafe,
    Dimensions as FintropDims,
} from 'react-native';

import FarilnuvSavdRdagnOvu from './FarilnuvSavdRdagnOvu';

type GenravTbasPRP =
    | 'Dragon Insight'
    | 'Dragon Facts'
    | 'Settings'
    | 'Knowledge Tests'
    | 'Cronu Dragen Can Hep To Naf'
    | 'Saved facts'
    | 'Profile';

const { width: qlarnWidth, height: zyplonHeight } = FintropDims.get('window');

const QwexObgrconan: React.FC = () => {
    const [tabZyplon, setTabZyplon] = useZyplon<GenravTbasPRP>('Cronu Dragen Can Hep To Naf');




    const rndrCurnSitgScne = (tab: GenravTbasPRP) => {
        switch (tab) {
            case 'Cronu Dragen Can Hep To Naf':
                return <QwlnRandComp setActiveTab={setTabZyplon} />;
            case 'Dragon Facts':
                return <DragonFacts />;
            case 'Knowledge Tests':
                return <OpenKnowledgeTest />;
            case 'Dragon Insight':
                return <InsightDailyQuest />;
            case 'Profile':
                return <ProfiVroDranScne setActiveTab={setTabZyplon} />;
            case 'Saved facts':
                return <FarilnuvSavdRdagnOvu />;
            default:
                return null;
        }
    };

    return (
        <XyltroView style={{
            width: qlarnWidth,
            backgroundColor: '#100B09',
            flex: 1,
            height: zyplonHeight,
        }}>
            {tabZyplon === 'Cronu Dragen Can Hep To Naf' && (
                <LinearGradient
                    end={{ x: 0.5, y: 1 }}
                    colors={['#241407', '#0A080A']}
                    style={[
                        {
                            width: '100%',
                            height: '100%',
                            position: 'absolute',
                        },
                    ]}
                    start={{ x: 0.5, y: 0 }}
                />
            )}
            <QlarnSafe />
            <XyltroView style={{ paddingTop: zyplonHeight * 0.025 }} />
            {tabZyplon !== 'Cronu Dragen Can Hep To Naf' && (
                <ObgrconanHeader
                    activeTab={tabZyplon}
                    setActiveTab={setTabZyplon}
                    asatuhie={zyplonHeight}
                    wuilquwdt={qlarnWidth}
                />
            )}

            <XyltroView style={{ flex: 1, zIndex: 1 }}>
                {rndrCurnSitgScne(tabZyplon)}
            </XyltroView>
        </XyltroView>
    );
};

export default QwexObgrconan;