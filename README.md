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

Duyurular ana sayfadaki "Neler oluyor?" bölümünde listelenir. Ana sayfa en yeni beş duyuruyu gösterir.

## Sosyal hesaplar ve e-posta

`_config.yml` dosyasındaki `email`, `instagram` ve `tiktok` satırlarını değiştir. Hesap adını @ olmadan yaz. Boş bırakılan hesap sitede görünmez.

## E-posta kaydı (Brevo)

Sitedeki "Haberdar ol" alanı Brevo'daki kayıt formuna bağlı. Formun adresi ve robot doğrulamasının (reCAPTCHA v3) site anahtarı `_config.yml` dosyasındaki `brevo_form_action` ve `brevo_recaptcha_sitekey` satırlarında. Brevo'da yeni bir form hazırlarsan bu iki satırı yeni formun kodundaki `action="..."` ve `data-sitekey="..."` değerleriyle değiştir.

`brevo_form_action` boşken sitede form yerine e-posta bağlantısı görünür.

## Dosyalar

| Dosya | Ne işe yarar |
| --- | --- |
| `index.html` | Ana sayfanın bölümleri |
| `_layouts/default.html` | Bütün sayfaların ortak üst ve alt kısmı |
| `_layouts/yazi.html` | Duyuru sayfası |
| `_includes/` | Üst şerit ve e-posta kaydı |
| `tesekkurler.html` | E-posta kaydından sonra görünen sayfa |
| `link.html` | Sosyal medya profillerine konan bağlantı sayfası (`/link/`). Hesapları `_config.yml` dosyasından alır, en yeni duyuruyu kendiliğinden ekler |
| `assets/site.css` | Bütün stiller |
| `assets/canli.js` | Kaydırınca başlayan hareketler. `data-canli` taşıyan öğeler ekrana girince canlanır |
| `marka/` | Marka rehberi, logolar, yazı tipleri |

Tasarımda [marka rehberine](marka/README.md) uy.
