(() => {
    const bannerPhoto = "rooster-beranda.jpeg";
    const banners = document.querySelectorAll(".hero, .page-hero");

    banners.forEach((banner) => {
        const photo = banner.dataset.heroPhoto || bannerPhoto;
        const gradients = banner.classList.contains("hero")
            ? {
                wide: "linear-gradient(105deg, rgba(5, 42, 39, .96) 0%, rgba(13, 78, 67, .88) 43%, rgba(13, 80, 74, .24) 72%, rgba(2, 34, 41, .04) 100%), radial-gradient(ellipse at 78% 18%, rgba(215, 255, 177, .3), transparent 36%)",
                compact: "linear-gradient(105deg, rgba(5, 42, 39, .97) 0%, rgba(8, 62, 57, .84) 58%, rgba(8, 62, 57, .58) 100%), radial-gradient(ellipse at 82% 18%, rgba(215, 255, 177, .24), transparent 36%)"
            }
            : {
                wide: "linear-gradient(105deg, rgba(8, 43, 55, .96) 0%, rgba(17, 91, 83, .88) 50%, rgba(17, 88, 83, .25) 76%, rgba(8, 42, 53, .04) 100%), radial-gradient(ellipse at 82% 14%, rgba(193, 235, 180, .28), transparent 34%)",
                compact: "linear-gradient(105deg, rgba(8, 43, 55, .97) 0%, rgba(10, 70, 72, .84) 58%, rgba(10, 70, 72, .58) 100%), radial-gradient(ellipse at 82% 14%, rgba(193, 235, 180, .22), transparent 34%)"
            };
        const setBannerBackground = () => {
            const gradient = window.matchMedia("(max-width: 640px)").matches
                ? gradients.compact
                : gradients.wide;
            banner.style.backgroundImage = `${gradient}, url("${photo}")`;
        };

        setBannerBackground();
        window.addEventListener("resize", setBannerBackground);
    });

    const topbar = document.querySelector(".topbar");
    if (!topbar) return;

    const nav = topbar.querySelector(".nav");
    const currency = topbar.querySelector("#currToggle");
    if (currency) currency.remove();

    if (nav) {
        nav.querySelectorAll("a").forEach((link) => {
            if (link.id === "navCartLink") return;
            const target = link.getAttribute("href") || "";
            if (window.location.pathname.endsWith(target) ||
                (window.location.pathname.endsWith("/") && target === "index.html")) {
                link.classList.add("active");
            }
        });
    }

    const cartCount = (() => {
        try {
            const cart = JSON.parse(localStorage.getItem("jagoanfarma:jf_cart")) || [];
            return cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
        } catch (_) {
            return 0;
        }
    })();

    const badge = topbar.querySelector(".header-cart-count");
    if (badge) badge.textContent = cartCount;

    const hiddenCartLink = nav && nav.querySelector("#navCartLink");
    if (hiddenCartLink && badge) {
        new MutationObserver(() => {
            const match = hiddenCartLink.textContent.match(/\((\d+)\)/);
            badge.textContent = match ? match[1] : "0";
        }).observe(hiddenCartLink, { childList: true, characterData: true, subtree: true });
    }
})();
