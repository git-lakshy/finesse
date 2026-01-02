// Inject Font Awesome
if (!document.querySelector('link[href*="font-awesome"]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css';
    document.head.appendChild(link);
}

function loadNavbar() {
    const headerHTML = `
    <header>
        <div class="logo"><a href="index.html" style="text-decoration: none; color: inherit;">FINESSE</a></div>
        <nav>
            <ul>
                <li><a href="index.html">HOME</a></li>
                <li><a href="shop.html">COLLECTION</a></li>
                <li><a href="feedback.html">FEEDBACK</a></li>
                <li><a href="reviews.html">REVIEWS</a></li>
                <li><a href="cart.html" class="cart-icon"><i class="fa fa-shopping-cart" style="font-size: 1.2rem;"></i> <span id="cart-count">0</span></a></li>
            </ul>
        </nav>
    </header>
    `;

    document.body.insertAdjacentHTML("afterbegin", headerHTML);

    // Highlight active link
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll("nav ul li a");

    navLinks.forEach(link => {
        const href = link.getAttribute("href");
        if (href === currentPage || (currentPage === "" && href === "index.html")) {
            link.style.color = "var(--accent-gold)";
        }
    });
}

// Execute immediately if body exists, or wait
if (document.body) {
    loadNavbar();
} else {
    document.addEventListener("DOMContentLoaded", loadNavbar);
}
