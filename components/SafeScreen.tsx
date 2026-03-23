import React, { Children, Component } from 'react'
import { Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const SafeScreen = ({ children }: { children: React.ReactNode }) => {
    const insets=useSafeAreaInsets();
    return (
        <View style={{ paddingTop: insets.top, paddingBottom: insets.bottom, paddingLeft: insets.left, paddingRight: insets.right, flex: 1 }}>
            {children}
        </View>
    )
}

export default SafeScreen
