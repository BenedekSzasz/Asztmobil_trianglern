import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import CoolButton from './CoolButton'

const Body = () => {
    const [base, setBase] = React.useState('')
    const [height, setHeight] =  React.useState('')
    const [area, setArea] = React.useState('')

    function startCalculation() {
        console.log('Számítás indul....')
        const result = Number(base) * Number(height) / 2;
        console.log(result)
        setArea(String(result))
    }

    return (
        <View style={styles.container}>
            <Text style={styles.textNice}>
                Háromszög Területe
            </Text>
            <Text style={styles.text}>Alap</Text>
            <TextInput
                style={styles.input}
                keyboardType='number'
                onChangeText={ text => setBase(text)}
            />
            <Text style={styles.text}>Magasság</Text>
            <TextInput
                style={styles.input}
                keyboardType='number'
                onChangeText={ text => setHeight(text)}
            />

            <CoolButton 
            title="Számít"
            onPress={startCalculation} />
            <Text style={styles.text}>Terület</Text>
            <TextInput
                style={styles.input}
                readOnly
                value={area}
            />
               
        </View>
    )
}

export default Body

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        width: '100%',
    },
    text: {
        fontSize: 22,
        alignItems: 'center',
        justifyContent: 'center'
    },
    input: {
        backgroundColor: 'yellow',
        margin: 5,
        fontSize: 25
    },
    textNice: {
        fontSize: 22,
        alignContent: 'center',
        justifyContent: 'center',
        marginBottom: 10
    }
})