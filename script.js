// Blog post data
let blogPosts = [
    {
        id: 1,
        title: "The Sound of Silence: A Timeless Classic",
        date: "October 26, 1964",
        author: "Simon & Garfunkel",
        content: `"The Sound of Silence" is one of Simon & Garfunkel's most iconic songs, known for its haunting melody and poignant lyrics. Written by Paul Simon, the song reflects themes of alienation and the inability of people to communicate effectively.

Initially released in an acoustic version on their debut album, *Wednesday Morning, 3 A.M.*, it didn't gain significant traction until a remixed electric version was released in 1965, becoming a massive hit and propelling the duo to stardom.

The song's enduring popularity speaks to its universal themes and Simon's masterful songwriting. Its influence can be heard in countless songs that followed, making it a true classic of American popular music.`
    },
    {
        id: 2,
        title: "Graceland: Paul Simon's Masterpiece",
        date: "August 25, 1986",
        author: "Paul Simon",
        content: `Paul Simon's 1986 album *Graceland* is a groundbreaking work that blended pop, rock, and mbaqanga music from South Africa. The album was a critical and commercial success, winning the Grammy Award for Album of the Year in 1987.

Featuring collaborations with South African artists like Ladysmith Black Mambazo, *Graceland* introduced a new sound to a global audience and remains a testament to Simon's innovative musical vision.

The album was recorded during the apartheid era, which sparked some controversy, but Simon's respectful collaboration with South African musicians helped bring their music to international attention and provided them with much-needed income and exposure.`
    },
    {
        id: 3,
        title: "Bridge Over Troubled Water: A Song of Hope",
        date: "January 26, 1970",
        author: "Simon & Garfunkel",
        content: `"Bridge Over Troubled Water" stands as one of the most beloved songs in popular music history. Written by Paul Simon and featuring Art Garfunkel's soaring vocals, the song became Simon & Garfunkel's biggest hit and their final studio collaboration.

The song's gospel-influenced arrangement and uplifting message of support and comfort resonated with audiences worldwide. It spent six weeks at number one on the Billboard Hot 100 and won multiple Grammy Awards.

Ironically, this song about friendship and support marked the end of Simon & Garfunkel's partnership, as tensions between the duo had reached a breaking point during the recording of the album.`
    }
];

// DOM elements
const blogPostsContainer = document.getElementById('blog-posts');
const addPostForm = document.querySelector('.add-post-form');

// Initialize the blog
document.addEventListener('DOMContentLoaded', function() {
    renderBlogPosts();
    createFloatingActionButton();
    setupFormHandlers();
});

// Render all blog posts
function renderBlogPosts() {
    blogPostsContainer.innerHTML = '';
    
    blogPosts.forEach(post => {
        const postElement = createPostElement(post);
        blogPostsContainer.appendChild(postElement);
    });
}

// Create a single blog post element
function createPostElement(post) {
    const article = document.createElement('article');
    article.className = 'blog-post';
    article.innerHTML = `
        <h2>${post.title}</h2>
        <p class="post-meta">Posted on ${post.date} by ${post.author}</p>
        <p>${post.content.split('\n')[0]}</p>
        <button class="read-more" onclick="toggleFullPost(${post.id})">Read More</button>
        <div class="full-content" style="display: none;">
            ${post.content.split('\n').slice(1).map(paragraph => `<p>${paragraph}</p>`).join('')}
        </div>
    `;
    
    return article;
}

// Toggle full post content
function toggleFullPost(postId) {
    const post = blogPosts.find(p => p.id === postId);
    const postElement = event.target.closest('.blog-post');
    const fullContent = postElement.querySelector('.full-content');
    const readMoreBtn = postElement.querySelector('.read-more');
    
    if (fullContent.style.display === 'none') {
        fullContent.style.display = 'block';
        readMoreBtn.textContent = 'Read Less';
        readMoreBtn.style.background = 'linear-gradient(45deg, #e74c3c, #c0392b)';
    } else {
        fullContent.style.display = 'none';
        readMoreBtn.textContent = 'Read More';
        readMoreBtn.style.background = 'linear-gradient(45deg, #667eea, #764ba2)';
    }
}

// Create floating action button
function createFloatingActionButton() {
    const fab = document.createElement('button');
    fab.className = 'fab';
    fab.innerHTML = '+';
    fab.title = 'Add New Post';
    fab.onclick = toggleAddPostForm;
    document.body.appendChild(fab);
}

// Toggle add post form
function toggleAddPostForm() {
    if (!addPostForm) {
        createAddPostForm();
    }
    
    const form = document.querySelector('.add-post-form');
    if (form.style.display === 'none' || !form.style.display) {
        form.style.display = 'block';
        form.scrollIntoView({ behavior: 'smooth' });
    } else {
        form.style.display = 'none';
    }
}

// Create add post form
function createAddPostForm() {
    const formHTML = `
        <div class="add-post-form">
            <h3>Add New Blog Post</h3>
            <form id="new-post-form">
                <div class="form-group">
                    <label for="post-title">Title:</label>
                    <input type="text" id="post-title" required>
                </div>
                <div class="form-group">
                    <label for="post-author">Author:</label>
                    <input type="text" id="post-author" required>
                </div>
                <div class="form-group">
                    <label for="post-content">Content:</label>
                    <textarea id="post-content" required placeholder="Write your blog post content here..."></textarea>
                </div>
                <button type="submit" class="btn">Add Post</button>
                <button type="button" class="btn btn-secondary" onclick="toggleAddPostForm()">Cancel</button>
            </form>
        </div>
    `;
    
    blogPostsContainer.insertAdjacentHTML('afterbegin', formHTML);
}

// Setup form handlers
function setupFormHandlers() {
    document.addEventListener('submit', function(e) {
        if (e.target.id === 'new-post-form') {
            e.preventDefault();
            addNewPost();
        }
    });
}

// Add new blog post
function addNewPost() {
    const title = document.getElementById('post-title').value;
    const author = document.getElementById('post-author').value;
    const content = document.getElementById('post-content').value;
    
    if (!title || !author || !content) {
        alert('Please fill in all fields');
        return;
    }
    
    const newPost = {
        id: blogPosts.length + 1,
        title: title,
        date: new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        }),
        author: author,
        content: content
    };
    
    blogPosts.unshift(newPost); // Add to beginning of array
    
    // Clear form
    document.getElementById('new-post-form').reset();
    toggleAddPostForm();
    
    // Re-render posts
    renderBlogPosts();
    
    // Animate new post
    const newPostElement = blogPostsContainer.querySelector('.blog-post');
    newPostElement.classList.add('new-post');
    
    // Show success message
    showNotification('Blog post added successfully!');
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #27ae60, #2ecc71);
        color: white;
        padding: 1rem 2rem;
        border-radius: 25px;
        box-shadow: 0 5px 15px rgba(39, 174, 96, 0.4);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Search functionality
function addSearchFeature() {
    const searchHTML = `
        <div class="search-container" style="margin-bottom: 2rem;">
            <input type="text" id="search-input" placeholder="Search blog posts..." 
                   style="width: 100%; padding: 0.8rem; border: 2px solid #ecf0f1; border-radius: 25px; font-size: 1rem;">
        </div>
    `;
    
    blogPostsContainer.insertAdjacentHTML('afterbegin', searchHTML);
    
    document.getElementById('search-input').addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const filteredPosts = blogPosts.filter(post => 
            post.title.toLowerCase().includes(searchTerm) ||
            post.content.toLowerCase().includes(searchTerm) ||
            post.author.toLowerCase().includes(searchTerm)
        );
        
        renderFilteredPosts(filteredPosts);
    });
}

// Render filtered posts
function renderFilteredPosts(posts) {
    const searchContainer = document.querySelector('.search-container');
    const addPostFormElement = document.querySelector('.add-post-form');
    
    // Clear existing posts but keep search and form
    blogPostsContainer.innerHTML = '';
    
    if (searchContainer) {
        blogPostsContainer.appendChild(searchContainer);
    }
    
    if (addPostFormElement) {
        blogPostsContainer.appendChild(addPostFormElement);
    }
    
    if (posts.length === 0) {
        const noResults = document.createElement('div');
        noResults.innerHTML = '<p style="text-align: center; color: white; font-size: 1.2rem; margin: 2rem 0;">No posts found matching your search.</p>';
        blogPostsContainer.appendChild(noResults);
        return;
    }
    
    posts.forEach(post => {
        const postElement = createPostElement(post);
        blogPostsContainer.appendChild(postElement);
    });
}

// Initialize search feature when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        addSearchFeature();
    }, 100);
});

