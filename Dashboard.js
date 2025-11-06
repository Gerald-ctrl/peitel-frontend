    import * as React from 'react'
    import {NavigationContainer} from '@react-navigation/native';
    import {createNativeStackNavigator} from '@react-navigation/native-stack';

    import Homepage from './screens/Homepage';
    import RegisterPage from './screens/RegisterPage';
    import ReviewPage from './screens/ReviewPage';
    import UserListPage from './screens/UserListPage';
    import EditUserPage from './screens/EditUserPage';
    const Stack = createNativeStackNavigator();

    export default function Dashboard() {
        return (
            <NavigationContainer>
                <Stack.Navigator initialRouteName="Home">
                    <Stack.Screen name="Home" component={Homepage}/>
                    <Stack.Screen name="Registration" component={RegisterPage}/>
                    <Stack.Screen name="Review" component={ReviewPage}/>
                    <Stack.Screen name="UserList" component={UserListPage}/>
                    <Stack.Screen name="EditUser" component={EditUserPage}/>
                </Stack.Navigator>
            </NavigationContainer>
        )
    }