$(document).ready(function() {
    // Blog category filtering
    $('#blogCategoryFilter').on('change', function() {
        const selectedCategory = $(this).val();
        const blogCards = $('#blogCardsContainer .col-md-6');

        if (selectedCategory === 'all') {
            blogCards.show();
        } else {
            blogCards.each(function() {
                const cardCategory = $(this).data('category');
                if (cardCategory === selectedCategory) {
                    $(this).show();
                } else {
                    $(this).hide();
                }
            });
        }
    });
});
