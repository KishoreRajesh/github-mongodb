/**
 * Parse raw input text into an array of unique, valid GitHub usernames
 * @param {string} input - Raw input text with usernames separated by newlines
 * @returns {string[]} Array of cleaned usernames
 */
export function parseUsernames(input) {
    return input
        .split('\n')
        .map(username => username.trim())
        .filter(username => {
            // Basic GitHub username validation
            const isValid = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/.test(username);
            return username && isValid;
        })
        .filter((username, index, self) => self.indexOf(username) === index); // Remove duplicates
}

/**
 * Validate GitHub Personal Access Token format
 * @param {string} token - The PAT to validate
 * @returns {boolean} Whether the token format is valid
 */
export function validateToken(token) {
    return token === '' || /^ghp_[a-zA-Z0-9]{36}$/.test(token);
}
