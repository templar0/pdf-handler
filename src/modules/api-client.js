/**
 * OpenRouter API Client for PDF Text Summarization
 * Uses DeepSeek V3.1 free model for Korean text analysis
 */

const APIClient = {
    // API Configuration
    endpoint: 'https://openrouter.ai/api/v1/chat/completions',
    model: 'deepseek/deepseek-chat-v3-0324:free',
    maxTokensPerChunk: 6000, // Conservative limit for free tier
    maxRetries: 3,
    retryDelay: 1000, // 1 second initial delay

    // LocalStorage keys
    storageKeys: {
        apiKey: 'pdf_summarizer_api_key'
    },

    /**
     * Main summarization function
     * @param {string} text - Text to summarize
     * @param {string} apiKey - OpenRouter API key (optional, uses stored key if not provided)
     * @returns {Promise<Object>} Summarization result
     */
    async summarize(text, apiKey = null) {
        try {
            // Get API key from parameter or LocalStorage
            const key = apiKey || this.getStoredApiKey();
            if (!key) {
                throw new Error('API 키가 설정되지 않았습니다. API 키를 먼저 저장해주세요.');
            }

            // Validate text input
            if (!text || text.trim().length === 0) {
                throw new Error('요약할 텍스트가 비어있습니다.');
            }

            // Check text length and decide processing strategy
            const estimatedTokens = this.estimateTokens(text);
            console.log(`Estimated tokens: ${estimatedTokens}`);

            let result;
            if (estimatedTokens > this.maxTokensPerChunk) {
                // Long text: chunk and process
                console.log('Text too long, using chunked processing...');
                result = await this.summarizeInChunks(text, key);
            } else {
                // Short text: process directly
                console.log('Processing text directly...');
                result = await this.summarizeSingle(text, key);
            }

            return result;
        } catch (error) {
            console.error('Summarization error:', error);
            throw this.handleError(error);
        }
    },

    /**
     * Summarize single text block
     * @param {string} text - Text to summarize
     * @param {string} apiKey - OpenRouter API key
     * @returns {Promise<Object>} Summarization result
     */
    async summarizeSingle(text, apiKey) {
        const prompt = this.buildPrompt(text);
        const response = await this.makeApiRequest(prompt, apiKey);
        return this.parseResponse(response);
    },

    /**
     * Summarize long text by splitting into chunks
     * @param {string} text - Long text to summarize
     * @param {string} apiKey - OpenRouter API key
     * @returns {Promise<Object>} Combined summarization result
     */
    async summarizeInChunks(text, apiKey) {
        // Split text into chunks
        const chunks = this.splitIntoChunks(text);
        console.log(`Split text into ${chunks.length} chunks`);

        // Process each chunk
        const chunkSummaries = [];
        for (let i = 0; i < chunks.length; i++) {
            console.log(`Processing chunk ${i + 1}/${chunks.length}...`);
            try {
                const prompt = this.buildChunkPrompt(chunks[i], i + 1, chunks.length);
                const response = await this.makeApiRequest(prompt, apiKey);
                const parsed = this.parseResponse(response);
                chunkSummaries.push(parsed);

                // Rate limiting: wait between requests
                if (i < chunks.length - 1) {
                    await this.sleep(500);
                }
            } catch (error) {
                console.error(`Error processing chunk ${i + 1}:`, error);
                // Continue with other chunks even if one fails
                chunkSummaries.push({
                    summary: `[청크 ${i + 1} 처리 실패]`,
                    keywords: [],
                    category: '알 수 없음'
                });
            }
        }

        // Combine chunk summaries
        return await this.combineSummaries(chunkSummaries, apiKey);
    },

    /**
     * Make API request to OpenRouter with retry logic
     * @param {string} prompt - Prompt to send
     * @param {string} apiKey - OpenRouter API key
     * @param {number} retryCount - Current retry attempt
     * @returns {Promise<string>} API response content
     */
    async makeApiRequest(prompt, apiKey, retryCount = 0) {
        try {
            const response = await fetch(this.endpoint, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': window.location.origin,
                    'X-Title': 'AI PDF Summarizer'
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: [
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    temperature: 0.3, // Lower temperature for more consistent summaries
                    max_tokens: 2000,
                    top_p: 0.9,
                    frequency_penalty: 0.0,
                    presence_penalty: 0.0
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));

                // Handle rate limiting with retry
                if (response.status === 429 && retryCount < this.maxRetries) {
                    const delay = this.retryDelay * Math.pow(2, retryCount);
                    console.log(`Rate limited. Retrying in ${delay}ms... (attempt ${retryCount + 1}/${this.maxRetries})`);
                    await this.sleep(delay);
                    return this.makeApiRequest(prompt, apiKey, retryCount + 1);
                }

                throw new Error(errorData.error?.message || `API 요청 실패: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();

            if (!data.choices || !data.choices[0] || !data.choices[0].message) {
                throw new Error('API 응답 형식이 올바르지 않습니다.');
            }

            return data.choices[0].message.content;
        } catch (error) {
            if (retryCount < this.maxRetries && this.isRetriableError(error)) {
                const delay = this.retryDelay * Math.pow(2, retryCount);
                console.log(`Request failed. Retrying in ${delay}ms... (attempt ${retryCount + 1}/${this.maxRetries})`);
                await this.sleep(delay);
                return this.makeApiRequest(prompt, apiKey, retryCount + 1);
            }
            throw error;
        }
    },

    /**
     * Build summarization prompt for single text
     * @param {string} text - Text to summarize
     * @returns {string} Formatted prompt
     */
    buildPrompt(text) {
        return `다음 텍스트를 분석하여 요약해주세요. 반드시 JSON 형식으로만 응답하세요.

텍스트:
"""
${text}
"""

다음 형식의 JSON으로 응답하세요:
{
    "summary": "핵심 내용을 3-5문장으로 요약 (한국어)",
    "keywords": ["키워드1", "키워드2", "키워드3", "키워드4", "키워드5"],
    "category": "문서의 주요 카테고리 (예: 기술문서, 비즈니스, 학술논문, 법률, 교육자료 등)",
    "wordCount": 원본 텍스트의 대략적인 단어 수 (숫자)
}

주의사항:
1. summary는 반드시 한국어로 작성하고, 문서의 핵심 내용과 주요 포인트를 포함해야 합니다.
2. keywords는 텍스트에서 가장 중요한 5개 키워드를 추출하세요.
3. category는 문서의 주제나 분야를 나타내는 간단한 카테고리입니다.
4. wordCount는 대략적인 값으로 충분합니다.
5. JSON 형식 외의 다른 텍스트는 절대 포함하지 마세요.`;
    },

    /**
     * Build prompt for chunk summarization
     * @param {string} chunk - Text chunk to summarize
     * @param {number} chunkIndex - Current chunk number
     * @param {number} totalChunks - Total number of chunks
     * @returns {string} Formatted prompt
     */
    buildChunkPrompt(chunk, chunkIndex, totalChunks) {
        return `다음은 긴 문서의 일부입니다 (${chunkIndex}/${totalChunks} 부분). 이 부분을 요약해주세요. 반드시 JSON 형식으로만 응답하세요.

텍스트:
"""
${chunk}
"""

다음 형식의 JSON으로 응답하세요:
{
    "summary": "이 부분의 핵심 내용 요약 (2-3문장, 한국어)",
    "keywords": ["이 부분의 주요 키워드 3-5개"],
    "category": "이 부분의 주제"
}

주의사항:
1. 이 부분의 내용만 요약하세요.
2. JSON 형식 외의 다른 텍스트는 포함하지 마세요.`;
    },

    /**
     * Combine multiple chunk summaries into one
     * @param {Array<Object>} chunkSummaries - Array of chunk summary objects
     * @param {string} apiKey - OpenRouter API key
     * @returns {Promise<Object>} Combined summary
     */
    async combineSummaries(chunkSummaries, apiKey) {
        const combinedText = chunkSummaries
            .map((summary, index) => `[부분 ${index + 1}] ${summary.summary}`)
            .join('\n\n');

        const allKeywords = [...new Set(chunkSummaries.flatMap(s => s.keywords || []))];

        const prompt = `다음은 긴 문서를 여러 부분으로 나누어 요약한 결과입니다. 이를 종합하여 전체 문서의 최종 요약을 만들어주세요.

부분 요약들:
"""
${combinedText}
"""

추출된 키워드: ${allKeywords.join(', ')}

다음 형식의 JSON으로 최종 요약을 제공하세요:
{
    "summary": "전체 문서의 핵심 내용을 5-7문장으로 종합 요약 (한국어)",
    "keywords": ["전체 문서의 가장 중요한 키워드 5-7개"],
    "category": "전체 문서의 주요 카테고리",
    "wordCount": ${chunkSummaries.reduce((sum, s) => sum + (s.wordCount || 0), 0)}
}

주의사항:
1. 모든 부분의 내용을 고려하여 전체적인 맥락을 파악하세요.
2. 중복되는 내용은 통합하고 가장 중요한 정보를 강조하세요.
3. JSON 형식 외의 다른 텍스트는 포함하지 마세요.`;

        const response = await this.makeApiRequest(prompt, apiKey);
        return this.parseResponse(response);
    },

    /**
     * Parse API response and extract JSON
     * @param {string} response - API response content
     * @returns {Object} Parsed result object
     */
    parseResponse(response) {
        try {
            // Try to extract JSON from response
            const jsonMatch = response.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                throw new Error('응답에서 JSON을 찾을 수 없습니다.');
            }

            const parsed = JSON.parse(jsonMatch[0]);

            // Validate required fields
            if (!parsed.summary || !parsed.keywords || !parsed.category) {
                throw new Error('응답 형식이 올바르지 않습니다.');
            }

            // Ensure keywords is an array
            if (!Array.isArray(parsed.keywords)) {
                parsed.keywords = [];
            }

            // Ensure wordCount is a number
            if (typeof parsed.wordCount !== 'number') {
                parsed.wordCount = 0;
            }

            return parsed;
        } catch (error) {
            console.error('Response parsing error:', error);
            console.error('Raw response:', response);

            // Return fallback object
            return {
                summary: '요약을 생성할 수 없습니다. 응답 형식 오류가 발생했습니다.',
                keywords: [],
                category: '알 수 없음',
                wordCount: 0,
                error: error.message
            };
        }
    },

    /**
     * Split long text into manageable chunks
     * @param {string} text - Text to split
     * @returns {Array<string>} Array of text chunks
     */
    splitIntoChunks(text) {
        const estimatedTokens = this.estimateTokens(text);
        const numChunks = Math.ceil(estimatedTokens / this.maxTokensPerChunk);

        // Split by approximate character count
        const charsPerChunk = Math.ceil(text.length / numChunks);
        const chunks = [];

        for (let i = 0; i < numChunks; i++) {
            const start = i * charsPerChunk;
            let end = Math.min(start + charsPerChunk, text.length);

            // Try to break at sentence boundaries for better context
            if (end < text.length) {
                const nextPeriod = text.indexOf('.', end);
                const nextNewline = text.indexOf('\n', end);

                if (nextPeriod > 0 && nextPeriod < end + 200) {
                    end = nextPeriod + 1;
                } else if (nextNewline > 0 && nextNewline < end + 200) {
                    end = nextNewline + 1;
                }
            }

            chunks.push(text.slice(start, end).trim());
        }

        return chunks.filter(chunk => chunk.length > 0);
    },

    /**
     * Estimate token count from text
     * @param {string} text - Text to estimate
     * @returns {number} Estimated token count
     */
    estimateTokens(text) {
        // Rough estimation: ~4 characters per token for English, ~2 for Korean
        const koreanChars = (text.match(/[\u3131-\uD79D]/g) || []).length;
        const otherChars = text.length - koreanChars;
        return Math.ceil(koreanChars / 2 + otherChars / 4);
    },

    /**
     * Test API key validity
     * @param {string} apiKey - OpenRouter API key to test
     * @returns {Promise<boolean>} True if key is valid
     */
    async testApiKey(apiKey) {
        try {
            const testPrompt = 'Hello, please respond with "OK" if you receive this message.';
            await this.makeApiRequest(testPrompt, apiKey);
            return true;
        } catch (error) {
            console.error('API key test failed:', error);
            return false;
        }
    },

    /**
     * Store API key in LocalStorage
     * @param {string} apiKey - API key to store
     */
    storeApiKey(apiKey) {
        try {
            localStorage.setItem(this.storageKeys.apiKey, apiKey);
            console.log('API key stored successfully');
        } catch (error) {
            console.error('Failed to store API key:', error);
            throw new Error('API 키 저장에 실패했습니다.');
        }
    },

    /**
     * Get stored API key from LocalStorage
     * @returns {string|null} Stored API key or null
     */
    getStoredApiKey() {
        try {
            return localStorage.getItem(this.storageKeys.apiKey);
        } catch (error) {
            console.error('Failed to retrieve API key:', error);
            return null;
        }
    },

    /**
     * Clear stored API key from LocalStorage
     */
    clearStoredApiKey() {
        try {
            localStorage.removeItem(this.storageKeys.apiKey);
            console.log('API key cleared successfully');
        } catch (error) {
            console.error('Failed to clear API key:', error);
        }
    },

    /**
     * Handle and format errors
     * @param {Error} error - Error object
     * @returns {Error} Formatted error
     */
    handleError(error) {
        if (error.message.includes('API 키')) {
            return new Error('API 키 오류: ' + error.message);
        } else if (error.message.includes('429') || error.message.includes('rate limit')) {
            return new Error('요청 한도 초과: 잠시 후 다시 시도해주세요.');
        } else if (error.message.includes('401') || error.message.includes('403')) {
            return new Error('인증 실패: API 키를 확인해주세요.');
        } else if (error.message.includes('network') || error.message.includes('fetch')) {
            return new Error('네트워크 오류: 인터넷 연결을 확인해주세요.');
        } else {
            return new Error('요약 실패: ' + error.message);
        }
    },

    /**
     * Check if error is retriable
     * @param {Error} error - Error to check
     * @returns {boolean} True if error is retriable
     */
    isRetriableError(error) {
        const retriablePatterns = [
            'network',
            'fetch',
            'timeout',
            'ECONNRESET',
            'ETIMEDOUT'
        ];

        return retriablePatterns.some(pattern =>
            error.message.toLowerCase().includes(pattern.toLowerCase())
        );
    },

    /**
     * Sleep utility for delays
     * @param {number} ms - Milliseconds to sleep
     * @returns {Promise<void>}
     */
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = APIClient;
}
