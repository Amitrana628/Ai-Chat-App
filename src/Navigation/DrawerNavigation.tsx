import { createDrawerNavigator } from '@react-navigation/drawer'
import ChatAppScreen from '../screens/ChatAppScreen';

import CustomDrawer from '../components/CustomDrawer';
import About from '../screens/DrawerScreens/About';

// Create the drawer navigator
const Drawer = createDrawerNavigator();


export const DrawerNavigation = () => {
    return (
        <Drawer.Navigator

            drawerContent={(props) => <CustomDrawer{...props} />}
            screenOptions={{
                headerShown: false,       // We use our own AppHeader
                drawerPosition: 'left',   // Drawer slides from the left
                drawerStyle: {
                    backgroundColor: '#111111',
                    width: 260,
                },
                drawerLabelStyle: {
                    color: '#ffffff',
                    fontSize: 16,
                },
                drawerActiveTintColor: '#ffffff',
                drawerInactiveTintColor: '#aaaaaa',
            }}
        >
            {/* Home tab shows the main chat screen */}
            <Drawer.Screen name="Home" component={ChatAppScreen} />
            <Drawer.Screen name='About' component={About}/>
        </Drawer.Navigator>
    );
};