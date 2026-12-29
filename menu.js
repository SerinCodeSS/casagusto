/* CASA GUSTO MENÜSÜ
   Pizza içerikleri 3D pizzayı da besler: buraya yazılan malzeme pizzanın üstüne düşer.
   Fiyat ya da ürün değiştirmek için yalnız bu dosya düzenlenir.
   Ürün: [ad, fiyat, içerik, kalori, alerjenler, not]
   Alerjenler: G gluten, S süt, Y yumurta, A sert kabuklu yemiş, B balık, Soya, Kereviz, Susam, Hardal (boşlukla ayrılır)
   Alerjen alanı: "" = yalnız not yazılır, "-" = alerjen içermez, yazılmamış = bölüm hiç görünmez
   uyari: kategori başlığının altında çıkan alerjen notu */
/* Çalışma saatleri: Pazar'dan Cumartesi'ye 7 gün. [açılış, kapanış] ya da kapalıysa null.
   "Şu an açık" yazısı ve hafta çizelgesi buradan hesaplanır. */
const SAATLER = [null,[9,20],[9,20],[9,20],[9,20],[9,20],[9,20]];
const FIYAT_NOTU = "Bu menüdeki fiyatlar Ekim 2026 itibarıyla geçerlidir.";
const MENU = [
 {id:"pizza", ad:"Pizza", alt:"İtalyan ruhu, her dilimde.", simge:"pizza", urunler:[
  ["Margherita",350,"Pizza sosu · Mozzarella · Taze fesleğen","≈ 850 kcal","G S"],
  ["Hindi Füme",495,"Pizza sosu · Hindi füme · Burrata · Antep fıstığı · Fesleğen · Parmesan","≈ 1.050 kcal","G S A"],
  ["Dört Peynir",450,"Mozzarella · Parmesan · Ricotta · Gorgonzola · Roka","≈ 1.000 kcal","G S"],
  ["Trüflü",450,"Mozzarella · Mantar · Trüf yağı","≈ 900 kcal","G S"],
  ["Pepperoni",450,"Mozzarella · Pepperoni · Sucuk · Fesleğen","≈ 1.050 kcal","G S"],
  ["Vejetaryen",325,"Domates sos · Mozzarella · Parmesan · Fesleğen · Pesto · Marine fırın sebzeleri (kabak, patlıcan, kırmızı biber, mor soğan)","≈ 950 kcal","G S A"],
  ["Füme Kaburga",550,"Mozzarella · Füme kaburga · Parmesan · Roka · Kuru domates","≈ 1.050 kcal","G S"]]},
 {id:"pasta", ad:"Pasta", alt:"İtalya’dan sofranıza.", simge:"pasta", urunler:[
  ["Penne Alfredo",295,"","≈ 850 kcal","G S"],
  ["Bolonez Soslu Linguine",350,"","≈ 800 kcal","G Y","Kullanılan makarnaya göre değişebilir."],
  ["Pesto Tavuklu Penne",295,"","≈ 900 kcal","G S A"],
  ["Mac & Cheese, Çıtır Tavuklu",295,"","≈ 1.050 kcal","G S Y"]]},
 {id:"salad", ad:"Salata", alt:"Taze, renkli, lezzetli.", simge:"salad", urunler:[
  ["Sezar Salata",275,"","≈ 550 kcal","G S Y B"],
  ["Akdeniz Salata",250,"","≈ 350 kcal","S","Peynir kullanılıyorsa."]]},
 {id:"bowl", ad:"Bowl", alt:"Sevdiğiniz lezzetler bir arada.", simge:"bowl", urunler:[
  ["Standart Bowl",295,"150 g tavuk · 250 g basmati pilav · 2 çeşit meze · 4 çeşit garnitür","≈ 750 kcal","","Seçilen meze ve soslara göre değişebilir."],
  ["Bol Bol Bowl",375,"250 g tavuk · 350 g basmati pilav · 3 çeşit meze · 5 çeşit garnitür","≈ 1.050 kcal","","Seçilen meze ve soslara göre değişebilir."],
  ["Sporcu Bowl",350,"300 g marine ızgara tavuk · 200 g basmati pilav · 2 meze · 5 garnitür","≈ 750 kcal","","Marine sosu ve seçilen mezeye göre değişebilir."],
  ["Çıtır Bowl",350,"Çıtır ürün · Kaşık patates","≈ 850 kcal","G Y","Çıtır ürünün içeriğine göre değişebilir."]],
  ekler:[
  {ad:"Mezeler", urunler:[
   ["Haydari",null,"","≈ 180 kcal / porsiyon","S"],
   ["Havuç Tarator",null,"","≈ 220 kcal / porsiyon","S A","Tarife göre değişebilir."],
   ["Enginar Salatası",null,"Enginar kalbi · Havuç · Bezelye · Patates · Dereotu · Limon · Zeytinyağı","≈ 150 kcal / porsiyon","Soya Kereviz","Hazır garnitür veya sos içeriğine göre iz içerebilir."],
   ["Rus Salatası",null,"","≈ 250 kcal / porsiyon","S Y","Mayoneze ve reçeteye göre değişebilir."],
   ["Avokado Salatası",null,"Avokado · Akdeniz yeşillikleri · Çeri domates · Salatalık · Zeytinyağı · Limon sosu","≈ 230 kcal / porsiyon","A","Ceviz veya fındık ekleniyorsa."],
   ["Babagannuş",null,"Közlenmiş patlıcan · Közlenmiş biber · Domates · Sarımsak · Zeytinyağı · Nar ekşisi · Baharatlar","≈ 120 kcal / porsiyon","Susam","Tahin ekleniyorsa."],
   ["Hint Usulü Raita",null,"","≈ 150 kcal / porsiyon","S"],
   ["Yoğurtlu Köz Patlıcan",null,"","≈ 180 kcal / porsiyon","S"]]},
  {ad:"Garnitürler", liste:["Çeri Domates","Mısır","Kornişon Turşu","Haşlanmış Nohut","Bezelye","Siyah Zeytin","Yeşil Zeytin","Közlenmiş Kapya","Brokoli","Jalapeño Turşusu","Salatalık","Pancar Turşusu"]},
  {ad:"Tavuk", urunler:[
   ["Izgara Marine Tavuk Göğsü",null,"","≈ 500 kcal","","Kullanılan marinasyona göre değişebilir."],
   ["Soya Soslu Tavuk",null,"","≈ 650 kcal","G Soya"],
   ["BBQ Soslu Tavuk",null,"","≈ 650 kcal","G Hardal","Sosun içeriğine göre değişebilir."],
   ["Kremalı Mantarlı Tavuk",null,"","≈ 750 kcal","S"],
   ["Sweet Chili Soslu Tavuk",null,"","≈ 700 kcal","","Kullanılan sweet chili sosun etiketine göre."],
   ["Köri Soslu Tavuk",null,"","≈ 650 kcal","S","Krema kullanılıyor."]]}]},
 {id:"crispy", ad:"Çıtırlar", alt:"Çıtır çıtır mutluluk.", simge:"crispy", urunler:[
  ["Çıtır Şnitzel Tabağı",395,"","≈ 900 kcal","G Y"],
  ["Çıtır Fingers Tabağı",425,"","≈ 850 kcal","G Y"],
  ["Kaşık Patates",150,"200 g","","-"]]},
 {id:"desserts", ad:"Tatlılar", alt:"Tatlı bir kapanış.", simge:"tatli", urunler:[
  ["Brownie",175,"","≈ 400 kcal","G S Y"],["San Sebastian",250,"","≈ 450 kcal","G S Y"],["Tiramisu",225,"","≈ 400 kcal","G S Y"]]},
 {id:"hot", ad:"Sıcak İçecekler", alt:"Sıcak bir kahve molası.", uyari:"Sütsüz görünen içeceklerin ve kullanılan şurup ile sosların alerjen bilgisi için ekibimize sorun.", simge:"icecek", urunler:[
  ["Latte",150,"","≈ 150 kcal","S"],["Cappuccino",150,"","≈ 110 kcal","S"],["Caramel Latte",170,"","≈ 220 kcal","S"],["Mocha",170,"","≈ 220 kcal","S"],
  ["White Mocha",170,"","≈ 230 kcal","S"],["Americano",130,"","≈ 3 kcal"],["Cortado",140,"","≈ 60 kcal","S"],["Flat White",160,"","≈ 120 kcal","S"],
  ["Caramel Macchiato",170,"","≈ 200 kcal","S"],["Vanilla Latte",170,"","≈ 150 kcal","S"],["Single Espresso",90,"","≈ 3 kcal"],["Double Espresso",130,"","≈ 6 kcal"],
  ["Filtre Kahve",110,"","≈ 5 kcal"],["Türk Kahvesi",90,"","≈ 5 kcal"],["Double Türk Kahvesi",130,"",""],["Çay",25,"",""]]},
 {id:"ice", ad:"Buzlu Kahveler", alt:"Buz gibi kahve keyfi.", uyari:"Sütsüz görünen içeceklerin ve kullanılan şurup ile sosların alerjen bilgisi için ekibimize sorun.", simge:"icecek", urunler:[
  ["Ice Latte",170,"","≈ 150 kcal","S"],["Ice Cappuccino",170,"","≈ 110 kcal","S"],["Ice Caramel Latte",190,"","≈ 220 kcal","S"],["Ice Mocha",190,"","≈ 220 kcal","S"],
  ["Ice White Mocha",190,"","≈ 230 kcal","S"],["Cold Brew",120,"","≈ 5 kcal"],["Sütlü Filtre Kahve",130,"","","S"],["Ice Americano",150,"","≈ 3 kcal"],
  ["Ice Flat White",180,"","≈ 120 kcal","S"],["Ice Caramel Macchiato",190,"","≈ 200 kcal","S"],["Ice Vanilla Latte",190,"","≈ 150 kcal","S"]]},
 {id:"soft", ad:"Soğuk İçecekler", alt:"Ferahlatan lezzetler.", uyari:"Alerjen yazmayan içeceklerin içeriği için ekibimize sorun.", simge:"icecek", urunler:[
  ["Su",25,"",""],["Ayran",60,"","≈ 60 kcal","S"],["Cool Lime",180,"","≈ 90 kcal"],["Berry Hibiscus",180,"","≈ 110 kcal"],
  ["Çilekli Matcha Latte",200,"","≈ 200 kcal","S"],["Matcha Latte",180,"","≈ 165 kcal","S"],["Ice Tea",90,"","≈ 65–70 kcal"],["San Pellegrino",100,"","0 kcal"],
  ["Meyveli San Pellegrino",125,"","≈ 130 kcal"],["Pepsi / Pepsi Max",90,"","Pepsi ≈ 140 kcal"],["Seven Up",90,"","≈ 100 kcal"],["Tropicana",90,"","≈ 110 kcal"],
  ["Red Bull 250 ml",125,"","≈ 115 kcal"],["Churchill",150,"",""]]}
];
