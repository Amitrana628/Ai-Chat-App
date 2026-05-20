import { isAndroid, isIOS } from "@react-native-firebase/app/dist/module/common";
import { useEffect, useState } from "react";
import { Keyboard, KeyboardEvent } from "react-native";

const keyboardShowEvent = isIOS ? "keyboardWillShow" : "keyboardDidShow";
const keyboardHideEvent = isIOS ? 'keyboardWillHide' : "keyboardDidHide";

export const useKeyboardState = () => {

    const [isKeyboardVisible, setKeyboardVisible] = useState(false);
    const [isKeyboardHeight, setKeyboardHeight] = useState(0);
    useEffect(() => {

        //Show Keyboard event
        const showSubscription = Keyboard.addListener(
            keyboardShowEvent,
            (event: KeyboardEvent) => {
                setKeyboardVisible(true);
                setKeyboardHeight(event.endCoordinates.height)
            }
        )
        // Hide Keyboard event

        const hideSubscription = Keyboard.addListener(
            keyboardHideEvent,
            (event: KeyboardEvent) => {
                setKeyboardVisible(false);
                setKeyboardHeight(0)
            }
        )

        return () => {
            showSubscription.remove()
            hideSubscription.remove();
        }


    }, [])
    return { isKeyboardVisible, isKeyboardHeight }
}