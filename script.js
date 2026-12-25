function filterProjects(category, btn) {
    // إزالة التفعيل عن جميع الأزرار وتفعيله للزر المضغوط
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // إظهار أو إخفاء البطاقات حسب التصنيف المختار
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}