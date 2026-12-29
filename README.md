# casagusto.tr

Canlı site bu depodan yayınlanır (GitHub Pages, `main` dalı).

**Günlük değişiklik yalnız `menu.js` dosyasında yapılır:** ürün, fiyat, içerik, alerjen, kalori, çalışma saatleri (`SAATLER`) ve fiyat tarihi (`FIYAT_NOTU`). Değişiklik kaydedildikten sonra 10 dakika içinde sitede görünür.
Pizza içeriğine yazılan ve tanınan malzemeler 3D pizzanın üstüne de düşer.

- `index.html`, `stil.css`: sayfa ve görünüm
- `site.js`: menü, arama, alerjen işaretleme, bowl kurucu, Masam, açık/kapalı bilgisi
- `sahne.js`: açılış ve pizza seçici
- `pizza3d.js`: 3D pizza (three.js 0.180, MIT; kullanılan parçalar `kutuphane/three.parca.js`)
- `gorsel/pizza-<ad>.webp` ve `-k.webp`: hazır pizza resimleri (menü ve 3D açılamayan cihazlar için)
- `robots.txt`, `sitemap.xml`, `404.html`: arama motorları ve kayıp sayfa
- `CNAME`: alan adı, silinmemeli

Kod dosyası değişirse `index.html` ve `sahne.js` içindeki `?v=` numarası artırılır.
