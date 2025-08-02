/**
 * Check if a file exists in a GitHub repository
 * @param {string} username - GitHub username
 * @param {string} token - GitHub Personal Access Token (optional)
 * @returns {Promise<Object>} Result object with status and rate limit info
 */
export async function checkFileExistence(username, token = '') {
    const url = `https://api.github.com/repos/${username}/getting-started-with-github-copilot/contents/README.md?ref=main`;
    
    const headers = {
        'Accept': 'application/vnd.github.v3+json'
    };
    
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    try {
        const response = await fetch(url, { headers });
        const rateLimitRemaining = response.headers.get('X-RateLimit-Remaining');
        
        if (response.status === 200) {
            return {
                status: 'success',
                message: 'File found',
                rateLimitRemaining
            };
        } else if (response.status === 404) {
            return {
                status: 'error',
                message: 'File not found',
                rateLimitRemaining
            };
        } else {
            const data = await response.json();
            return {
                status: 'warning',
                message: data.message || 'Unknown error',
                rateLimitRemaining
            };
        }
    } catch (error) {
        return {
            status: 'warning',
            message: 'Network error or invalid username',
            rateLimitRemaining: null
        };
    }
}

/**
 * Check multiple usernames in parallel
 * @param {string[]} usernames - Array of GitHub usernames
 * @param {string} token - GitHub Personal Access Token (optional)
 * @param {Function} onProgress - Callback for progress updates
 * @returns {Promise<Object[]>} Array of results
 */
export async function checkMultipleUsers(usernames, token, onProgress) {
    const results = [];
    
    for (const username of usernames) {
        const result = await checkFileExistence(username, token);
        results.push({ username, ...result });
        onProgress(username, result);
    }
    
    return results;
}
