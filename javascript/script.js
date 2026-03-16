/**
 * ========================================
 * THEME SWITCHER MODULE
 * ========================================
 * Handles switching between light and dark theme stylesheets
 * and persists the user's choice in localStorage
 */

/**
 * Switches the theme by changing the stylesheet link href
 * @param {string} themeUrl - The URL of the stylesheet to apply
 */
function toggleTheme(themeUrl) {
    // Get all link elements (first one should be the stylesheet)
    const stylesheets = document.getElementsByTagName('link');
    
    // Change the active stylesheet
    if (stylesheets.length > 0) {
        stylesheets[0].href = themeUrl;
    }

    // Save the user's theme preference to localStorage
    localStorage.setItem('theme', themeUrl);
}

/**
 * Apply the saved theme when the page loads
 * If no saved theme exists, the default (dark theme) will be used
 */
document.addEventListener('DOMContentLoaded', function () {
    // Retrieve the saved theme from localStorage
    const savedTheme = localStorage.getItem('theme');
    
    // If a theme was previously saved, apply it
    if (savedTheme) {
        const stylesheets = document.getElementsByTagName('link');
        if (stylesheets.length > 0) {
            stylesheets[0].href = savedTheme;
        }
    }
});



