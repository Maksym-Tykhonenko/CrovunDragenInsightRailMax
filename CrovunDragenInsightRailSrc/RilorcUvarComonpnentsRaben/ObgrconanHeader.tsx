import React from 'react';
import {
    View as Stanuiewbo,
    TouchableOpacity,
    Image,
    Text,
} from 'react-native';
import { dranesofnts } from '../dranesofnts';

type Props = {
    wuilquwdt: number;
    asatuhie: number;
    setActiveTab: (tab: any) => void;
    activeTab: string;
};

const ObgrconanHeader: React.FC<Props> = ({ wuilquwdt, asatuhie, setActiveTab, activeTab }) => (
    <Stanuiewbo style={{
        width: wuilquwdt * 0.9304324,
        height: asatuhie * 0.07031285,
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: wuilquwdt * 0.025,
        borderColor: '#b28240',
        borderWidth: wuilquwdt * 0.0039,
        alignItems: 'center',
    }}>
        <TouchableOpacity style={{
            width: wuilquwdt * 0.1,
            height: wuilquwdt * 0.1,
            alignItems: 'center',
            justifyContent: 'center',
        }} onPress={() => {
            if (activeTab === 'Saved facts') setActiveTab('Profile')
            else setActiveTab('Cronu Dragen Can Hep To Naf')
        }}>
            <Image
                source={require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/gonazad.png')}
                style={{
                    width: wuilquwdt * 0.064,
                    height: wuilquwdt * 0.064,
                    resizeMode: 'contain',
                }}
            />
        </TouchableOpacity>

        <Text
            style={{
                fontSize: wuilquwdt * 0.055,
                textAlign: 'center',
                color: '#FBF1D5',
                fontFamily: dranesofnts.inriaSerold
            }}
        >
            {activeTab}
        </Text>

        <Image
            source={require('../CrovunDragenInsightRailAssets/InistRalivorImiagsSird/graqncron.png')}
            style={{
                width: wuilquwdt * 0.1,
                height: wuilquwdt * 0.1,
                resizeMode: 'contain',
            }}
        />
    </Stanuiewbo>
);

export default ObgrconanHeader;
