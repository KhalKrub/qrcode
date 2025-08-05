//   File: main.js
//   Purpose: รวมทุกพฤติกรรมโต้ตอบของหน้า (เมนู, สครอล, โมดอล, ฟอร์ม, ปุ่มขึ้นบน)
//   Safety: มีการเช็ค element ก่อน bind event เพื่อกัน error ถ้าบางส่วนไม่ถูกใส่ใน DOM

document.addEventListener('DOMContentLoaded', function () {
    // ----- Mobile menu toggle -----
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    }

    // ----- Navigation active state -----
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function setActiveLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= (sectionTop - 220)) current = section.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
        });
    }

    // ----- Smooth scrolling -----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            window.scrollTo({ top: targetElement.offsetTop - 88, behavior: 'smooth' });
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) mobileMenu.classList.add('hidden');
        });
    });

    // ----- Scroll animations -----
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.section').forEach(section => observer.observe(section));

    // ----- Certificate modal -----
    const certificateModal = document.getElementById('certificate-modal');
    const closeModal = document.getElementById('close-modal');
    const viewCertificateButtons = document.querySelectorAll('.view-certificate');
    const modalTitle = document.getElementById('modal-cert-title');
    const modalDate = document.getElementById('modal-cert-date');
    const modalDesc = document.getElementById('modal-cert-desc');

    if (certificateModal && closeModal && modalTitle && modalDate && modalDesc) {
        viewCertificateButtons.forEach(button => {
            button.addEventListener('click', function () {
                const card = this.closest('.certificate-card');
                modalTitle.textContent = card.querySelector('h3').textContent;
                modalDate.textContent = card.querySelector('.text-primary').textContent;
                // พารากราฟคำอธิบายใบประกาศนียบัตร
                modalDesc.textContent = card.querySelector('p:nth-of-type(2)').textContent;
                certificateModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            });
        });
        const hideModal = () => { certificateModal.classList.add('hidden'); document.body.style.overflow = 'auto'; };
        closeModal.addEventListener('click', hideModal);
        certificateModal.addEventListener('click', (e) => { if (e.target === certificateModal) hideModal(); });
    }

    // ----- Contact form -----
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('name')?.value || '';
            alert(`ขอบคุณ ${name} สำหรับข้อความของคุณ! เราจะติดต่อกลับโดยเร็วที่สุด`);
            contactForm.reset();
        });
    }

    // ----- Back to top -----
    const backToTopButton = document.getElementById('back-to-top');
    window.addEventListener('scroll', function () {
        if (backToTopButton) {
            if (window.scrollY > 300) {
                backToTopButton.classList.remove('opacity-0', 'invisible');
                backToTopButton.classList.add('opacity-100', 'visible');
            } else {
                backToTopButton.classList.add('opacity-0', 'invisible');
                backToTopButton.classList.remove('opacity-100', 'visible');
            }
        }
        setActiveLink();
    });
    if (downloadQrButton) {
        downloadQrButton.addEventListener('click', function () {
            const img = document.querySelector('#qrcode-result img');
            if (!img) return;
            const link = document.createElement('a');
            link.download = 'qrcode.png';
            link.href = img.src;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }

    if (newQrButton && qrInputs?.length && qrCodeResult && qrCodeActions && qrCodePlaceholder) {
        newQrButton.addEventListener('click', function () {
            qrForm?.reset();
            qrInputs.forEach(input => input.classList.add('hidden'));
            const defaultInput = document.getElementById('url-input');
            if (defaultInput) defaultInput.classList.remove('hidden');
            qrCodeResult.classList.add('hidden');
            qrCodeActions.classList.add('hidden');
            qrCodePlaceholder.classList.remove('hidden');
        });
    }
});
