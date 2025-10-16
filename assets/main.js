// Professional CSS Tutorial - Interactive Features
document.addEventListener('DOMContentLoaded', function() {
    // Tab navigation functionality
    window.showTab = function(tabName) {
        // Hide all tab contents
        const contents = document.querySelectorAll('.tab-content');
        contents.forEach(content => {
            content.classList.remove('active');
        });
        
        // Remove active class from all nav tabs
        const tabs = document.querySelectorAll('.nav-tab');
        tabs.forEach(tab => {
            tab.classList.remove('active');
        });
        
        // Show selected tab content
        const selectedContent = document.getElementById(tabName);
        if (selectedContent) {
            selectedContent.classList.add('active');
        }
        
        // Add active class to clicked nav tab
        const clickedTab = document.querySelector(`[onclick="showTab('${tabName}')"]`);
        if (clickedTab) {
            clickedTab.classList.add('active');
        }
    };

    // Progress tracking
    function updateProgress() {
        const completedLessons = JSON.parse(localStorage.getItem('completedLessons') || '[]');
        const totalLessons = 10;
        const percentage = (completedLessons.length / totalLessons) * 100;
        
        const progressFill = document.querySelector('.progress-fill');
        const progressText = document.getElementById('progress-text');
        
        if (progressFill) {
            progressFill.style.width = percentage + '%';
        }
        
        if (progressText) {
            progressText.textContent = `${completedLessons.length}/${totalLessons} Lessons Completed`;
        }
    }

    // Mark lesson as completed
    window.markLessonComplete = function(lessonNumber) {
        const completedLessons = JSON.parse(localStorage.getItem('completedLessons') || '[]');
        if (!completedLessons.includes(lessonNumber)) {
            completedLessons.push(lessonNumber);
            localStorage.setItem('completedLessons', JSON.stringify(completedLessons));
            updateProgress();
            
            // Show completion animation
            showCompletionMessage(lessonNumber);
        }
    };

    // Show completion message
    function showCompletionMessage(lessonNumber) {
        const message = document.createElement('div');
        message.className = 'completion-message';
        message.innerHTML = `
            <div class="completion-content">
                <h3>🎉 Lesson ${lessonNumber} Complete!</h3>
                <p>Great job! You're making excellent progress.</p>
            </div>
        `;
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.remove();
        }, 3000);
    }

    // Smooth scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Initialize progress on page load
    updateProgress();

    // Add fade-in animation to cards as they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all lesson cards for animation
    document.querySelectorAll('.lesson-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Theme toggle functionality (bonus feature)
    window.toggleTheme = function() {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        localStorage.setItem('darkTheme', isDark);
    };

    // Load saved theme preference
    if (localStorage.getItem('darkTheme') === 'true') {
        document.body.classList.add('dark-theme');
    }
});

// Utility functions for lessons
window.LessonUtils = {
    // Copy code to clipboard
    copyCode: function(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            const text = element.textContent || element.innerText;
            navigator.clipboard.writeText(text).then(() => {
                this.showToast('Code copied to clipboard!');
            });
        }
    },

    // Show toast notification
    showToast: function(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    },

    // Reset all lesson progress (for testing)
    resetProgress: function() {
        if (confirm('Are you sure you want to reset all progress?')) {
            localStorage.removeItem('completedLessons');
            location.reload();
        }
    }
};