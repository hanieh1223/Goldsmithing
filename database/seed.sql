-- Demo catalogue records for local development only.
-- Run after database/erd-schema.sql. Values are stored in IRR (rial).
USE goldsmithing;

INSERT INTO categories (name, slug, description) VALUES
('انگشتر', 'rings', 'انواع انگشتر طلا و جواهر'),
('نیم ست', 'sets', 'نیم ست‌های طلا'),
('گوشواره', 'earrings', 'انواع گوشواره'),
('دستبند', 'bracelets', 'انواع دستبند'),
('حلقه', 'bands', 'حلقه و حلقه ست')
ON DUPLICATE KEY UPDATE name=VALUES(name);

INSERT INTO products (category_id, name, slug, description, price_irr, stock, is_active)
SELECT c.id, p.name, p.slug, p.description, p.price_irr, p.stock, 1
FROM (
  SELECT 'rings' category_slug, 'انگشتر جواهر کد ۱۸۵۰' name, 'ring-1850' slug,
         'انگشتری ظریف با طراحی چشم‌نواز و پرداخت دقیق.' description, 468500000 price_irr, 4 stock
  UNION ALL SELECT 'rings','انگشتر جواهر کد ۱۸۰','ring-180','طراحی مینیمال و خوش‌تراش با جلوه‌ای کلاسیک.',47500000,6
  UNION ALL SELECT 'rings','انگشتر جواهر کد ۱۸۱','ring-181','ترکیبی از ظرافت و سادگی برای استفاده روزمره.',47500000,5
  UNION ALL SELECT 'sets','نیم‌ست طلای روژین','rozhin-set','نیم‌ستی هماهنگ با خطوطی ظریف.',128000000,3
  UNION ALL SELECT 'earrings','گوشواره طلای ظریف','fine-earrings','گوشواره‌ای سبک و خوش‌فرم برای استایل روزانه.',69000000,8
  UNION ALL SELECT 'bracelets','دستبند طلای کلاسیک','classic-bracelet','دستبندی با طراحی ماندگار و جزئیات دقیق.',89000000,4
  UNION ALL SELECT 'bands','حلقه ست','couple-bands','حلقه‌ای ساده و شیک برای ثبت خاطره‌های ماندگار.',152000000,2
) p
JOIN categories c ON c.slug=p.category_slug
ON DUPLICATE KEY UPDATE
  name=VALUES(name), description=VALUES(description),
  price_irr=VALUES(price_irr), stock=VALUES(stock), is_active=1;

INSERT INTO product_images (product_id, image_url, is_main, sort_order)
SELECT p.id, x.image_url, 1, 0
FROM (
  SELECT 'ring-1850' slug, '/images/mahsoljpg.jpg' image_url
  UNION ALL SELECT 'ring-180','/images/mahsol1.jpg'
  UNION ALL SELECT 'ring-181','/images/mahsol2.jpg'
  UNION ALL SELECT 'rozhin-set','/images/mahsol1_box3.jpg'
  UNION ALL SELECT 'fine-earrings','/images/mahsol2_box3.jpg'
  UNION ALL SELECT 'classic-bracelet','/images/mahsol3_box3.jpg'
  UNION ALL SELECT 'couple-bands','/images/mahsol4_box3.jpg'
) x
JOIN products p ON p.slug=x.slug
WHERE NOT EXISTS (
  SELECT 1 FROM product_images pi WHERE pi.product_id=p.id AND pi.is_main=1
);
