const posts = [
    { content: 'Just launched my new website! Check it out and let me know what you think 🚀', likes: 234, comments: 45, shares: 12, time: '2h ago', hasImage: true, emoji: '🚀' },
    { content: 'Working on some exciting new projects. Stay tuned! 💻✨', likes: 189, comments: 23, shares: 8, time: '5h ago', hasImage: false },
    { content: 'Beautiful sunset today 🌅 Sometimes you just need to stop and appreciate the moment.', likes: 456, comments: 67, shares: 34, time: '1d ago', hasImage: true, emoji: '🌅' },
    { content: 'Coffee and code - the perfect combination! ☕💻', likes: 312, comments: 41, shares: 19, time: '2d ago', hasImage: true, emoji: '☕' },
    { content: 'New blog post is live! Check out my thoughts on modern web development. Link in bio 📝', likes: 523, comments: 89, shares: 45, time: '3d ago', hasImage: false },
    { content: 'Weekend vibes! 🎉 What are you all up to?', likes: 278, comments: 52, shares: 21, time: '4d ago', hasImage: true, emoji: '🎉' }
];

const photos = [
    '🎨', '📸', '🌟', '🎮', '🚀', '💻', '🌅', '☕', '🎧', '🏔️', '🌊', '🎭'
];

const followers = [
    { name: 'Aashutosh Sharma', username: '@aashutosh', avatar: '👨‍💼' },
    { name: 'Aditya Saini', username: '@aditya', avatar: '👨‍🎨' },
    { name: 'Ajay Singh', username: '@ajay', avatar: '🎮' },
    { name: 'Rahul Sharma', username: '@rahul', avatar: '🎨' },
    { name: 'Vishal Chhipa', username: '@vishal', avatar: '🚀' },
    { name: 'Aashutosh Sharma', username: '@aashutosh2', avatar: '💼' }
];

const following = [
    { name: 'Tech Influencer', username: '@techguru', avatar: '💻' },
    { name: 'Design Master', username: '@designpro', avatar: '🎨' },
    { name: 'Code Wizard', username: '@codewiz', avatar: '⚡' }
];

// Store liked posts
let likedPosts = new Set(JSON.parse(localStorage.getItem('likedPosts') || '[]'));
let isFollowing = localStorage.getItem('isFollowing') === 'true';

// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function() {
        const targetTab = this.dataset.tab;
        
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
        document.getElementById(targetTab + 'Content').classList.add('active');
    });
});

// Render posts
function renderPosts() {
    const container = document.getElementById('postsContent');
    container.innerHTML = '';
    
    posts.forEach((post, index) => {
        const isLiked = likedPosts.has(index);
        const postEl = document.createElement('div');
        postEl.className = 'post';
        postEl.innerHTML = `
            <div class="post-header">
                <div class="post-avatar">👨‍💻</div>
                <div class="post-info">
                    <div class="post-name">Aditya Saini</div>
                    <div class="post-time">${post.time}</div>
                </div>
            </div>
            <div class="post-content">${post.content}</div>
            ${post.hasImage ? `<div class="post-image">${post.emoji}</div>` : ''}
            <div class="post-actions">
                <div class="post-action ${isLiked ? 'liked' : ''}" data-action="like" data-index="${index}">
                    <i class="fas fa-heart"></i> 
                    <span class="like-count">${post.likes}</span>
                </div>
                <div class="post-action" data-action="comment">
                    <i class="fas fa-comment"></i> 
                    <span>${post.comments}</span>
                </div>
                <div class="post-action" data-action="share">
                    <i class="fas fa-share"></i> 
                    <span>${post.shares}</span>
                </div>
            </div>
        `;
        container.appendChild(postEl);
    });
}

// Render photos
function renderPhotos() {
    const container = document.getElementById('photosContent');
    const grid = document.createElement('div');
    grid.className = 'photo-grid';
    
    photos.forEach(photo => {
        const photoEl = document.createElement('div');
        photoEl.className = 'photo-item';
        photoEl.textContent = photo;
        photoEl.addEventListener('click', () => {
            alert('Photo opened! 📸');
        });
        grid.appendChild(photoEl);
    });
    
    container.appendChild(grid);
}

// Render videos
function renderVideos() {
    const container = document.getElementById('videosContent');
    container.innerHTML = '<div style="text-align: center; padding: 50px; color: #999;">No videos yet 📹</div>';
}

// Render likes
function renderLikes() {
    const container = document.getElementById('likesContent');
    container.innerHTML = '<div style="text-align: center; padding: 50px; color: #999;">Your liked posts will appear here ❤️</div>';
}

// Handle post actions
document.addEventListener('click', (e) => {
    const action = e.target.closest('[data-action]');
    if (action) {
        const actionType = action.dataset.action;
        const postIndex = parseInt(action.dataset.index);
        
        if (actionType === 'like') {
            const likeCount = action.querySelector('.like-count');
            const currentLikes = parseInt(likeCount.textContent);
            
            if (likedPosts.has(postIndex)) {
                likedPosts.delete(postIndex);
                likeCount.textContent = currentLikes - 1;
                action.classList.remove('liked');
            } else {
                likedPosts.add(postIndex);
                likeCount.textContent = currentLikes + 1;
                action.classList.add('liked');
            }
            
            localStorage.setItem('likedPosts', JSON.stringify([...likedPosts]));
            posts[postIndex].likes = parseInt(likeCount.textContent);
        } else if (actionType === 'comment') {
            alert('Comment feature coming soon! 💬');
        } else if (actionType === 'share') {
            if (navigator.share) {
                navigator.share({ title: 'Check this out!', text: posts[postIndex].content });
            } else {
                alert('Post shared! 🔗');
            }
        }
    }
});

// Follow button
const followBtn = document.getElementById('followBtn');
if (isFollowing) {
    followBtn.textContent = 'Following';
    followBtn.classList.add('following');
}

followBtn.addEventListener('click', function() {
    isFollowing = !isFollowing;
    localStorage.setItem('isFollowing', isFollowing);
    
    if (isFollowing) {
        this.textContent = 'Following';
        this.classList.add('following');
    } else {
        this.textContent = 'Follow';
        this.classList.remove('following');
    }
});

// Edit profile modal
const editModal = document.getElementById('editModal');
const editBtn = document.getElementById('editProfileBtn');

editBtn.addEventListener('click', () => {
    editModal.classList.add('show');
});

document.getElementById('editForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Profile updated successfully! ✨');
    editModal.classList.remove('show');
});

// Followers/Following modal
const followModal = document.getElementById('followModal');
const usersList = document.getElementById('usersList');

document.querySelectorAll('.stat').forEach(stat => {
    stat.addEventListener('click', function() {
        const modalType = this.dataset.modal;
        const modalTitle = document.getElementById('modalTitle');
        
        if (modalType === 'followers') {
            modalTitle.textContent = 'Followers';
            renderUsersList(followers);
            followModal.classList.add('show');
        } else if (modalType === 'following') {
            modalTitle.textContent = 'Following';
            renderUsersList(following);
            followModal.classList.add('show');
        }
    });
});

function renderUsersList(users) {
    usersList.innerHTML = '';
    
    users.forEach(user => {
        const userEl = document.createElement('div');
        userEl.className = 'user-item';
        userEl.innerHTML = `
            <span class="user-avatar">${user.avatar}</span>
            <div class="user-info">
                <div class="user-name">${user.name}</div>
                <div class="user-username">${user.username}</div>
            </div>
            <button class="user-follow-btn">Follow</button>
        `;
        
        const btn = userEl.querySelector('.user-follow-btn');
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('following');
            this.textContent = this.classList.contains('following') ? 'Following' : 'Follow';
        });
        
        usersList.appendChild(userEl);
    });
}

// Close modals
document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', function() {
        this.closest('.modal').classList.remove('show');
    });
});

document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('show');
        }
    });
});

// Notification dropdown
const notificationBtn = document.getElementById('notificationBtn');
const notificationDropdown = document.getElementById('notificationDropdown');

notificationBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notificationDropdown.classList.toggle('show');
});

document.addEventListener('click', () => {
    notificationDropdown.classList.remove('show');
});

notificationDropdown.addEventListener('click', (e) => {
    e.stopPropagation();
});

document.querySelectorAll('.notification-item').forEach(item => {
    item.addEventListener('click', function() {
        alert('Opening notification! 🔔');
    });
});

// Story clicks
document.querySelectorAll('.story-item').forEach(story => {
    story.addEventListener('click', function() {
        const name = this.querySelector('span').textContent;
        alert(`Viewing ${name}'s story! 🎬`);
    });
});

// Camera button
document.querySelector('.camera-btn').addEventListener('click', () => {
    alert('Change profile picture! 📸');
});

// Cover photo click
document.querySelector('.cover-photo').addEventListener('click', () => {
    alert('Change cover photo! 🖼️');
});

// Initialize
renderPosts();
renderPhotos();
renderVideos();
renderLikes();

console.log('✨ Social profile loaded!');
console.log(`Following: ${isFollowing}`);
console.log(`Liked posts: ${likedPosts.size}`);
