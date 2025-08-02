import { parseUsernames, validateToken } from './inputParser.js';
import { checkMultipleUsers } from './apiChecker.js';
import { clearResults, updateResult, setLoading } from './uiRenderer.js';

// DOM Elements
const usernamesInput = document.getElementById('usernames');
const tokenInput = document.getElementById('token');
const checkButton = document.getElementById('checkButton');

/**
 * Handle the form submission
 * @param {Event} e - Submit event
 */
async function handleCheck(e) {
    e.preventDefault();
    
    const usernames = parseUsernames(usernamesInput.value);
    const token = tokenInput.value.trim();

    if (usernames.length === 0) {
        alert('Please enter at least one valid GitHub username');
        return;
    }

    if (token && !validateToken(token)) {
        alert('Invalid GitHub Personal Access Token format');
        return;
    }

    setLoading(true);
    clearResults();

    try {
        await checkMultipleUsers(usernames, token, updateResult);
    } catch (error) {
        console.error('Error checking repositories:', error);
        alert('An error occurred while checking repositories');
    } finally {
        setLoading(false);
    }
}

// Event Listeners
checkButton.addEventListener('click', handleCheck);
