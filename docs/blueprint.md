# **App Name**: BioBloom E-Commerce

## Core Features:

- User Authentication: Secure user registration, login, and profile management with Firebase Auth. Includes functionality for account recovery.
- Product Catalog Management: Admin interface for managing products: create, read, update, and delete products with details such as name, description, price, and category. Utilizes Firestore.
- Category Management: Admin interface for creating, managing, and organizing product categories with hierarchical support.  Utilizes Firestore.
- Shopping Cart: Allow users to add products to a cart, adjust quantities, and proceed to checkout. Stores cart data temporarily using local storage.
- Order Processing: Process user orders, update inventory, and record transaction history in Firestore.
- Personalized Product Recommendations: AI-powered recommendations that use purchase history to suggest relevant products.  The system acts as a tool to surface potentially relevant products and incorporate those as the basis for display of appropriate selections. The results should be manually screened to ensure alignment with app guidelines before display.
- Admin Dashboard: Provides an overview of key metrics, sales data, and user activity.

## Style Guidelines:

- Primary color: Vibrant green (#70A87E), reflecting the 'green bio' theme and promoting growth and nature.
- Background color: Light desaturated green (#E4EAE5), creating a soft, calming base. Suitable for both light and dark modes.
- Accent color: Earthy brown (#A88B70) to add warmth and balance, suitable for highlights and interactive elements.
- Headline font: 'Poppins' (sans-serif) for a contemporary and readable feel. For body text, use 'PT Sans' (sans-serif).
- Use clean, minimalist icons representing product categories, user actions, and navigation. Aim for consistency and clarity.
- Implement a modular layout with clear content sections. Utilize a grid system to maintain consistency across different screen sizes. Follow a DRY approach in both components and folder structure.
- Incorporate subtle transitions and animations to enhance user experience (e.g., loading indicators, button hover effects).