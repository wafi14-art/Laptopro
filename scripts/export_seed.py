"""Ekspor data bersih + nilai acuan (Excel) ke JSON untuk seed DB dan uji unit.
Pemakaian: python3 scripts/export_seed.py data/saw_dihitung_ulang.xlsx
"""
import json, sys, openpyxl

wb = openpyxl.load_workbook(sys.argv[1], data_only=True)
bobot = [wb["Bobot"].cell(row=r, column=5).value for r in range(4, 9)]
rows = list(wb["Data"].iter_rows(min_row=2, values_only=True))
laptops = [dict(id=r[0], manufacturer=r[1], price=r[2], cpuGhz=r[3], ramGb=r[4], ssdGb=r[5], weightKg=r[6]) for r in rows]
reference = dict(
    weights=dict(zip(["price", "cpuGhz", "ramGb", "ssdGb", "weightKg"], bobot)),
    results=[dict(id=r[0], score=r[12], rank=r[13]) for r in rows],
)
json.dump(laptops, open("data/laptops.json", "w"), ensure_ascii=False, indent=1)
json.dump(reference, open("data/reference.json", "w"), indent=1)
print(len(laptops), reference["weights"])
