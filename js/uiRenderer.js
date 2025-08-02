/**
 * Create a result card element for a single user check
 * @param {Object} result - The result object from the API check
 * @returns {HTMLElement} The created result card element
 */
function createResultCard(result) {
    const card = document.createElement('div');
    card.className = `result-card result-card--${result.status}`;
    
    const statusIcons = {
        success: '✅',
        error: '❌',
        warning: '⚠️'
    };

    card.innerHTML = `
        <div class="result-card__content">
            <span class="status-icon">${statusIcons[result.status]}</span>
            <span class="result-card__username">${result.username}</span>
        </div>
        <div class="result-card__message">${result.message}</div>
    `;

    return card;
}

/**
 * Update the rate limit information display
 * @param {string|null} remaining - Remaining API calls
 */
export function updateRateLimit(remaining) {
    const rateLimitElement = document.getElementById('rateLimit');
    const rateLimitInfo = document.querySelector('.rate-limit-info');
    
    if (remaining !== null) {
        rateLimitInfo.classList.remove('hidden');
        rateLimitElement.textContent = remaining;
    } else {
        rateLimitInfo.classList.add('hidden');
    }
}

/**
 * Clear all results from the results container
 */
export function clearResults() {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = '';
}

/**
 * Add or update a result in the results container
 * @param {string} username - GitHub username
 * @param {Object} result - Result object from the API check
 */
export function updateResult(username, result) {
    const resultsContainer = document.getElementById('results');
    const existingCard = resultsContainer.querySelector(`[data-username="${username}"]`);
    
    const card = createResultCard({ username, ...result });
    card.setAttribute('data-username', username);
    
    if (existingCard) {
        existingCard.replaceWith(card);
    } else {
        resultsContainer.appendChild(card);
    }
    
    if (result.rateLimitRemaining !== null) {
        updateRateLimit(result.rateLimitRemaining);
    }
}

/**
 * Toggle the loading state of the check button
 * @param {boolean} isLoading - Whether the app is in a loading state
 */
export function setLoading(isLoading) {
    const button = document.getElementById('checkButton');
    button.disabled = isLoading;
    button.textContent = isLoading ? 'Checking...' : 'Check Repos';
}
