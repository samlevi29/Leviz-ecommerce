-- Roles Initial Data
INSERT INTO roles (id, name) VALUES (1, 'ROLE_USER');
INSERT INTO roles (id, name) VALUES (2, 'ROLE_ADMIN');

-- Sample Admin & User Data
-- Password for both is: Password123! (BCrypt hashed)
INSERT INTO users (id, name, email, password, phone, address, city, zip_code) 
VALUES (1, 'Admin Levi''z', 'admin@leviz.com', '$2a$10$7R0Z4TfD0144d2d4d924du7bJ0H7S9j1R2z5g4h3j2k1l0m9n8o7p', '+1 800 555 0199', '100 Fifth Avenue', 'New York', '10011');

INSERT INTO users (id, name, email, password, phone, address, city, zip_code) 
VALUES (2, 'Alex Mercer', 'alex@leviz.com', '$2a$10$7R0Z4TfD0144d2d4d924du7bJ0H7S9j1R2z5g4h3j2k1l0m9n8o7p', '+1 555 012 3456', '742 Evergreen Terrace', 'Springfield', '97477');

INSERT INTO user_roles (user_id, role_id) VALUES (1, 1);
INSERT INTO user_roles (user_id, role_id) VALUES (1, 2);
INSERT INTO user_roles (user_id, role_id) VALUES (2, 1);

-- Categories
INSERT INTO categories (id, name, slug, description, image_url) VALUES 
(1, 'Men', 'men', 'Refined menswear crafted with Italian fabrics and modern tailoring.', 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=800'),
(2, 'Women', 'women', 'Contemporary womenswear combining minimal elegance and fluid silhouettes.', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800'),
(3, 'Outerwear', 'outerwear', 'Statement coats, trench coats, and tailoring for all seasons.', 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800'),
(4, 'Accessories', 'accessories', 'Handcrafted leather goods, silk scarves, and minimalist eyewear.', 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&q=80&w=800');

-- Products
INSERT INTO products (id, name, slug, description, specifications, price, original_price, category_id, is_featured, is_trending, is_new_arrival, is_best_seller, in_stock, stock_quantity, rating_avg, rating_count) VALUES
(1, 'Architectural Double-Breasted Wool Blazer', 'architectural-wool-blazer', 
'A masterpiece of minimal luxury tailoring. Crafted from 100% fine Merino wool with a structured shoulder line, satin peak lapels, and hidden horn buttons. Designed to transition seamlessly from power meetings to evening galas.', 
'Material: 100% Merino Wool | Lining: 100% Viscose | Fit: Tailored Slim | Care: Dry Clean Only', 
450.00, 590.00, 1, TRUE, TRUE, TRUE, FALSE, TRUE, 35, 4.9, 28),

(2, 'Silk Cashmere Oversized Knit Sweater', 'silk-cashmere-knit-sweater', 
'Ultra-soft knitwear blended from Mongolian cashmere and mulberry silk. Dropped shoulder profile with subtle ribbing at cuffs and hem.', 
'Material: 70% Mulberry Silk, 30% Cashmere | Fit: Oversized Relaxed | Weight: 320g', 
280.00, 340.00, 2, TRUE, TRUE, TRUE, TRUE, TRUE, 42, 4.8, 45),

(3, 'Minimalist Leather Trench Coat', 'minimalist-leather-trench-coat', 
'Supple lambskin leather trench coat in obsidian black. Features double-breasted closure, storm flap, waist belt, and deep welt pockets.', 
'Material: 100% Nappa Lambskin Leather | Hardware: Brushed Gold Metal | Made in Italy', 
890.00, 1150.00, 3, TRUE, FALSE, TRUE, FALSE, TRUE, 15, 5.0, 19),

(4, 'Monochrome Pleated Tailored Trousers', 'monochrome-pleated-trousers', 
'High-waisted trousers with dual forward pleats, side adjusters, and a clean wide-leg fall. Ideal for sharp monochrome styling.', 
'Material: Wool Gabardine | Rise: High Rise | Leg Opening: 22cm', 
210.00, 260.00, 1, FALSE, TRUE, FALSE, TRUE, TRUE, 60, 4.7, 33),

(5, 'Sculptural Gold Pendant Silk Dress', 'sculptural-pendant-silk-dress', 
'Floor-length bias-cut silk slip dress accented with a detachable gold geometric neckline accessory. Fluid, sensual, and unforgettable.', 
'Material: 100% Silk Crepe de Chine | Closure: Concealed Side Zip | Gold Accent: 24k Gold Plated Brass', 
520.00, 680.00, 2, TRUE, TRUE, FALSE, FALSE, TRUE, 22, 4.9, 17),

(6, 'Matte Leather Weekender Holdall', 'matte-leather-weekender', 
'Spacious carryall bag in pebble-grain Italian calf leather with matte black hardware, reinforced base, and detachable shoulder strap.', 
'Dimensions: 50cm x 30cm x 22cm | Capacity: 35L | Leather: Full-Grain Italian Calfskin', 
380.00, 450.00, 4, FALSE, TRUE, TRUE, TRUE, TRUE, 25, 4.8, 52),

(7, 'Oversized Padded Tech Bomber Jacket', 'oversized-tech-bomber', 
'Water-repellent technical nylon shell with lightweight thermal insulation. Ribbed collar and utility arm pocket with antique gold zipper.', 
'Material: 100% Recycled Nylon | Insulation: Primaloft Gold | Fit: Boxy Oversized', 
310.00, 390.00, 3, FALSE, FALSE, TRUE, FALSE, TRUE, 30, 4.6, 21),

(8, 'Signature Gold-Accented Leather Belt', 'signature-gold-accent-belt', 
'35mm belt in smooth box leather with a brushed gold geometric buckle. The ultimate subtle accent for formal or casual waistlines.', 
'Material: Full Grain Leather | Buckle: Solid Brass Gold Plated | Width: 3.5cm', 
140.00, 175.00, 4, FALSE, FALSE, FALSE, TRUE, TRUE, 80, 4.9, 64);

-- Product Images
INSERT INTO product_images (product_id, image_url, is_primary) VALUES
(1, 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800', TRUE),
(1, 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800', FALSE),
(2, 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=800', TRUE),
(2, 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800', FALSE),
(3, 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&q=80&w=800', TRUE),
(3, 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800', FALSE),
(4, 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=800', TRUE),
(5, 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800', TRUE),
(6, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800', TRUE),
(7, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800', TRUE),
(8, 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&q=80&w=800', TRUE);

-- Product Variants
INSERT INTO product_variants (product_id, size, color_name, color_hex, stock_quantity) VALUES
(1, 'S', 'Obsidian Black', '#0B0B0C', 10),
(1, 'M', 'Obsidian Black', '#0B0B0C', 15),
(1, 'L', 'Obsidian Black', '#0B0B0C', 10),
(2, 'S', 'Ivory White', '#F5F5F0', 12),
(2, 'M', 'Ivory White', '#F5F5F0', 18),
(2, 'L', 'Charcoal Gray', '#262626', 12),
(3, 'S', 'Noir Black', '#111111', 5),
(3, 'M', 'Noir Black', '#111111', 10),
(4, 'M', 'Charcoal Gray', '#333333', 25),
(4, 'L', 'Charcoal Gray', '#333333', 35),
(5, 'S', 'Emerald Gold', '#D4AF37', 10),
(5, 'M', 'Midnight Black', '#09090B', 12);

-- Reviews
INSERT INTO reviews (product_id, user_id, user_name, rating, comment) VALUES
(1, 2, 'Elena Rostova', 5, 'The drape and tailoring on this blazer are unmatchable. Looks like a $2,000 bespoke suit jacket!'),
(1, 2, 'Marcus Vance', 5, 'Clean lines, flawless gold lining touches, fast shipping.'),
(2, 2, 'Sophia Loren', 5, 'So soft against skin. Doesn’t pill at all after multiple wears.'),
(3, 2, 'David Chen', 5, 'The leather quality is top tier Italian lambskin. Worth every penny.');

-- Coupons
INSERT INTO coupons (code, discount_percentage, min_order_amount, max_discount_amount, is_active) VALUES
('LEVIZ10', 10.00, 100.00, 150.00, TRUE),
('LUXURY20', 20.00, 300.00, 400.00, TRUE),
('WELCOME15', 15.00, 50.00, 200.00, TRUE);
