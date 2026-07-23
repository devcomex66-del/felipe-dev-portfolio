import csv
import random
from datetime import date, timedelta
from pathlib import Path

random.seed(42)
products = {
    "Tecnologia": [("Notebook", 3900, 2850), ("Monitor", 1250, 790), ("Teclado", 310, 165)],
    "Casa": [("Cafeteira", 420, 245), ("Luminária", 180, 82), ("Organizador", 95, 38)],
    "Escritório": [("Cadeira", 980, 580), ("Mesa", 760, 430), ("Mochila", 260, 125)],
    "Áudio": [("Headset", 390, 215), ("Caixa de som", 550, 310), ("Microfone", 690, 390)],
}
regions = ["Sudeste", "Sul", "Nordeste", "Centro-Oeste", "Norte"]
sellers = ["Ana Lima", "Bruno Silva", "Carla Souza", "Diego Alves", "Elisa Rocha", "Felipe Melo"]
channels = ["E-commerce", "Marketplace", "Loja física"]
start = date(2025, 1, 1)
rows = []

for number in range(1, 701):
    category = random.choice(list(products))
    product, base_price, base_cost = random.choice(products[category])
    units = random.choices([1, 2, 3, 4], weights=[58, 26, 11, 5])[0]
    discount = random.choice([0, 0, 0, .05, .1])
    revenue = round(base_price * units * (1 - discount), 2)
    cost = round(base_cost * units, 2)
    rows.append([
        f"PED-{number:04}", start + timedelta(days=random.randint(0, 545)),
        region := random.choice(regions), random.choice(sellers), category, product,
        random.choice(channels), units, revenue, cost,
    ])

output = Path(__file__).parent / "data" / "sales.csv"
output.parent.mkdir(exist_ok=True)
with output.open("w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerow(["order_id", "date", "region", "seller", "category", "product", "channel", "units", "revenue", "cost"])
    writer.writerows(rows)
print(f"{len(rows)} registros gerados em {output}")
