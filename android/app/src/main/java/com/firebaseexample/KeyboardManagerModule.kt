package com.firebaseexample

import android.view.WindowManager
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class KeyboardManagerModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "KeyboardManager"
    }

    @ReactMethod
    fun setAdjustResize() {
        reactContext.currentActivity?.runOnUiThread {
            reactContext.currentActivity?.window?.setSoftInputMode(
                WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE
            )
        }
    }

    @ReactMethod
    fun setAdjustPan() {
        reactContext.currentActivity?.runOnUiThread {
            reactContext.currentActivity?.window?.setSoftInputMode(
                WindowManager.LayoutParams.SOFT_INPUT_ADJUST_PAN
            )
        }
    }

    @ReactMethod
    fun setAdjustNothing() {
        reactContext.currentActivity?.runOnUiThread {
            reactContext.currentActivity?.window?.setSoftInputMode(
                WindowManager.LayoutParams.SOFT_INPUT_ADJUST_NOTHING
            )
        }
    }
}