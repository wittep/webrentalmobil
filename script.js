/*
   script.js
   Menangani interaktivitas untuk pop-up modal.
*/
document.addEventListener('DOMContentLoaded', () => {
    const searchButton = document.querySelector('.search-button');
    const contactModal = document.getElementById('contact-modal');

    // Pastikan elemen-elemen modal ada sebelum menambahkan event listener
    if (contactModal) {
        const closeModalButton = contactModal.querySelector('.close-button');

        const openModal = () => contactModal.classList.add('active');
        const closeModal = () => contactModal.classList.remove('active');

        // Tampilkan modal saat tombol pencarian diklik
        if (searchButton) {
            searchButton.addEventListener('click', openModal);
        }

        // Sembunyikan modal saat tombol close diklik
        if (closeModalButton) {
            closeModalButton.addEventListener('click', closeModal);
        }

        // Sembunyikan modal saat area overlay (di luar konten) diklik
        contactModal.addEventListener('click', (event) => {
            if (event.target === contactModal) {
                closeModal();
            }
        });
    }
});
