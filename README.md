# DIG-ARK web sitesi

[digarkege.github.io](https://digarkege.github.io) adresindeki sitenin kaynağı. Site Jekyll ile kurulu; `main` dalına gönderilen her değişiklikten sonra GitHub siteyi kendisi yeniden kurar. Bilgisayarına bir şey kurman gerekmez.

## Duyuru eklemek

`_posts` klasörüne `YIL-AY-GÜN-kisa-ad.md` adında bir dosya ekle. Örnek: `_posts/2027-01-15-ilk-bulusma.md`

```markdown
---
title: İlk buluşma
---

Duyurunun metni buraya. Markdown ile yaz.
```

İlk duyuruyla birlikte ana sayfada "Duyurular" bölümü ve menüde bağlantısı kendiliğinden görünür. Ana sayfa en yeni beş duyuruyu listeler.

## Sosyal hesaplar ve e-posta

`_config.yml` dosyasındaki `email`, `instagram` ve `tiktok` satırlarını değiştir. Hesap adını @ olmadan yaz. Boş bırakılan hesap sitede görünmez.

## Dosyalar

| Dosya | Ne işe yarar |
| --- | --- |
| `index.html` | Ana sayfanın bölümleri |
| `_layouts/default.html` | Bütün sayfaların ortak üst ve alt kısmı |
| `_layouts/yazi.html` | Duyuru sayfası |
| `_includes/` | Menü ve sosyal bağlantılar |
| `assets/site.css` | Bütün stiller |
| `marka/` | Marka rehberi, logolar, yazı tipleri |

Tasarımda [marka rehberine](marka/README.md) uy.
