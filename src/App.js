import React, { useState, useEffect } from 'react';

// --- Data (Unchanged) ---
const products = [
    {
        id: '1',
        title: 'The Secret History',
        author: 'Donna Tartt',
        price: 9.99,
        image: 'https://placehold.co/300x450/e8f0fe/1c2a4d?text=The+Secret+History',
        description: 'A captivating psychological thriller about a group of classics students at a New England college. It explores themes of guilt, deception, and the allure of forbidden knowledge.',
        reviews: [
            { id: 1, author: 'Alex B.', rating: 5, text: 'A truly incredible book. Tartt’s prose is beautiful and the story is unforgettable.' },
            { id: 2, author: 'Jamie L.', rating: 4, text: 'Compelling and atmospheric. A bit slow at times, but the tension builds perfectly.' },
        ],
        relatedProducts: ['5', '6', '7']
    },
    {
        id: '2',
        title: 'Where the Crawdads Sing',
        author: 'Delia Owens',
        price: 12.50,
        image: 'https://placehold.co/300x450/e8f0fe/1c2a4d?text=Where+the+Crawdads+Sing',
        description: 'A coming-of-age story that follows a young girl who is forced to raise herself in the marshes of North Carolina. It weaves together a tale of nature, survival, and a mysterious murder.',
        reviews: [
            { id: 3, author: 'Chris R.', rating: 5, text: 'Absolutely breathtaking. A beautiful and heartbreaking story that I couldn’t put down.' },
            { id: 4, author: 'Sam K.', rating: 5, text: 'A masterfully told tale with a surprising twist. A must-read!' },
        ],
        relatedProducts: ['8', '9', '10']
    },
    {
        id: '3',
        title: 'The Silent Patient',
        author: 'Alex Michaelides',
        price: 8.75,
        image: 'https://placehold.co/300x450/e8f0fe/1c2a4d?text=The+Silent+Patient',
        description: 'A shocking psychological thriller about a famous painter who shoots her husband and a psychotherapist who is determined to unravel the mystery of her silence.',
        reviews: [
            { id: 5, author: 'Kelly M.', rating: 4, text: 'Gripping from start to finish. A twist I never saw coming.' },
        ],
        relatedProducts: ['1', '5', '8']
    },
    {
        id: '4',
        title: 'Project Hail Mary',
        author: 'Andy Weir',
        price: 11.25,
        image: 'https://placehold.co/300x450/e8f0fe/1c2a4d?text=Project+Hail+Mary',
        description: 'An astronaut wakes up with no memory of his identity or mission, only to discover he is humanity’s last hope for survival. A witty and scientifically thrilling sci-fi adventure.',
        reviews: [
            { id: 6, author: 'David S.', rating: 5, text: 'Just as good as The Martian. Fun, clever, and a fantastic read.' },
        ],
        relatedProducts: ['2', '6', '9']
    },
    {
        id: '5',
        title: 'Dune',
        author: 'Frank Herbert',
        price: 15.00,
        image: 'https://placehold.co/300x450/e8f0fe/1c2a4d?text=Dune',
        description: 'A classic science fiction novel set in a distant future amidst a feudal interstellar society. It tells the story of Paul Atreides as his family takes control of the desert planet Arrakis.',
        reviews: [
            { id: 7, author: 'Sophia G.', rating: 5, text: 'A masterpiece of world-building and complex storytelling.' },
        ],
        relatedProducts: ['1', '3', '7']
    },
    {
        id: '6',
        title: 'The Hobbit',
        author: 'J.R.R. Tolkien',
        price: 7.99,
        image: 'https://placehold.co/300x450/e8f0fe/1c2a4d?text=The+Hobbit',
        description: 'A tale of a hobbit who joins a group of dwarves on a quest to reclaim their treasure from a dragon. A foundational work of high fantasy.',
        reviews: [
            { id: 8, author: 'Emily C.', rating: 5, text: 'A perfect adventure story for all ages. Timeless and magical.' },
        ],
        relatedProducts: ['2', '4', '8']
    },
    {
        id: '7',
        title: '1984',
        author: 'George Orwell',
        price: 6.50,
        image: 'https://placehold.co/300x450/e8f0fe/1c2a4d?text=1984',
        description: 'A dystopian social science fiction novel and cautionary tale about the dangers of totalitarianism.',
        reviews: [
            { id: 9, author: 'Mike H.', rating: 5, text: 'A timeless classic that is more relevant now than ever.' },
        ],
        relatedProducts: ['3', '5', '9']
    },
    {
        id: '8',
        title: 'Brave New World',
        author: 'Aldous Huxley',
        price: 7.25,
        image: 'https://placehold.co/300x450/e8f0fe/1c2a4d?text=Brave+New+World',
        description: 'A dystopian novel set in a futuristic World State, where citizens are engineered into an intelligence-based social hierarchy.',
        reviews: [
            { id: 10, author: 'Linda F.', rating: 4, text: 'A thought-provoking and disturbing look at society.' },
        ],
        relatedProducts: ['4', '6', '10']
    },
    {
        id: '9',
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        price: 8.99,
        image: 'https://placehold.co/300x450/e8f0fe/1c2a4d?text=The+Great+Gatsby',
        description: 'A novel that follows a young man who moves to New York and becomes embroiled in the world of his mysterious, wealthy neighbor, Jay Gatsby.',
        reviews: [
            { id: 11, author: 'Jane D.', rating: 5, text: 'An American classic. The writing is flawless.' },
        ],
        relatedProducts: ['1', '2', '7']
    },
    {
        id: '10',
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        price: 10.50,
        image: 'https://placehold.co/300x450/e8f0fe/1c2a4d?text=To+Kill+a+Mockingbird',
        description: 'A novel about the serious issues of rape and racial inequality, told through the eyes of a young girl, Scout Finch.',
        reviews: [
            { id: 12, author: 'Paul J.', rating: 5, text: 'A powerful and essential piece of literature.' },
        ],
        relatedProducts: ['3', '4', '8']
    },
];

const categories = [
    { title: "Fiction", slug: "fiction" },
    { title: "Non-Fiction", slug: "non-fiction" },
    { title: "Science Fiction & Fantasy", slug: "sci-fi-fantasy" },
    { title: "Children's Books", slug: "childrens-books" },
];

const bestsellers = {
    fiction: [products[0], products[1]],
    nonFiction: [products[2], products[3]]
};


// --- Custom CSS Styles ---
const customCSS = `
  /* Global Styles & Variables */
  :root {
    --sky-50: #f0f9ff;
    --sky-100: #e0f2fe;
    --sky-500: #0ea5e9;
    --sky-600: #0284c7;
    --sky-700: #0369a1;
    --gray-50: #f9fafb;
    --gray-100: #f3f4f6;
    --gray-200: #e5e7eb;
    --gray-300: #d1d5db;
    --gray-400: #9ca3af;
    --gray-500: #6b7280;
    --gray-600: #4b5563;
    --gray-700: #374151;
    --gray-800: #1f2937;
    --gray-900: #111827;
    --white: #ffffff;
    --red-500: #ef4444;
    --yellow-400: #facc15;
    --green-500: #22c55e;
    --font-family: 'Inter', sans-serif;
    --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
    --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
    --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
    --shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);
    --border-radius-lg: 0.5rem;
    --border-radius-xl: 0.75rem;
    --border-radius-2xl: 1rem;
    --border-radius-full: 9999px;
    --transition-duration: 300ms;
  }

  body {
    font-family: var(--font-family, sans-serif);
    background-color: var(--gray-100);
    color: var(--gray-800);
    margin: 0;
  }

  /* General Utilities */
  .page-container { padding: 1.5rem; }
  .page-title { font-size: 2.25rem; font-weight: 700; text-align: center; margin-bottom: 2rem; color: var(--gray-800); }
  .section-title { font-size: 1.875rem; font-weight: 700; text-align: center; margin-bottom: 1.5rem; color: var(--gray-800); }
  .products-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
  .empty-page-message { text-align: center; font-size: 1.125rem; color: var(--gray-600); }

  /* App Layout */
  .app-container { min-height: 100vh; display: flex; flex-direction: column; }
  .main-content { flex-grow: 1; }

  /* Header */
  .main-header { background-color: var(--white); box-shadow: var(--shadow-lg); padding: 1rem; position: sticky; top: 0; z-index: 50; }
  .header-container { max-width: 1280px; margin: auto; display: flex; align-items: center; justify-content: space-between; }
  .header-logo-group { display: flex; align-items: center; }
  .back-button { margin-right: 1rem; color: var(--gray-600); background: none; border: none; cursor: pointer; font-size: 1.25rem; }
  .back-button:hover { color: var(--sky-600); }
  .logo { font-size: 1.875rem; font-weight: 700; color: var(--sky-600); }
  .logo span { color: var(--gray-800); }
  .desktop-nav { display: none; }
  .desktop-nav-list { display: flex; align-items: center; gap: 1.5rem; }
  .nav-button { background: none; border: none; font-size: 1rem; font-weight: 500; color: var(--gray-800); cursor: pointer; transition: color var(--transition-duration); position: relative; }
  .nav-button:hover { color: var(--sky-600); }
  .nav-button .badge { position: absolute; top: 0; right: 0; margin-top: -0.5rem; margin-right: -1rem; background-color: var(--red-500); color: var(--white); font-size: 0.75rem; font-weight: 700; border-radius: var(--border-radius-full); height: 1rem; width: 1rem; display: flex; align-items: center; justify-content: center; }
  .nav-button .badge.basket-badge { background-color: var(--sky-500); }
  .header-controls { display: flex; align-items: center; gap: 1rem; }
  .search-bar-wrapper { position: relative; }
  .search-input { padding: 0.5rem 2.5rem 0.5rem 1rem; width: 100%; border-radius: var(--border-radius-full); background-color: var(--gray-200); border: none; outline: none; transition: all var(--transition-duration); }
  .search-input:focus { ring: 2px solid var(--sky-500); }
  .search-button { position: absolute; right: 0.25rem; top: 50%; transform: translateY(-50%); background-color: var(--sky-600); color: var(--white); border: none; border-radius: var(--border-radius-full); width: 2.25rem; height: 2.25rem; cursor: pointer; }
  .search-suggestions { position: absolute; top: 100%; margin-top: 0.5rem; width: 100%; background-color: var(--white); border: 1px solid var(--gray-200); border-radius: var(--border-radius-lg); box-shadow: var(--shadow-lg); z-index: 50; max-height: 15rem; overflow-y: auto; }
  .suggestion-item { padding: 0.75rem; cursor: pointer; transition: background-color var(--transition-duration); border-bottom: 1px solid var(--gray-100); }
  .suggestion-item:last-child { border-bottom: none; }
  .suggestion-item:hover { background-color: var(--gray-100); }
  .suggestion-title { font-weight: 500; color: var(--gray-800); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .suggestion-author { font-size: 0.875rem; color: var(--gray-500); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  /* Product Card */
  .product-card { background-color: var(--white); border-radius: var(--border-radius-lg); box-shadow: var(--shadow-lg); overflow: hidden; cursor: pointer; transition: transform var(--transition-duration); }
  .product-card:hover { transform: scale(1.05); }
  .product-card-image-wrapper { position: relative; }
  .product-card-image { width: 100%; height: auto; object-fit: cover; }
  .wishlist-button { position: absolute; top: 0.5rem; right: 0.5rem; padding: 0.5rem; background-color: rgba(255, 255, 255, 0.8); border-radius: var(--border-radius-full); font-size: 1.125rem; box-shadow: var(--shadow-md); border: none; cursor: pointer; }
  .wishlist-icon.wishlisted { color: var(--red-500); }
  .wishlist-icon { color: var(--gray-400); }
  .product-card-info { padding: 1rem; }
  .product-card-title { font-size: 0.875rem; font-weight: 600; color: var(--gray-800); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .product-card-author { font-size: 0.75rem; color: var(--gray-500); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .product-card-price { font-size: 1.125rem; font-weight: 700; color: var(--sky-600); margin-top: 0.5rem; }

  /* Home Page */
  .hero-section { position: relative; background: linear-gradient(to right, var(--sky-500), var(--sky-700)); color: var(--white); border-radius: var(--border-radius-2xl); padding: 2rem 4rem; margin-bottom: 3rem; box-shadow: var(--shadow-2xl); overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center; }
  .hero-content { z-index: 10; }
  .hero-title { font-size: 2.5rem; font-weight: 800; line-height: 1.1; letter-spacing: -0.05em; }
  .hero-subtitle { margin-top: 1.5rem; font-size: 1.25rem; font-weight: 300; max-width: 32rem; }
  .hero-button { margin-top: 2rem; padding: 1rem 2rem; background-color: var(--white); color: var(--sky-600); font-weight: 700; border-radius: var(--border-radius-full); font-size: 1.125rem; box-shadow: var(--shadow-lg); transition: transform var(--transition-duration), background-color var(--transition-duration); border: none; cursor: pointer; }
  .hero-button:hover { transform: translateY(-2px); background-color: var(--gray-100); }
  .hero-image-wrapper { width: 10rem; transform: rotate(-6deg); margin-top: 1.5rem; }
  .hero-image { border-radius: var(--border-radius-lg); box-shadow: var(--shadow-2xl); width: 100%; }
  
  .categories-section { margin-bottom: 3rem; }
  .categories-grid { display: grid; grid-template-columns: repeat(1, 1fr); gap: 1.5rem; }
  .category-card { background-color: var(--sky-50); border-radius: var(--border-radius-xl); padding: 2rem; text-align: center; cursor: pointer; transform: perspective(1px) translateZ(0); transition: transform var(--transition-duration); box-shadow: var(--shadow-lg); border: 2px solid var(--sky-100); }
  .category-card:hover { transform: scale(1.05); }
  .category-title { font-size: 1.25rem; font-weight: 600; color: var(--sky-700); }

  /* Product Detail Page */
  .product-detail-container { display: flex; flex-direction: column; gap: 2rem; background-color: var(--white); padding: 2rem; border-radius: var(--border-radius-2xl); box-shadow: var(--shadow-lg); }
  .product-image-wrapper { display: flex; justify-content: center; }
  .product-detail-image { width: 100%; max-width: 20rem; border-radius: var(--border-radius-lg); box-shadow: var(--shadow-xl); }
  .product-title { font-size: 2.25rem; font-weight: 700; color: var(--gray-800); margin-bottom: 0.5rem; }
  .product-author { font-size: 1.5rem; color: var(--gray-600); margin-bottom: 1rem; }
  .product-price-large { color: var(--sky-600); font-size: 2.25rem; font-weight: 800; margin-bottom: 1.5rem; }
  .product-actions { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 1.5rem; }
  .btn { font-weight: 600; padding: 0.75rem 1.5rem; border-radius: var(--border-radius-full); box-shadow: var(--shadow-lg); transition: background-color var(--transition-duration); border: none; cursor: pointer; text-align: center; }
  .btn-primary { background-color: var(--sky-600); color: var(--white); }
  .btn-primary:hover { background-color: var(--sky-700); }
  .btn-secondary { background-color: var(--gray-200); color: var(--gray-700); }
  .btn-secondary:hover { background-color: var(--gray-300); }
  .product-description { color: var(--gray-700); line-height: 1.6; margin-bottom: 1.5rem; }
  .reviews-title { font-size: 1.5rem; font-weight: 600; color: var(--gray-800); margin-top: 2rem; margin-bottom: 1rem; }
  .review-card { background-color: var(--gray-50); padding: 1rem; border-radius: var(--border-radius-lg); margin-bottom: 1rem; border: 1px solid var(--gray-200); }
  .review-header { display: flex; align-items: center; margin-bottom: 0.5rem; }
  .review-author { font-weight: 700; color: var(--gray-700); }
  .review-rating { margin-left: 0.5rem; color: var(--yellow-400); }
  .review-text { color: var(--gray-600); font-style: italic; }
  .related-products-section { margin-top: 3rem; }

  /* Wishlist & Basket Pages */
  .wishlist-grid { display: grid; grid-template-columns: 1fr; gap: 1.5rem; }
  .wishlist-item, .basket-item { background-color: var(--white); border-radius: var(--border-radius-lg); box-shadow: var(--shadow-lg); display: flex; padding: 1rem; align-items: center; }
  .wishlist-item-image { width: 6rem; height: auto; border-radius: var(--border-radius-lg); margin-right: 1rem; cursor: pointer; }
  .item-info { flex-grow: 1; }
  .item-title { font-weight: 600; color: var(--gray-800); }
  .item-author { font-size: 0.875rem; color: var(--gray-500); }
  .item-price { font-size: 1.125rem; font-weight: 700; color: var(--sky-600); margin-top: 0.25rem; }
  .wishlist-item-actions { display: flex; flex-direction: column; gap: 0.5rem; margin-left: 1rem; }
  .wishlist-item-actions .btn { font-size: 0.875rem; padding: 0.5rem 1rem; }
  
  .basket-items { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2rem; }
  .basket-item-image { width: 4rem; height: auto; border-radius: var(--border-radius-lg); margin-right: 1rem; }
  .quantity-control { display: flex; align-items: center; gap: 0.5rem; margin-right: 1rem; }
  .quantity-btn { color: var(--gray-600); background: none; border: none; cursor: pointer; font-size: 1.25rem; }
  .quantity-btn:hover { color: var(--sky-600); }
  .quantity-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .quantity-value { font-weight: 700; font-size: 1.125rem; }
  .remove-item-btn { color: var(--red-500); background: none; border: none; cursor: pointer; font-size: 1.25rem; }
  .remove-item-btn:hover { color: #b91c1c; }
  .basket-summary { display: flex; justify-content: flex-end; align-items: center; flex-wrap: wrap; gap: 1rem; margin-top: 1rem; border-top: 2px solid var(--gray-200); padding-top: 1rem; }
  .total-price { font-size: 1.5rem; font-weight: 700; color: var(--gray-800); }
  .total-price span { color: var(--sky-600); }

  /* Checkout & Confirmation Pages */
  .checkout-container { background-color: var(--white); border-radius: var(--border-radius-2xl); box-shadow: var(--shadow-lg); padding: 1.5rem; display: flex; flex-direction: column; gap: 2rem; }
  .form-title, .summary-title { font-size: 1.5rem; font-weight: 600; color: var(--gray-800); margin-bottom: 1.5rem; }
  .checkout-form .form-fields { display: flex; flex-direction: column; gap: 1rem; }
  .form-group label { display: block; font-size: 0.875rem; font-weight: 500; color: var(--gray-700); margin-bottom: 0.25rem; }
  .form-group input { width: 100%; border-radius: var(--border-radius-lg); border: 1px solid var(--gray-300); box-shadow: inset 0 1px 2px rgba(0,0,0,0.05); padding: 0.5rem; box-sizing: border-box; }
  .form-group input:focus { border-color: var(--sky-500); outline: 1px solid var(--sky-500); }
  .order-summary { background-color: var(--gray-50); border-radius: var(--border-radius-lg); padding: 1.5rem; box-shadow: inset 0 2px 4px rgba(0,0,0,0.05); }
  .summary-items { display: flex; flex-direction: column; gap: 1rem; }
  .summary-item { display: flex; justify-content: space-between; align-items: center; }
  .summary-item .item-name { font-weight: 500; color: var(--gray-700); }
  .summary-item .item-price { font-weight: 700; color: var(--gray-900); }
  .summary-totals { border-top: 1px solid var(--gray-300); margin: 1rem 0; padding: 1rem 0; display: flex; flex-direction: column; gap: 0.5rem; }
  .summary-line { display: flex; justify-content: space-between; font-weight: 500; color: var(--gray-700); }
  .summary-final-total { border-top: 2px solid var(--sky-600); padding-top: 1rem; margin-top: 1rem; display: flex; justify-content: space-between; font-weight: 800; font-size: 1.25rem; color: var(--gray-900); }
  .summary-final-total .total-price-value { color: var(--sky-600); }
  .back-to-basket-btn { margin-top: 2rem; color: var(--sky-600); font-weight: 600; background: none; border: none; cursor: pointer; }
  
  .confirmation-page { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 50vh; text-align: center; }
  .confirmation-icon { font-size: 4rem; color: var(--green-500); margin-bottom: 1rem; }

  /* Help Center */
  .help-center-page { max-width: 56rem; margin: auto; }
  .faq-section { background-color: var(--white); border-radius: var(--border-radius-2xl); box-shadow: var(--shadow-lg); padding: 1.5rem; margin-bottom: 2rem; }
  .faq-title, .chatbot-title { font-size: 1.5rem; font-weight: 600; margin-bottom: 1rem; color: var(--sky-600); }
  .faq-container { display: flex; flex-direction: column; gap: 1rem; }
  .faq-item { background-color: var(--gray-100); padding: 1rem; border-radius: var(--border-radius-lg); transition: background-color var(--transition-duration); cursor: pointer; }
  .faq-question { font-weight: 500; color: var(--gray-700); }
  .faq-answer { margin-top: 0.5rem; color: var(--gray-600); }
  
  .chatbot-section { background-color: var(--white); border-radius: var(--border-radius-2xl); box-shadow: var(--shadow-lg); padding: 1.5rem; }
  .chatbot-history { height: 24rem; background-color: var(--gray-100); border-radius: var(--border-radius-lg); padding: 1rem; overflow-y: auto; display: flex; flex-direction: column-reverse; margin-bottom: 1rem; }
  .chat-message { margin-bottom: 0.5rem; max-width: 80%; padding: 0.75rem; border-radius: var(--border-radius-xl); }
  .user-message { align-self: flex-end; background-color: var(--sky-500); color: var(--white); border-bottom-right-radius: 0; }
  .bot-message { align-self: flex-start; background-color: var(--gray-200); color: var(--gray-800); border-bottom-left-radius: 0; }
  .chatbot-input-area { display: flex; }
  .chatbot-textarea { flex-grow: 1; padding: 0.75rem; border: 1px solid var(--gray-300); border-radius: var(--border-radius-full) 0 0 var(--border-radius-full); outline: none; resize: none; }
  .chatbot-send-button { background-color: var(--sky-600); color: var(--white); padding: 0.75rem 1.5rem; border: none; border-radius: 0 var(--border-radius-full) var(--border-radius-full) 0; cursor: pointer; }

  /* Footer */
  .main-footer { background-color: var(--gray-900); color: var(--white); padding: 2rem 3rem; border-top-left-radius: 1.5rem; border-top-right-radius: 1.5rem; box-shadow: 0 -5px 15px rgba(0,0,0,0.3); margin-top: auto; }
  .footer-content { max-width: 1280px; margin: auto; }
  .footer-grid { display: grid; grid-template-columns: repeat(1, 1fr); gap: 2rem; font-size: 0.875rem; }
  .footer-column h3 { font-size: 1.125rem; font-weight: 600; color: var(--gray-200); }
  .footer-column ul { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.5rem; margin-top: 1rem; }
  .footer-column a { color: var(--white); text-decoration: none; transition: color var(--transition-duration); }
  .footer-column a:hover { color: var(--sky-400); }
  .footer-bottom { margin-top: 2rem; border-top: 1px solid var(--gray-700); padding-top: 2rem; text-align: center; }

  /* Responsive Styles */
  @media (min-width: 640px) {
    .products-grid { grid-template-columns: repeat(4, 1fr); }
    .categories-grid { grid-template-columns: repeat(2, 1fr); }
    .form-group-split { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  }

  @media (min-width: 768px) {
    .hero-section { flex-direction: row; text-align: left; }
    .hero-image-wrapper { width: 13rem; margin-top: 0; }
    .desktop-nav { display: block; }
    .products-grid { grid-template-columns: repeat(4, 1fr); }
    .product-detail-container { flex-direction: row; }
    .product-image-wrapper { width: 33.33%; }
    .product-actions { flex-direction: row; }
    .wishlist-grid { grid-template-columns: repeat(2, 1fr); }
    .checkout-container { flex-direction: row; }
    .checkout-form-wrapper { width: 66.66%; }
    .order-summary-wrapper { width: 33.33%; }
    .footer-grid { grid-template-columns: repeat(4, 1fr); }
  }

  @media (min-width: 1024px) {
    .products-grid { grid-template-columns: repeat(6, 1fr); }
    .categories-grid { grid-template-columns: repeat(4, 1fr); }
    .wishlist-grid { grid-template-columns: repeat(3, 1fr); }
  }
`;

// --- Style Injector Component ---
const StyleInjector = ({ css }) => {
    useEffect(() => {
        const styleElement = document.createElement('style');
        styleElement.innerHTML = css;
        document.head.appendChild(styleElement);
        return () => {
            document.head.removeChild(styleElement);
        };
    }, [css]);
    return null;
};

// --- React Components (Refactored) ---

const ProductCard = ({ product, onClick, onAddToWishlist }) => {
    const isWishlisted = onAddToWishlist && onAddToWishlist.isWishlisted;
    const handleClick = () => onClick(product);
    const handleWishlistClick = (e) => {
        e.stopPropagation();
        onAddToWishlist.toggle(product.id);
    };

    return (
        <div onClick={handleClick} className="product-card">
            <div className="product-card-image-wrapper">
                <img src={product.image} alt={product.title} className="product-card-image" />
                <button
                    onClick={handleWishlistClick}
                    className="wishlist-button"
                    aria-label="Add to wishlist"
                >
                    <i className={`fas fa-heart wishlist-icon ${isWishlisted(product.id) ? 'wishlisted' : ''}`}></i>
                </button>
            </div>
            <div className="product-card-info">
                <h3 className="product-card-title">{product.title}</h3>
                <p className="product-card-author">{product.author}</p>
                <p className="product-card-price">${product.price.toFixed(2)}</p>
            </div>
        </div>
    );
};

const HomePage = ({ onNavigate, onProductClick, onAddToWishlist }) => (
    <div className="page-container">
        <section className="hero-section">
            <div className="hero-content">
                <h1 className="hero-title">Find Your Next Great Read</h1>
                <p className="hero-subtitle">Explore our vast collection of books across all genres and find the perfect story.</p>
                <button onClick={() => onNavigate('products')} className="hero-button">
                    Explore All Books
                </button>
            </div>
            <div className="hero-image-wrapper">
                <img src="https://placehold.co/300x450/fff/38bdf8?text=Book" alt="Sample book cover" className="hero-image" />
            </div>
        </section>

        <section className="categories-section">
            <h2 className="section-title">Shop by Category</h2>
            <div className="categories-grid">
                {categories.map((category) => (
                    <div key={category.slug} onClick={() => onNavigate('products')} className="category-card">
                        <h3 className="category-title">{category.title}</h3>
                    </div>
                ))}
            </div>
        </section>

        <section>
            <h2 className="section-title">Bestsellers</h2>
            <div className="products-grid">
                {bestsellers.fiction.concat(bestsellers.nonFiction).map(product => (
                    <ProductCard key={product.id} product={product} onClick={onProductClick} onAddToWishlist={onAddToWishlist} />
                ))}
            </div>
        </section>
    </div>
);

const ProductsPage = ({ onProductClick, onAddToWishlist }) => (
    <div className="page-container">
        <h2 className="page-title">All Books</h2>
        <div className="products-grid">
            {products.map(product => (
                <ProductCard key={product.id} product={product} onClick={onProductClick} onAddToWishlist={onAddToWishlist} />
            ))}
        </div>
    </div>
);

const ProductDetailPage = ({ product, onNavigate, onProductClick, onAddToWishlist, onAddToBasket }) => {
    if (!product) {
        return <div className="page-container empty-page-message">Product not found.</div>;
    }

    const relatedProducts = products.filter(p => product.relatedProducts.includes(p.id));

    return (
        <div className="page-container">
            <div className="product-detail-container">
                <div className="product-image-wrapper">
                    <img src={product.image} alt={product.title} className="product-detail-image" />
                </div>
                <div className="product-detail-info">
                    <h1 className="product-title">{product.title}</h1>
                    <h2 className="product-author">by {product.author}</h2>
                    <p className="product-price-large">${product.price.toFixed(2)}</p>

                    <div className="product-actions">
                        <button onClick={() => onAddToBasket(product)} className="btn btn-primary">Add to Basket</button>
                        <button onClick={() => onAddToWishlist.toggle(product.id)} className="btn btn-secondary">
                            <i className={`fas fa-heart ${onAddToWishlist.isWishlisted(product.id) ? 'wishlisted' : ''}`} style={{ marginRight: '0.5rem' }}></i>
                            {onAddToWishlist.isWishlisted(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                        </button>
                    </div>

                    <p className="product-description">{product.description}</p>
                    
                    <h3 className="reviews-title">Customer Reviews</h3>
                    {product.reviews.map(review => (
                        <div key={review.id} className="review-card">
                            <div className="review-header">
                                <span className="review-author">{review.author}</span>
                                <span className="review-rating">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
                            </div>
                            <p className="review-text">"{review.text}"</p>
                        </div>
                    ))}
                </div>
            </div>

            <section className="related-products-section">
                <h3 className="section-title">You Might Also Like...</h3>
                <div className="products-grid">
                    {relatedProducts.map(relatedProduct => (
                        <ProductCard key={relatedProduct.id} product={relatedProduct} onClick={onProductClick} onAddToWishlist={onAddToWishlist} />
                    ))}
                </div>
            </section>
        </div>
    );
};

const WishlistPage = ({ wishlist, onProductClick, onAddToWishlist, onMoveToBasket }) => {
    const wishlistProducts = products.filter(p => wishlist.includes(p.id));

    return (
        <div className="page-container">
            <h2 className="page-title">Your Wishlist</h2>
            {wishlistProducts.length > 0 ? (
                <div className="wishlist-grid">
                    {wishlistProducts.map(product => (
                        <div key={product.id} className="wishlist-item">
                            <img src={product.image} alt={product.title} className="wishlist-item-image" onClick={() => onProductClick(product)} />
                            <div className="item-info">
                                <h3 className="item-title">{product.title}</h3>
                                <p className="item-author">by {product.author}</p>
                                <p className="item-price">${product.price.toFixed(2)}</p>
                            </div>
                            <div className="wishlist-item-actions">
                                <button onClick={() => onMoveToBasket(product)} className="btn btn-primary">Move to Basket</button>
                                <button onClick={() => onAddToWishlist.toggle(product.id)} className="btn btn-secondary">Remove</button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="empty-page-message">Your wishlist is empty. Start adding some books!</p>
            )}
        </div>
    );
};

const BasketPage = ({ basket, onUpdateQuantity, onRemoveItem, onClearBasket, onCheckout }) => {
    const total = basket.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    return (
        <div className="page-container">
            <h2 className="page-title">Your Basket</h2>
            {basket.length > 0 ? (
                <>
                    <div className="basket-items">
                        {basket.map(item => (
                            <div key={item.product.id} className="basket-item">
                                <img src={item.product.image} alt={item.product.title} className="basket-item-image" />
                                <div className="item-info">
                                    <h3 className="item-title">{item.product.title}</h3>
                                    <p className="item-author">by {item.product.author}</p>
                                    <p className="item-price">${(item.product.price * item.quantity).toFixed(2)}</p>
                                </div>
                                <div className="quantity-control">
                                    <button onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)} className="quantity-btn" disabled={item.quantity <= 1}>
                                        <i className="fas fa-minus-circle"></i>
                                    </button>
                                    <span className="quantity-value">{item.quantity}</span>
                                    <button onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)} className="quantity-btn">
                                        <i className="fas fa-plus-circle"></i>
                                    </button>
                                </div>
                                <button onClick={() => onRemoveItem(item.product.id)} className="remove-item-btn" aria-label="Remove item">
                                    <i className="fas fa-trash-alt"></i>
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="basket-summary">
                        <span className="total-price">Total: <span>${total.toFixed(2)}</span></span>
                        <button onClick={onClearBasket} className="btn btn-secondary">Clear Basket</button>
                        <button onClick={onCheckout} className="btn btn-primary">Checkout</button>
                    </div>
                </>
            ) : (
                <p className="empty-page-message">Your basket is empty. Add some books to get started!</p>
            )}
        </div>
    );
};

const CheckoutPage = ({ basket, onPlaceOrder, onNavigate }) => {
    const subtotal = basket.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const shipping = subtotal > 0 ? 5.00 : 0;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    const [formData, setFormData] = useState({ name: '', address: '', city: '', zip: '', email: '' });
    const handleInputChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    const handleFormSubmit = (e) => { e.preventDefault(); onPlaceOrder(); };

    return (
        <div className="page-container">
            <h2 className="page-title">Checkout</h2>
            <div className="checkout-container">
                <div className="checkout-form-wrapper">
                    <h3 className="form-title">Shipping Details</h3>
                    <form onSubmit={handleFormSubmit} className="checkout-form">
                        <div className="form-fields">
                            <div className="form-group">
                                <label htmlFor="name">Full Name</label>
                                <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="address">Address</label>
                                <input type="text" id="address" name="address" value={formData.address} onChange={handleInputChange} required />
                            </div>
                            <div className="form-group-split">
                                <div className="form-group">
                                    <label htmlFor="city">City</label>
                                    <input type="text" id="city" name="city" value={formData.city} onChange={handleInputChange} required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="zip">ZIP Code</label>
                                    <input type="text" id="zip" name="zip" value={formData.zip} onChange={handleInputChange} required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} required />
                            </div>
                            <button type="submit" className="btn btn-primary" style={{marginTop: '1rem', width: '100%'}}>Place Order</button>
                        </div>
                    </form>
                </div>
                
                <div className="order-summary-wrapper">
                     <div className="order-summary">
                        <h3 className="summary-title">Order Summary</h3>
                        <div className="summary-items">
                            {basket.map(item => (
                                <div key={item.product.id} className="summary-item">
                                    <span className="item-name">{item.product.title} x {item.quantity}</span>
                                    <span className="item-price">${(item.product.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="summary-totals">
                            <div className="summary-line"><span>Subtotal:</span><span>${subtotal.toFixed(2)}</span></div>
                            <div className="summary-line"><span>Shipping:</span><span>${shipping.toFixed(2)}</span></div>
                            <div className="summary-line"><span>Tax:</span><span>${tax.toFixed(2)}</span></div>
                        </div>
                        <div className="summary-final-total">
                            <span>Total:</span><span className="total-price-value">${total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
            <button onClick={() => onNavigate('basket')} className="back-to-basket-btn">&larr; Back to Basket</button>
        </div>
    );
};

const OrderConfirmationPage = ({ onNavigate }) => {
    return (
        <div className="page-container confirmation-page">
            <i className="fas fa-check-circle confirmation-icon"></i>
            <h2 className="page-title">Order Placed!</h2>
            <p className="empty-page-message" style={{marginBottom: '1.5rem'}}>
                Thank you for your purchase. Your order has been successfully placed and will be on its way shortly.
            </p>
            <button onClick={() => onNavigate('home')} className="btn btn-primary">Continue Shopping</button>
        </div>
    );
};

const HelpCenterPage = () => {
    const [chatHistory, setChatHistory] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [input, setInput] = useState('');

    const sendMessage = async () => {
        if (!input.trim()) return;
        const newUserMessage = { role: 'user', content: input };
        const newChatHistory = [...chatHistory, newUserMessage];
        setChatHistory(newChatHistory);
        setInput('');
        setIsLoading(true);

        const systemPrompt = "You are a friendly and helpful customer service chatbot for an online bookstore. Your name is 'BookBot'. Answer questions about products, orders, or general inquiries about the service. Keep your responses concise and positive.";
        const userQuery = newUserMessage.content;
        const apiKey = "";
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
        const payload = { contents: [{ parts: [{ text: userQuery }] }], systemInstruction: { parts: [{ text: systemPrompt }] } };
        
        try {
            const response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            const result = await response.json();
            const botResponseText = result.candidates?.[0]?.content?.parts?.[0]?.text;
            const botMessage = { role: 'bot', content: botResponseText || 'Sorry, I am unable to respond at the moment. Please try again.' };
            setChatHistory([...newChatHistory, botMessage]);
        } catch (error) {
            console.error('Error sending message to chatbot:', error);
            setChatHistory([...newChatHistory, { role: 'bot', content: 'Sorry, I am unable to respond at the moment. Please try again.' }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } };

    return (
        <div className="page-container help-center-page">
            <h2 className="page-title">Customer Help Center</h2>
            <div className="faq-section">
                <h3 className="faq-title">FAQs</h3>
                <div className="faq-container">
                    <details className="faq-item"><summary className="faq-question">What are your shipping options?</summary><p className="faq-answer">We offer standard and express shipping. Standard shipping takes 5-7 business days, while express takes 1-2 business days.</p></details>
                    <details className="faq-item"><summary className="faq-question">How can I track my order?</summary><p className="faq-answer">You will receive an email with a tracking number once your order has shipped. You can use this number on our carrier's website to track your package.</p></details>
                    <details className="faq-item"><summary className="faq-question">What is your return policy?</summary><p className="faq-answer">We accept returns within 30 days of purchase for a full refund, as long as the item is in its original condition.</p></details>
                </div>
            </div>

            <div className="chatbot-section">
                <h3 className="chatbot-title">Chat with BookBot</h3>
                <div className="chatbot-history">
                    {isLoading && <div className="chat-message bot-message" style={{animation: 'pulse 1.5s infinite'}}>...</div>}
                    {chatHistory.slice().reverse().map((msg, index) => (
                        <div key={index} className={`chat-message ${msg.role === 'user' ? 'user-message' : 'bot-message'}`}>{msg.content}</div>
                    ))}
                </div>
                <div className="chatbot-input-area">
                    <textarea value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown} placeholder="Type your message..." className="chatbot-textarea" rows="1"></textarea>
                    <button onClick={sendMessage} className="chatbot-send-button">Send</button>
                </div>
            </div>
        </div>
    );
};

const AccountPage = () => {
    return (
        <div className="page-container" style={{textAlign: 'center'}}>
            <h2 className="page-title">Account</h2>
            <p className="empty-page-message">This is your account page. In a future update, you'll be able to view your profile and order history here.</p>
        </div>
    );
}

const App = () => {
    const [currentPage, setCurrentPage] = useState('home');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [wishlist, setWishlist] = useState([]);
    const [basket, setBasket] = useState([]);

    const handleNavigate = (page, product = null) => {
        setCurrentPage(page);
        if (product) setSelectedProduct(product);
        window.scrollTo(0, 0);
    };
    const handleProductCardClick = (product) => { setSelectedProduct(product); handleNavigate('product-detail'); };
    const handleSearch = () => {
        const matchingProducts = products.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.author.toLowerCase().includes(searchQuery.toLowerCase()));
        if (matchingProducts.length === 1 && matchingProducts[0].title.toLowerCase() === searchQuery.toLowerCase()) {
            handleProductCardClick(matchingProducts[0]);
        } else {
            handleNavigate('search-results');
        }
        setShowSuggestions(false);
        setSearchQuery('');
    };
    const handleKeyDown = (e) => { if (e.key === 'Enter') handleSearch(); };
    const handleSuggestionClick = (product) => { handleProductCardClick(product); setSearchQuery(''); setShowSuggestions(false); };
    const toggleWishlist = (productId) => setWishlist(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]);
    const isWishlisted = (productId) => wishlist.includes(productId);
    const addToBasket = (product) => {
        setBasket(prev => {
            const existingItem = prev.find(item => item.product.id === product.id);
            if (existingItem) return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
            return [...prev, { product, quantity: 1 }];
        });
    };
    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) { removeItem(productId); return; }
        setBasket(prev => prev.map(item => item.product.id === productId ? { ...item, quantity: newQuantity } : item));
    };
    const removeItem = (productId) => setBasket(prev => prev.filter(item => item.product.id !== productId));
    const clearBasket = () => setBasket([]);
    const handlePlaceOrder = () => { handleNavigate('order-confirmation'); clearBasket(); };
    const handleMoveToBasket = (product) => { addToBasket(product); toggleWishlist(product.id); };

    const filteredProducts = products.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.author.toLowerCase().includes(searchQuery.toLowerCase()));

    const renderPage = () => {
        const props = { onNavigate: handleNavigate, onProductClick: handleProductCardClick, onAddToWishlist: { toggle: toggleWishlist, isWishlisted } };
        switch (currentPage) {
            case 'home': return <HomePage {...props} />;
            case 'products': return <ProductsPage {...props} />;
            case 'product-detail': return <ProductDetailPage {...props} product={selectedProduct} onAddToBasket={addToBasket} />;
            case 'search-results': return (
                <div className="page-container">
                    <h2 className="page-title">Search Results</h2>
                    {filteredProducts.length > 0 ? (
                        <div className="products-grid">
                            {filteredProducts.map(product => <ProductCard key={product.id} product={product} onClick={handleProductCardClick} onAddToWishlist={{ toggle: toggleWishlist, isWishlisted }} />)}
                        </div>
                    ) : <p className="empty-page-message">No matching items found.</p>}
                </div>
            );
            case 'wishlist': return <WishlistPage {...props} wishlist={wishlist} onMoveToBasket={handleMoveToBasket} />;
            case 'basket': return <BasketPage basket={basket} onUpdateQuantity={updateQuantity} onRemoveItem={removeItem} onClearBasket={clearBasket} onCheckout={() => handleNavigate('checkout')} />;
            case 'checkout': return <CheckoutPage basket={basket} onPlaceOrder={handlePlaceOrder} onNavigate={handleNavigate} />;
            case 'order-confirmation': return <OrderConfirmationPage onNavigate={handleNavigate} />;
            case 'help': return <HelpCenterPage />;
            case 'account': return <AccountPage />;
            default: return <HomePage {...props} />;
        }
    };

    return (
        <div className="app-container">
            <StyleInjector css={customCSS} />
            <header className="main-header">
                <div className="header-container">
                    <div className="header-logo-group">
                        {currentPage !== 'home' && (
                            <button onClick={() => handleNavigate('home')} className="back-button" aria-label="Go back to home">
                                <i className="fas fa-arrow-left"></i>
                            </button>
                        )}
                        <h1 className="logo">Book<span>Shop</span></h1>
                    </div>
                    <nav className="desktop-nav">
                        <div className="desktop-nav-list">
                            <button onClick={() => handleNavigate('home')} className="nav-button">Home</button>
                            <button onClick={() => handleNavigate('products')} className="nav-button">Books</button>
                            <button onClick={() => handleNavigate('wishlist')} className="nav-button">
                                <i className="fas fa-heart" style={{marginRight: '0.25rem'}}></i>Wishlist
                                {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
                            </button>
                            <button onClick={() => handleNavigate('basket')} className="nav-button">
                                <i className="fas fa-shopping-basket" style={{marginRight: '0.25rem'}}></i>Basket
                                {basket.length > 0 && <span className="badge basket-badge">{basket.length}</span>}
                            </button>
                            <button onClick={() => handleNavigate('help')} className="nav-button"><i className="fas fa-question-circle" style={{marginRight: '0.25rem'}}></i>Help</button>
                            <button onClick={() => handleNavigate('account')} className="nav-button"><i className="fas fa-user-circle" style={{marginRight: '0.25rem'}}></i>Account</button>
                        </div>
                    </nav>
                    <div className="header-controls">
                        <div className="search-bar-wrapper">
                            <input
                                type="text"
                                placeholder="Search for books..."
                                value={searchQuery}
                                onChange={(e) => { setSearchQuery(e.target.value); setShowSuggestions(e.target.value.length > 0); }}
                                onFocus={() => setShowSuggestions(searchQuery.length > 0)}
                                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                onKeyDown={handleKeyDown}
                                className="search-input"
                            />
                            <button onClick={handleSearch} className="search-button" aria-label="Search"><i className="fas fa-search"></i></button>
                            {showSuggestions && searchQuery.length > 0 && (
                                <div className="search-suggestions">
                                    {filteredProducts.length > 0 ? (
                                        filteredProducts.map(product => (
                                            <div key={product.id} onMouseDown={() => handleSuggestionClick(product)} className="suggestion-item">
                                                <div className="suggestion-title">{product.title}</div>
                                                <div className="suggestion-author">{product.author}</div>
                                            </div>
                                        ))
                                    ) : <div className="suggestion-item" style={{fontStyle: 'italic', color: 'var(--gray-500)'}}>No matches found.</div>}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>
            <main className="main-content">{renderPage()}</main>
            <footer className="main-footer">
                <div className="footer-content">
                    <div className="footer-grid">
                        <div className="footer-column"><h3>Our Company</h3><ul><li><a href="#">About Us</a></li><li><a href="#">Careers</a></li><li><a href="#">Contact</a></li></ul></div>
                        <div className="footer-column"><h3>Products</h3><ul><li><a href="#">Fiction</a></li><li><a href="#">Non-Fiction</a></li><li><a href="#">Children's Books</a></li></ul></div>
                        <div className="footer-column"><h3>Support</h3><ul><li><a href="#">FAQs</a></li><li><a href="#">Help Center</a></li><li><a href="#">Live Chat</a></li></ul></div>
                        <div className="footer-column"><h3>Legal</h3><ul><li><a href="#">Privacy Policy</a></li><li><a href="#">Terms of Service</a></li></ul></div>
                    </div>
                    <div className="footer-bottom"><p>&copy; 2024 BookShop. All rights reserved.</p></div>
                </div>
            </footer>
        </div>
    );
};

export default App;

