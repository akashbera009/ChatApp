import analytics from '@react-native-firebase/analytics';
import { NavigationContainerRef } from '@react-navigation/native';


export const initializeAnalytics = async () => {
  try {
    // Check if Firebase is initialized before using analytics
    const analyticsInstance = analytics();
    if (!analyticsInstance || !analyticsInstance.app) {
      console.log('Firebase Analytics not initialized, skipping initialization');
      return;
    }
    // Enable analytics collection
    await analyticsInstance.setAnalyticsCollectionEnabled(true);
    console.log('Firebase Analytics initialized');
  } catch (error) {
    // Don't throw - analytics initialization failure should not crash the app
    console.log('Error initializing Firebase Analytics (non-blocking):', error);
  }
};

export const setupScreenTracking = (navigationRef: NavigationContainerRef<any>) => {
  // Listen for navigation state changes
  navigationRef.addListener('state', () => {
    try {
      const currentRouteName = navigationRef.getCurrentRoute()?.name;
      const currentRouteParams = navigationRef.getCurrentRoute()?.params;

      if (currentRouteName) {
        // Track screen view with any route params as additional context
        logScreenView(currentRouteName);

        // Log additional screen information if params exist
        if (currentRouteParams) {
          // Use IIFE to handle async analytics call without blocking
          (async () => {
            try {
              const analyticsInstance = analytics();
              if (analyticsInstance && analyticsInstance.app) {
                await analyticsInstance.logEvent('screen_params', {
                  screen_name: currentRouteName,
                  params: JSON.stringify(currentRouteParams),
                });
              }
            } catch (error) {
              // Silently fail - don't block navigation
              console.log('Error logging screen params (non-blocking):', error);
            }
          })();
        }
      }
    } catch (error) {
      console.log('Error tracking screen in navigation container:', error);
    }
  });
};



/**
 * Track screen view in Firebase Analytics
 * @param screenName - Name of the screen to track
 * @param screenClass - Optional class name of the screen
 */
const logScreenView = async (screenName: string, screenClass?: string) => {
  try {
    // Check if Firebase is initialized before using analytics
    // This prevents "No firebase app default" errors
    const analyticsInstance = analytics();
    if (!analyticsInstance || !analyticsInstance.app) {
      console.log('Firebase Analytics not initialized, skipping screen view tracking');
      return;
    }

    // Use standard Firebase screen_view event
    await analyticsInstance.logScreenView({
      screen_name: screenName,
      screen_class: screenClass || screenName,
    });

    // Also log a custom event for more detailed tracking
    await analyticsInstance.logEvent('screen_viewed', {
      screen_name: screenName,
      screen_class: screenClass || screenName,
      timestamp: Date.now(),
    });

    console.log(`Screen view tracked: ${screenName}`);
  } catch (error) {
    // Silently fail - analytics should never block the app
    console.log('Error logging screen view (non-blocking):', error);
  }
};



/**
 * Track button press events in Firebase Analytics
 * @param buttonName - Name of the button pressed
 * @param screenName - Name of the screen where button was pressed
 * @param additionalParams - Optional additional parameters
 */
export const logButtonPress = async (buttonName: string, screenName: string, additionalParams?: Record<string, any>) => {
  try {
    // Check if Firebase is initialized before using analytics
    // This prevents "No firebase app default" errors
    const analyticsInstance = analytics();
    if (!analyticsInstance || !analyticsInstance.app) {
      console.log('Firebase Analytics not initialized, skipping button press tracking');
      return;
    }

    // Use Firebase's standard "select_content" event for button presses
    await analyticsInstance.logSelectContent({
      content_type: 'button',
      item_id: buttonName,
    });

    // Also log a custom event for more detailed tracking
    await analyticsInstance.logEvent('button_press', {
      button_name: buttonName,
      screen_name: screenName,
      ...additionalParams,
    });

    console.log(`Button press tracked: ${buttonName} on ${screenName}`);
  } catch (error) {
    // Silently fail - analytics should never block main functionality
    console.log('Error logging button press (non-blocking):', error);
  }
};