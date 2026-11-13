// Pemetaan gambar foto laptop representatif berkualitas tinggi untuk 15 laptop penelitian
// Menggunakan gambar laptop profesional dengan latar bersih (clean white/studio background)

export const LAPTOP_IMAGES: Record<number, string> = {
  // 1: Acer Aspire 5 Slim A514
  1: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80",
  // 2: Asus Vivobook Pro 14 K3400PH
  2: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
  // 3: Avita Essential 14
  3: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80",
  // 4: Axio Slimbook 14
  4: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=600&q=80",
  // 5: Dell Vostro 15 3510
  5: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80",
  // 6: HP(Hawlett Packard) 250 G8
  6: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=600&q=80",
  // 7: HP(Hawlett Packard) Pavilion X360 DY0063TU
  7: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80",
  // 8: Infinix Inbox X2
  8: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80",
  // 9: Lenovo Ideapad Slim 3 14
  9: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
  // 10: MSI SUMMIT E14 EVO (Top Rank #1)
  10: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=600&q=80",
  // 11: Zyrex NB SKY 360 Touch Screen
  11: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80",
  // 12: Toshiba Satelite Pro C40H
  12: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80",
  // 13: Lenovo ThinkPad E14 G2
  13: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80",
  // 14: Acer Aspire 3 Slim A314
  14: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
  // 15: Asus A416JAO
  15: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=600&q=80",
};

export const HERO_LAPTOP_IMG =
  "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80";

export function getLaptopImage(id: number): string {
  return (
    LAPTOP_IMAGES[id] ??
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80"
  );
}

