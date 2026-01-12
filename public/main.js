document.addEventListener('DOMContentLoaded', () => {
    const blogForm = document.getElementById('blogForm');
    const blogsContainer = document.getElementById('blogsContainer');

    async function loadBlogs() {
        try {
            const response = await fetch('/blogs');
            const blogs = await response.json();

            if (blogs.length === 0) {
                blogsContainer.innerHTML = '<p class="no-blogs">Пока нет блогов. Будьте первым!</p>';
                return;
            }

            blogsContainer.innerHTML = blogs.map(blog => `
                <article class="blog-card">
                    <h3>${escapeHtml(blog.title)}</h3>
                    <div class="blog-meta">
                        <span> ${escapeHtml(blog.author || 'Аноним')}</span>
                        <span> ${formatDate(blog.createdAt)}</span>
                    </div>
                    <p class="blog-body">${escapeHtml(blog.body)}</p>
                </article>
            `).join('');
        } catch (error) {
            blogsContainer.innerHTML = '<p class="error">Ошибка загрузки блогов</p>';
            console.error('Error loading blogs:', error);
        }
    }

    blogForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            title: document.getElementById('title').value,
            author: document.getElementById('author').value || 'Аноним',
            body: document.getElementById('body').value
        };

        try {
            const response = await fetch('/blogs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                blogForm.reset();
                loadBlogs();
            } else {
                const error = await response.json();
                alert('Ошибка: ' + error.message);
            }
        } catch (error) {
            alert('Не удалось опубликовать блог');
            console.error('Error creating blog:', error);
        }
    });

    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    loadBlogs();
});