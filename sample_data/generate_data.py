import csv
import random
import datetime

def generate_dataset(filepath, num_records=25000):
    headers = [
        "order_id", "order_date", "product_id", "product_category", "price", 
        "discount_percent", "quantity_sold", "customer_region", "payment_method", 
        "rating", "review_count", "discounted_price", "total_revenue"
    ]
    
    categories = ["Books", "Fashion", "Electronics", "Home & Kitchen", "Sports", "Beauty"]
    regions = ["North America", "Asia", "Europe", "South America", "Africa", "Australia"]
    payments = ["UPI", "Credit Card", "PayPal", "Debit Card", "Bank Transfer"]
    
    start_date = datetime.date(2022, 1, 1)
    end_date = datetime.date(2024, 3, 15)
    delta = end_date - start_date
    
    with open(filepath, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        
        for i in range(1, num_records + 1):
            order_id = i
            random_days = random.randrange(delta.days)
            order_date = start_date + datetime.timedelta(days=random_days)
            product_id = random.randint(1000, 9999)
            category = random.choice(categories)
            
            # Base price simulation based on category
            if category == "Electronics":
                price = round(random.uniform(50.0, 1500.0), 2)
            elif category == "Books":
                price = round(random.uniform(5.0, 50.0), 2)
            else:
                price = round(random.uniform(10.0, 500.0), 2)
            
            discount = random.choice([0, 5, 10, 15, 20, 25, 30, 40, 50])
            qty = random.randint(1, 10)
            region = random.choice(regions)
            payment = random.choice(payments)
            
            # Engagement metrics
            rating = round(random.uniform(1.0, 5.0), 1)
            review_count = random.randint(0, 5000)
            
            # Calculations
            discounted_price = round(price * (1.0 - (discount / 100.0)), 2)
            total_revenue = round(discounted_price * qty, 2)
            
            writer.writerow([
                order_id, order_date.strftime("%Y-%m-%d"), product_id, category, price,
                discount, qty, region, payment, rating, review_count, 
                discounted_price, total_revenue
            ])

if __name__ == "__main__":
    import sys
    import os
    
    target_dir = sys.argv[1]
    os.makedirs(target_dir, exist_ok=True)
    filepath = os.path.join(target_dir, "amazon_sales.csv")
    generate_dataset(filepath)
    print(f"Successfully generated {filepath}")
