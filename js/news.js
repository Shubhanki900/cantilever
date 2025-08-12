// News Functions for Cantilever News

// News state variables
let currentPage = 1;
let currentCategory = '';
let currentSort = 'publishedAt';
let currentQuery = '';
let allArticles = [];

// News API configuration
const API_KEY = 'YOUR_NEWS_API_KEY'; // Replace with your actual API key from newsapi.org
const BASE_URL = 'https://newsapi.org/v2';

// Sample news data for demonstration
const sampleNews = [
    {
        title: "Breaking: Technology Advances Reshape Global Markets",
        description: "Recent technological developments are creating new opportunities and challenges across various industries worldwide. Artificial intelligence and automation continue to transform traditional business models.",
        urlToImage: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400",
        publishedAt: "2024-08-12T10:00:00Z",
        source: { name: "Tech Today" },
        url: "https://example.com/tech-news-1",
        category: "technology"
    },
    {
        title: "Health Officials Announce New Wellness Guidelines",
        description: "New comprehensive health guidelines focus on preventive care and mental wellness support systems. The guidelines emphasize the importance of regular exercise and balanced nutrition.",
        urlToImage: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400",
        publishedAt: "2024-08-12T09:30:00Z",
        source: { name: "Health News" },
        url: "https://example.com/health-news-1",
        category: "health"
    },
    {
        title: "Global Business Summit Addresses Economic Trends",
        description: "World leaders and business executives gather to discuss emerging economic patterns and future strategies. Focus on sustainable development and digital transformation dominates discussions.",
        urlToImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
        publishedAt: "2024-08-12T09:00:00Z",
        source: { name: "Business Weekly" },
        url: "https://example.com/business-news-1",
        category: "business"
    },
    {
        title: "Scientific Discovery Opens New Research Possibilities",
        description: "Researchers make breakthrough discovery that could revolutionize understanding in multiple scientific fields. The discovery has implications for medicine, physics, and environmental science.",
        urlToImage: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400",
        publishedAt: "2024-08-12T08:30:00Z",
        source: { name: "Science Journal" },
        url: "https://example.com/science-news-1",
        category: "science"
    },
    {
        title: "Sports Championship Results Surprise Fans Worldwide",
        description: "Unexpected outcomes in major sporting events create excitement and discussion among fans globally. Underdog teams achieve remarkable victories in multiple competitions.",
        urlToImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400",
        publishedAt: "2024-08-12T08:00:00Z",
        source: { name: "Sports Central" },
        url: "https://example.com/sports-news-1",
        category: "sports"
    },
    {
        title: "Entertainment Industry Embraces New Digital Platforms",
        description: "Major entertainment companies announce partnerships with emerging digital platforms to reach new audiences. Streaming services continue to reshape content distribution.",
        urlToImage: "https://images.unsplash.com/photo-1489599117632-26bded3a8a4e?w=400",
        publishedAt: "2024-08-12T07:30:00Z",
        source: { name: "Entertainment Today" },
        url: "https://example.com/entertainment-news-1",
        category: "entertainment"
    },
    {
        title: "Climate Change Summit Reaches Historic Agreement",
        description: "International leaders sign comprehensive climate agreement addressing carbon emissions and renewable energy targets. The agreement includes specific timelines and accountability measures.",
        urlToImage: "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e5?w=400",
        publishedAt: "2024-08-12T07:00:00Z",
        source: { name: "Environmental Report" },
        url: "https://example.com/environment-news-1",
        category: "general"
    },
    {
        title: "Breakthrough in Quantum Computing Research",
        description: "Scientists achieve new milestone in quantum computing development, bringing practical applications closer to reality. The advancement could revolutionize data processing and encryption.",
        urlToImage: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400",
        publishedAt: "2024-08-12T06:30:00Z",
        source: { name: "Tech Research" },
        url: "https://example.com/quantum-news-1",
        category: "technology"
    }
];

/**
 * Load news articles based on current filters and search
 */
async function loadNews() {
    showLoading(true);
    
    try {
        let articles = [];
        
        // Check if we should use real API or sample data
        if (API_KEY && API_KEY !== 'YOUR_NEWS_API_KEY') {
            articles = await fetchFromAPI();
        } else {
            // Use sample data
            articles = [...sampleNews];
        }
        
        // Apply filters
        articles = applyFilters(articles);
        
        // Apply sorting
        articles = applySorting(articles);
        
        allArticles = articles;
        displayNews(articles);
        
    } catch (error) {
        console.error('Error loading news:', error);
        showNotification('Error loading news. Please try again.', 'error');
        
        // Fallback to sample data
        const articles = applyFilters([...sampleNews]);
        allArticles = applySorting(articles);
        displayNews(allArticles);
        
    } finally {
        showLoading(false);
    }
}

/**
 * Fetch news from News API
 * @returns {Promise<Array>} Array of news articles
 */
async function fetchFromAPI() {
    let url = `${BASE_URL}/top-headlines?apiKey=${API_KEY}&pageSize=20&page=${currentPage}`;
    
    if (currentCategory) {
        url += `&category=${currentCategory}`;
    }
    
    if (currentQuery) {
        url = `${BASE_URL}/everything?apiKey=${API_KEY}&q=${encodeURIComponent(currentQuery)}&pageSize=20&page=${currentPage}&sortBy=${currentSort}`;
    }
    
    const response = await fetch(url);
    
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.status !== 'ok') {
        throw new Error(data.message || 'API request failed');
    }
    
    return data.articles || [];
}

/**
 * Apply current filters to articles
 * @param {Array} articles - Array of articles to filter
 * @returns {Array} Filtered articles
 */
function applyFilters(articles) {
    let filtered = [...articles];
    
    // Filter by category
    if (currentCategory) {
        filtered = filtered.filter(article => 
            article.category === currentCategory
        );
    }
    
    // Filter by search query
    if (currentQuery) {
        const query = currentQuery.toLowerCase();
        filtered = filtered.filter(article => 
            (article.title && article.title.toLowerCase().includes(query)) ||
            (article.description && article.description.toLowerCase().includes(query)) ||
            (article.content && article.content.toLowerCase().includes(query))
        );
    }
    
    return filtered;
}

/**
 * Apply current sorting to articles
 * @param {Array} articles - Array of articles to sort
 * @returns {Array} Sorted articles
 */
function applySorting(articles) {
    const sorted = [...articles];
    
    switch (currentSort) {
        case 'publishedAt':
            sorted.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
            break;
        case 'popularity':
            // Sort by source name as a proxy for popularity
            sorted.sort((a, b) => (a.source?.name || '').localeCompare(b.source?.name || ''));
            break;
        case 'relevancy':
            // Keep original order as relevancy (for search results)
            break;
        default:
            sorted.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    }
    
    return sorted;
}

/**
 * Display news articles in the container
 * @param {Array} articles - Articles to display
 */
function displayNews(articles) {
    const container = document.getElementById('newsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (articles.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-12">
                <i class="fas fa-newspaper text-6xl text-gray-300 mb-4"></i>
                <h3 class="text-xl font-semibold text-gray-600 mb-2">No articles found</h3>
                <p class="text-gray-500">Try adjusting your search or filter criteria.</p>
            </div>
        `;
        return;
    }
    
    articles.forEach((article, index) => {
        if (article && article.title) {
            const articleElement = createArticleCard(article, index);
            container.appendChild(articleElement);
        }
    });
}

/**
 * Create article card element
 * @param {Object} article - Article data
 * @param {number} index - Article index
 * @returns {HTMLElement} Article card element
 */
function createArticleCard(article, index) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-lg shadow-md overflow-hidden card-hover';
    
    const publishedDate = formatDate(article.publishedAt);
    const isBreaking = index < 3; // First 3 articles are "breaking"
    const isSaved = isLoggedIn && typeof isArticleSaved === 'function' && isArticleSaved(article.title);
    
    // Sanitize content
    const title = sanitizeHTML(article.title || 'No title');
    const description = sanitizeHTML(article.description || 'No description available.');
    const sourceName = sanitizeHTML(article.source?.name || 'Unknown Source');
    const category = sanitizeHTML(article.category || 'news');
    
    card.innerHTML = `
        <div class="relative">
            <img src="${article.urlToImage || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400'}" 
                 alt="${title}" 
                 class="w-full h-48 object-cover"
                 onerror="this.src='https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400'">
            ${isBreaking ? '<div class="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold breaking-news">BREAKING</div>' : ''}
            <div class="absolute top-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                ${category.toUpperCase()}
            </div>
        </div>
        <div class="p-6">
            <div class="flex items-center justify-between mb-3">
                <span class="text-sm text-blue-600 font-semibold">${sourceName}</span>
                <span class="text-sm text-gray-500">${publishedDate}</span>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3 line-clamp-2">${title}</h3>
            <p class="text-gray-600 mb-4 line-clamp-3">${description}</p>
            <div class="flex justify-between items-center">
                <a href="${article.url || '#'}" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                    Read More <i class="fas fa-external-link-alt ml-1"></i>
                </a>
                <div class="flex space-x-2">
                    <button onclick="shareArticle('${article.url || '#'}', '${title.replace(/'/g, "\\'")}'" 
                            title="Share article"
                            class="text-gray-500 hover:text-blue-600 transition duration-300">
                        <i class="fas fa-share-alt"></i>
                    </button>
                    <button onclick="saveArticle(${index})" 
                            title="${isSaved ? 'Article saved' : 'Save article'}"
                            class="text-gray-500 hover:text-red-600 transition duration-300">
                        <i class="fas fa-bookmark ${isSaved ? 'text-red-600' : ''}"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

/**
 * Search for news articles
 */
function searchNews() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    currentQuery = searchInput.value.trim();
    currentPage = 1;
    loadNews();
    
    if (currentQuery) {
        showNotification(`Searching for: "${currentQuery}"`, 'info');
    }
}

/**
 * Filter news by category
 */
function filterByCategory() {
    const categoryFilter = document.getElementById('categoryFilter');
    if (!categoryFilter) return;
    
    currentCategory = categoryFilter.value;
    currentPage = 1;
    loadNews();
    
    if (currentCategory) {
        showNotification(`Filtering by category: ${currentCategory}`, 'info');
    } else {
        showNotification('Showing all categories', 'info');
    }
}

/**
 * Sort news articles
 */
function sortNews() {
    const sortFilter = document.getElementById('sortFilter');
    if (!sortFilter) return;
    
    currentSort = sortFilter.value;
    loadNews();
    
    const sortLabels = {
        'publishedAt': 'Latest',
        'popularity': 'Popularity',
        'relevancy': 'Relevancy'
    };
    
    showNotification(`Sorting by: ${sortLabels[currentSort] || currentSort}`, 'info');
}

/**
 * Refresh news articles
 */
function refreshNews() {
    currentPage = 1;
    loadNews();
    showNotification('News refreshed successfully!', 'success');
}

/**
 * Load more news articles
 */
function loadMoreNews() {
    currentPage++;
    showNotification('Loading more articles...', 'info');
    
    // In a real implementation, you would append new articles
    // For now, we'll just show a message
    setTimeout(() => {
        showNotification('No more articles to load', 'info');
    }, 1000);
}

/**
 * Clear all filters and search
 */
function clearFilters() {
    currentQuery = '';
    currentCategory = '';
    currentSort = 'publishedAt';
    currentPage = 1;
    
    // Reset UI elements
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    if (searchInput) searchInput.value = '';
    if (categoryFilter) categoryFilter.value = '';
    if (sortFilter) sortFilter.value = 'publishedAt';
    
    loadNews();
    showNotification('Filters cleared', 'info');
}

// Debounced search function
const debouncedSearch = debounce(searchNews, 300);

// Event listeners for search
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                searchNews();
            }
        });
        
        // Optional: Search as you type (debounced)
        // searchInput.addEventListener('input', debouncedSearch);
    }
});