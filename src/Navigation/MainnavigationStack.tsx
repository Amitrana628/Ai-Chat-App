import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { useEffect, useState } from 'react';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth'
import { DrawerNavigation } from './DrawerNavigation';
import { AuthNavigationstack } from './AuthNavigationstack';

const Stack = createNativeStackNavigator();
export const MainnavigationStack = () => {
    const [user, setuser] = useState<FirebaseAuthTypes.User | null>(null);
    const isUserLoggedIn = () => {
        const unsubscribe = auth().onAuthStateChanged((user) => {
            setuser(user);
        });
        return unsubscribe;
    }
    useEffect(() => {
        isUserLoggedIn()
    }, [])
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {
                user ? (
                    <Stack.Screen name='App' component={DrawerNavigation} />

                ) :
                    (
                        <Stack.Screen name='Auth' component={AuthNavigationstack} />
                    )
            }


        </Stack.Navigator>
    )

}