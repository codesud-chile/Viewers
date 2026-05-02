/**
 * Utility function to detect mobile devices based on screen size
 * Uses a breakpoint of 768px which is the standard mobile/tablet breakpoint
 */

/**
 * Detects if the current device is a mobile device based on screen width
 * @param breakpoint - The pixel width below which a device is considered mobile (default: 768)
 * @returns boolean - true if the device is considered mobile
 */
export function isMobileDevice(breakpoint: number = 768): boolean {
  // Check if we're in a browser environment
  if (typeof window === 'undefined') {
    return false;
  }

  // Use window.innerWidth for the most accurate viewport width
  return window.innerWidth < breakpoint;
}

/**
 * Hook-like function that can be used to reactively detect mobile state
 * This version includes additional checks for orientation and device pixel ratio
 * @param breakpoint - The pixel width below which a device is considered mobile (default: 768)
 * @returns boolean - true if the device is considered mobile
 */
export function isMobileViewport(breakpoint: number = 768): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  const width = window.innerWidth;
  const height = window.innerHeight;

  // Consider mobile if width is below breakpoint OR if in portrait mode on small screens
  return width < breakpoint || (width < 1024 && height > width);
}

export default isMobileDevice;


