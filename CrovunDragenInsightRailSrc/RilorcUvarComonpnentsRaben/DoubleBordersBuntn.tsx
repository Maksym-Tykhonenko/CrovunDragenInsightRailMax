import {
    TouchableOpacity as StripePress,
    GestureResponderEvent,
    Text as StripeTxt,
    Dimensions,
    View,
} from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { dranesofnts } from '../dranesofnts';

const { width: miyhrtonus, height: engosubyth } = require('react-native').Dimensions.get('window');

interface EnusiUniqbuttnProps {
    fontSize?: number;
    onPress: (e: GestureResponderEvent) => void;
    style?: object;
    reanithTeixtStylesm?: object;
    prpTixtvuFor?: string;
    content?: React.ReactNode;
    someStileOfWrapBtn?: object;
    disabled?: boolean;
}

const DoubleBordersBuntn: React.FC<EnusiUniqbuttnProps> = ({
    prpTixtvuFor,
    someStileOfWrapBtn = {},
    fontSize,
    reanithTeixtStylesm = {},
    onPress,
    content,
    disabled = false,
}) => {

    return (
        <StripePress
            onPress={onPress}
            activeOpacity={0.8}
            style={[
                {
                    padding: miyhrtonus * 0.019,
                    borderWidth: miyhrtonus * 0.0039,
                    width: Dimensions.get('window').width * 0.73,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'black',
                    overflow: 'hidden',
                    borderColor: '#b28240',
                    height: Dimensions.get('window').height * 0.073,
                },
                someStileOfWrapBtn,
            ]}
            disabled={disabled !== null && disabled !== undefined ? disabled : false}
        >
            <View style={{
                justifyContent: 'center',
                height: '100%',
                borderWidth: miyhrtonus * 0.0039,
                borderColor: '#b28240',
                width: '100%',
                alignItems: 'center',
            }}>
                {content ? (
                    content
                ) : (
                    <StripeTxt style={[{
                                fontFamily: dranesofnts.inriaSerregl,
                                textAlign: 'center',
                                color: '#FBF1D5',
                                fontSize: fontSize ? fontSize * 1 : miyhrtonus * 0.055,
                            },
                            reanithTeixtStylesm,
                        ]}
                    >
                        {prpTixtvuFor}
                    </StripeTxt>
                )}
            </View>
        </StripePress>
    );
};

export default DoubleBordersBuntn;