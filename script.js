
const cityInfoCards = {
  "İstanbul": {
    title: "İstanbul",
    subtitle: "Marmara Geçiş İklimi",
    region: "İstanbul Marmara Bölgesi’nde yer alır.",
    features: [
      "Marmara Geçiş İklimi kuşağındadır.",
      "Yazlar genellikle sıcak, kışlar serin ve yağışlı geçer.",
      "Karadeniz ve Akdeniz iklimleri arasında geçiş özellikleri gösterir.",
      "Yıllık sıcaklık farkı iç bölgelere göre daha düşüktür.",
      "Yağış yıl içine dağılmıştır."
    ]
  },
  "Kocaeli": {
    title:"Kocaeli", subtitle:"Marmara Geçiş İklimi",
    features:["Karadeniz etkisi belirgindir.","Her mevsim yağış alır.","Nem oranı yüksektir.","Orman alanları geniştir.","Sanayiye rağmen yağışlı yapı korunur."]
  },
  "Sakarya": {
    title:"Sakarya", subtitle:"Marmara Geçiş İklimi",
    features:["Karadeniz etkisi güçlüdür.","Yıl boyu yağış görülür.","Yazlar sıcak ve nemlidir.","Kışlar serin geçer.","Doğal bitki örtüsü ormandır."]
  },
  "Yalova": {
    title:"Yalova", subtitle:"Marmara Geçiş İklimi",
    features:["Deniz etkisi kuvvetlidir.","Kışlar ılımandır.","Yazlar sıcak ve nemlidir.","Yağış dört mevsime yayılır.","Meyvecilik gelişmiştir."]
  },
  "Bursa": {
    title:"Bursa", subtitle:"Marmara Geçiş İklimi",
    features:["Kuzeyde Marmara etkisi görülür.","Uludağ iklimi etkiler.","Yağış yıl içine dağılmıştır.","Kışın kar görülebilir.","Geçiş ikliminin tipik örneğidir."]
  },
  "Tekirdağ": {
    title:"Tekirdağ", subtitle:"Marmara Geçiş İklimi",
    features:["Deniz etkisi belirgindir.","Yazlar sıcak geçer.","Kışlar ılımandır.","Bağcılık gelişmiştir.","İç kesimlerde karasallık artar."]
  },
  "Edirne": {
    title:"Edirne", subtitle:"Marmara Geçiş İklimi",
    features:["Karasal etki daha belirgindir.","Yıllık sıcaklık farkı yüksektir.","Yazlar sıcaktır.","Kışlar daha soğuktur.","Trakya'nın iç kesim özelliklerini taşır."]
  },
  "Kırklareli": {
    title:"Kırklareli", subtitle:"Marmara Geçiş İklimi",
    features:["Karadeniz ve Balkan etkileri görülür.","Yağış yıl içine yayılmıştır.","Orman alanları geniştir.","Kışlar serindir.","İğneada çevresi nemlidir."]
  },
  "Çanakkale": {
    title:"Çanakkale", subtitle:"Marmara Geçiş İklimi",
    features:["Marmara ve Akdeniz arasında geçiştir.","Rüzgar etkisi yüksektir.","Kışlar ılımandır.","Yazlar sıcak geçer.","Boğaz çevresinde deniz etkisi görülür."]
  },
  "Balıkesir": {
    title:"Balıkesir", subtitle:"Marmara Geçiş İklimi",
    features:["Kuzeyde Marmara etkisi görülür.","Güneyde Akdeniz etkisi hissedilir.","İç kesimlerde karasallık artar.","Tarıma elverişlidir.","Önemli geçiş alanlarından biridir."]
  },

  "Düzce": {
    title:"Düzce", subtitle:"Karadeniz İklimi",
    features:["Batı Karadeniz etkisi belirgindir.","Her mevsim yağış alır.","Yazlar serin ve nemli geçer.","Kışlar ılık ve yağışlıdır.","Orman bitki örtüsü yaygındır."]
  },
  "Zonguldak": {
    title:"Zonguldak", subtitle:"Karadeniz İklimi",
    features:["Karadeniz kıyı iklimi belirgindir.","Yağış yıl içine düzenli dağılır.","Nem oranı yüksektir.","Yazlar çok sıcak geçmez.","Gür orman örtüsü görülür."]
  },
  "Bartın": {
    title:"Bartın", subtitle:"Karadeniz İklimi",
    features:["Her mevsim yağışlı Karadeniz iklimi görülür.","Yazlar serin ve nemlidir.","Kışlar ılık ve yağışlıdır.","Doğal bitki örtüsü ormandır.","Akarsu ve vadi çevrelerinde nemlilik fazladır."]
  },
  "Kastamonu": {
    title:"Kastamonu", subtitle:"Karadeniz İklimi",
    features:["Kıyı kesimlerinde Karadeniz iklimi görülür.","İç kesimlerde karasal etki artar.","Kıyıda yağış yıl içine yayılır.","Dağların uzanışı kıyı ile iç kesim farkını artırır.","Orman alanları geniştir."]
  },
  "Sinop": {
    title:"Sinop", subtitle:"Karadeniz İklimi",
    features:["Karadeniz kıyı iklimi görülür.","Yıllık sıcaklık farkı düşüktür.","Yağış yıl içine dağılır.","Yazlar serin, kışlar ılımandır.","Denizellik etkisi belirgindir."]
  },
  "Samsun": {
    title:"Samsun", subtitle:"Karadeniz İklimi",
    features:["Orta Karadeniz kıyı iklimi görülür.","Yağış yıl içine yayılır.","Yazlar nemli ve ılıktır.","Kışlar kıyıda ılıman geçer.","İç kesimlere gidildikçe karasallık artar."]
  },
  "Ordu": {
    title:"Ordu", subtitle:"Karadeniz İklimi",
    features:["Nemli Karadeniz iklimi belirgindir.","Her mevsim yağış görülür.","Yaz kuraklığı belirgin değildir.","Fındık tarımı için elverişlidir.","Doğal bitki örtüsü gür ormandır."]
  },
  "Giresun": {
    title:"Giresun", subtitle:"Karadeniz İklimi",
    features:["Doğu Karadeniz'e yakın nemli iklim özellikleri taşır.","Yağış yıl boyunca fazladır.","Yazlar serin ve nemlidir.","Kışlar ılıman ve yağışlıdır.","Fındık tarımı yaygındır."]
  },
  "Trabzon": {
    title:"Trabzon", subtitle:"Doğu Karadeniz İklimi",
    features:["Doğu Karadeniz iklimi belirgindir.","Her mevsim bol yağış alır.","Yıllık sıcaklık farkı düşüktür.","Yazlar serin, kışlar ılımandır.","Çay ve fındık tarımı için elverişlidir."]
  },
  "Rize": {
    title:"Rize", subtitle:"Doğu Karadeniz İklimi",
    features:["Türkiye'nin en yağışlı iklim alanlarından biridir.","Her mevsim bol yağış görülür.","Yaz kuraklığı yoktur.","Nem oranı çok yüksektir.","Çay tarımının en belirgin görüldüğü ildir."]
  },
  "Artvin": {
    title:"Artvin", subtitle:"Karadeniz İklimi",
    features:["Kıyı kesimlerinde Karadeniz iklimi görülür.","İç ve yüksek kesimlerde karasal etki artar.","Yağış miktarı kıyıda fazladır.","Dağlık yapı iklim çeşitliliğini artırır.","Orman ve dağ çayırları yaygındır."]
  },

  "Ankara": {
    title:"Ankara", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kurak, kışlar soğuk geçer.","Yıllık sıcaklık farkı belirgindir.","Yağış en fazla ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Tahıl tarımı ve küçükbaş hayvancılık yaygındır."]
  },
  "Konya": {
    title:"Konya", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kuraktır.","Kışlar soğuk ve kar yağışlı geçebilir.","Yağış azdır ve daha çok ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Buğday, arpa ve şeker pancarı tarımı önemlidir."]
  },
  "Kayseri": {
    title:"Kayseri", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kurak geçer.","Kışlar soğuk ve kar yağışlıdır.","Yıllık sıcaklık farkı fazladır.","Doğal bitki örtüsü bozkırdır.","Tahıl tarımı ve hayvancılık yaygındır."]
  },
  "Sivas": {
    title:"Sivas", subtitle:"Karasal İklim",
    features:["Yükselti nedeniyle kışlar uzun ve serttir.","Yazlar kısa, sıcak ve kuraktır.","Yıllık sıcaklık farkı fazladır.","Bozkır bitki örtüsü yaygındır.","Büyükbaş ve küçükbaş hayvancılık önemlidir."]
  },
  "Yozgat": {
    title:"Yozgat", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kurak geçer.","Kışlar soğuk ve kar yağışlıdır.","Yağışlar çoğunlukla ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Tahıl tarımı yaygındır."]
  },
  "Kırşehir": {
    title:"Kırşehir", subtitle:"İç Anadolu Karasal İklimi",
    features:["Karasal iklim belirgindir.","Yaz kuraklığı görülür.","Kışlar soğuk geçer.","Doğal bitki örtüsü bozkırdır.","Tahıl tarımı ve küçükbaş hayvancılık yaygındır."]
  },
  "Nevşehir": {
    title:"Nevşehir", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kurak geçer.","Kışlar soğuk ve kar yağışlı olabilir.","Yağış miktarı azdır.","Doğal bitki örtüsü bozkırdır.","Bağcılık ve tahıl tarımı önemlidir."]
  },
  "Aksaray": {
    title:"Aksaray", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kuraktır.","Kışlar soğuk geçer.","Yağış az ve düzensizdir.","Bozkır bitki örtüsü yaygındır.","Tahıl tarımı öne çıkar."]
  },
  "Niğde": {
    title:"Niğde", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kurak geçer.","Kışlar soğuk ve kar yağışlıdır.","Yıllık sıcaklık farkı fazladır.","Doğal bitki örtüsü bozkırdır.","Patates ve tahıl tarımı önemlidir."]
  },
  "Karaman": {
    title:"Karaman", subtitle:"İç Anadolu Karasal İklimi",
    features:["Karasal iklim özellikleri görülür.","Yazlar sıcak ve kuraktır.","Kışlar soğuk geçer.","Doğal bitki örtüsü bozkırdır.","Tahıl ve elma üretimi önemlidir."]
  },
  "Kırıkkale": {
    title:"Kırıkkale", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kurak geçer.","Kışlar soğuktur.","Yağış en fazla ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Tahıl tarımı yaygındır."]
  },
  "Çankırı": {
    title:"Çankırı", subtitle:"Karasal İklim",
    features:["İç kesimlerde karasal iklim belirgindir.","Yazlar sıcak ve kuraktır.","Kışlar soğuk ve kar yağışlıdır.","Bozkır bitki örtüsü görülür.","Tahıl tarımı ve hayvancılık yaygındır."]
  },
  "Eskişehir": {
    title:"Eskişehir", subtitle:"İç Anadolu Karasal İklimi",
    features:["Karasal iklim özellikleri görülür.","Yazlar sıcak ve kurak, kışlar soğuktur.","Yağışlar daha çok ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Tahıl ve şeker pancarı tarımı önemlidir."]
  },
  "Afyonkarahisar": {
    title:"Afyonkarahisar", subtitle:"Karasal İklim",
    features:["İç Batı Anadolu'da karasal etki belirgindir.","Yazlar sıcak ve kurak geçer.","Kışlar soğuk ve kar yağışlıdır.","Bozkır bitki örtüsü yaygındır.","Haşhaş, patates ve tahıl tarımı önemlidir."]
  },
  "Uşak": {
    title:"Uşak", subtitle:"Karasal İklim",
    features:["İç kesimlerde karasal özellikler görülür.","Yazlar sıcak ve kuraktır.","Kışlar soğuk geçer.","Yağışlar kıyılara göre azdır.","Tahıl tarımı ve küçükbaş hayvancılık yaygındır."]
  },
  "Erzurum": {
    title:"Erzurum", subtitle:"Doğu Anadolu Sert Karasal İklimi",
    features:["Kışlar çok uzun, soğuk ve kar yağışlıdır.","Yazlar kısa ve serindir.","Yıllık sıcaklık farkı çok fazladır.","Doğal bitki örtüsü çayırdır.","Büyükbaş hayvancılık gelişmiştir."]
  },
  "Kars": {
    title:"Kars", subtitle:"Doğu Anadolu Sert Karasal İklimi",
    features:["Sert karasal iklim belirgindir.","Kışlar uzun ve çok soğuktur.","Yazlar kısa ve serin geçer.","Doğal bitki örtüsü yaz yağışlarına bağlı çayırlardır.","Büyükbaş hayvancılık yaygındır."]
  },
  "Ardahan": {
    title:"Ardahan", subtitle:"Doğu Anadolu Sert Karasal İklimi",
    features:["Türkiye'nin en soğuk iklim alanlarındandır.","Kışlar uzun ve serttir.","Yazlar kısa ve serindir.","Çayır bitki örtüsü yaygındır.","Büyükbaş hayvancılık önemlidir."]
  },
  "Ağrı": {
    title:"Ağrı", subtitle:"Doğu Anadolu Sert Karasal İklimi",
    features:["Sert karasal iklim görülür.","Kışlar çok soğuk ve kar yağışlıdır.","Yazlar kısa ve kuraktır.","Yıllık sıcaklık farkı fazladır.","Hayvancılık önemli geçim kaynağıdır."]
  },
  "Iğdır": {
    title:"Iğdır", subtitle:"Karasal İklim",
    features:["Doğu Anadolu'da mikroklima özelliği gösterir.","Çevresine göre kışlar daha ılımandır.","Yazlar sıcak ve kuraktır.","Yağış miktarı azdır.","Pamuk ve meyvecilik yapılabilmesiyle ayırt edilir."]
  },
  "Erzincan": {
    title:"Erzincan", subtitle:"Karasal İklim",
    features:["Karasal iklim özellikleri görülür.","Yazlar sıcak ve kurak geçer.","Kışlar soğuk ve kar yağışlıdır.","Yıllık sıcaklık farkı fazladır.","Tarım vadilerde yoğunlaşır."]
  },
  "Muş": {
    title:"Muş", subtitle:"Doğu Anadolu Sert Karasal İklimi",
    features:["Kışlar uzun, soğuk ve kar yağışlıdır.","Yazlar kısa ve sıcak geçer.","Yıllık sıcaklık farkı fazladır.","Çayır ve bozkır alanları görülür.","Hayvancılık yaygındır."]
  },
  "Bingöl": {
    title:"Bingöl", subtitle:"Karasal İklim",
    features:["Yükselti nedeniyle karasal iklim belirgindir.","Kışlar soğuk ve kar yağışlıdır.","Yazlar sıcak ve kuraktır.","Doğal bitki örtüsü bozkır ve çayırdır.","Hayvancılık önemlidir."]
  },
  "Tunceli": {
    title:"Tunceli", subtitle:"Karasal İklim",
    features:["Dağlık yapı iklimi sertleştirir.","Kışlar soğuk ve kar yağışlıdır.","Yazlar sıcak ve kuraktır.","Yıllık sıcaklık farkı fazladır.","Bozkır ve dağ çayırları görülür."]
  },
  "Elazığ": {
    title:"Elazığ", subtitle:"Karasal İklim",
    features:["Karasal iklim özellikleri görülür.","Yazlar sıcak ve kuraktır.","Kışlar soğuk geçer.","Yağışlar daha çok ilkbaharda görülür.","Üzüm ve kayısı gibi ürünler yetiştirilebilir."]
  },
  "Malatya": {
    title:"Malatya", subtitle:"Karasal İklim",
    features:["Karasal iklim görülür.","Yazlar sıcak ve kuraktır.","Kışlar soğuk geçer.","Yağış miktarı kıyılara göre azdır.","Kayısı üretimiyle ayırt edilir."]
  },
  "Van": {
    title:"Van", subtitle:"Doğu Anadolu Karasal İklimi",
    features:["Karasal iklim görülür.","Van Gölü çevresinde denizellik etkisi sınırlı yumuşatma yapar.","Kışlar soğuk ve kar yağışlıdır.","Yazlar kısa ve kuraktır.","Hayvancılık yaygındır."]
  },
  "Bitlis": {
    title:"Bitlis", subtitle:"Doğu Anadolu Karasal İklimi",
    features:["Yükselti nedeniyle kışlar sert geçer.","Kar yağışı fazladır.","Yazlar kısa ve serindir.","Doğal bitki örtüsü bozkır ve çayırdır.","Hayvancılık önemlidir."]
  },
  "Hakkari": {
    title:"Hakkari", subtitle:"Doğu Anadolu Karasal İklimi",
    features:["Dağlık yapı iklimi sertleştirir.","Kışlar soğuk ve kar yağışlıdır.","Yazlar kısa ve kuraktır.","Yükselti etkisi belirgindir.","Hayvancılık yaygındır."]
  },
  "Diyarbakır": {
    title:"Diyarbakır", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar çok sıcak ve kuraktır.","Kışlar İç Anadolu'ya göre daha ılıktır.","Yağışlar en fazla kış ve ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Buğday, mercimek ve pamuk tarımı önemlidir."]
  },
  "Şanlıurfa": {
    title:"Şanlıurfa", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar çok sıcak ve kuraktır.","Kışlar ılık geçer.","Yağış azdır ve daha çok kışın görülür.","Bozkır bitki örtüsü yaygındır.","Pamuk ve mercimek tarımı önemlidir."]
  },
  "Mardin": {
    title:"Mardin", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar çok sıcak ve kuraktır.","Kışlar kısa ve ılımandır.","Yağışlar daha çok kış ve ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Mercimek ve buğday tarımı yaygındır."]
  },
  "Batman": {
    title:"Batman", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar çok sıcak ve kuraktır.","Kışlar ılıman geçer.","Yağışlar kış ve ilkbaharda görülür.","Bozkır bitki örtüsü yaygındır.","Pamuk ve tahıl tarımı önemlidir."]
  },
  "Siirt": {
    title:"Siirt", subtitle:"Güneydoğu Karasal İklimi",
    features:["Güneydoğu karasal iklimi görülür.","Yazlar sıcak ve kuraktır.","Kışlar çevresine göre daha ılımandır.","Yağışlar kış ve ilkbaharda artar.","Fıstık ve tahıl üretimi görülür."]
  },
  "Şırnak": {
    title:"Şırnak", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar sıcak ve kuraktır.","Kışlar yüksek kesimlerde daha soğuk geçer.","Yağışlar daha çok kış ve ilkbaharda görülür.","Bozkır bitki örtüsü yaygındır.","Hayvancılık ve tahıl tarımı görülür."]
  },
  "Adıyaman": {
    title:"Adıyaman", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar sıcak ve kuraktır.","Kışlar ılık geçer.","Yağışlar daha çok kış ve ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Pamuk, buğday ve mercimek tarımı yapılır."]
  },
  "Gaziantep": {
    title:"Gaziantep", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar sıcak ve kuraktır.","Kışlar kısa ve serin geçer.","Yağışlar daha çok kış aylarında görülür.","Bozkır bitki örtüsü yaygındır.","Antep fıstığı, zeytin ve tahıl tarımı önemlidir."]
  },
  "Kilis": {
    title:"Kilis", subtitle:"Güneydoğu Karasal İklimi",
    features:["Yazlar sıcak ve kuraktır.","Kışlar ılıman geçer.","Yağışlar daha çok kış aylarında görülür.","Bozkır bitki örtüsü görülür.","Zeytin ve tahıl tarımı önemlidir."]
  }
,
  "Çorum": {
    title:"Çorum", subtitle:"İç Anadolu Karasal İklimi",
    features:["Yazlar sıcak ve kurak, kışlar soğuk geçer.","Yıllık sıcaklık farkı belirgindir.","Yağışlar en fazla ilkbaharda görülür.","Doğal bitki örtüsü bozkırdır.","Tahıl tarımı yaygındır."]
  },
  "Amasya": {
    title:"Amasya", subtitle:"Karasal Geçiş İklimi",
    features:["Karadeniz ile İç Anadolu arasında geçiş özelliği gösterir.","Yazlar sıcak ve kurak geçer.","Kışlar kıyı Karadeniz'e göre daha soğuktur.","Yağışlar kıyıya göre daha azdır.","Elma tarımıyla ayırt edilir."]
  },
  "Tokat": {
    title:"Tokat", subtitle:"Karasal Geçiş İklimi",
    features:["Karadeniz ve karasal iklim arasında geçiş özelliği gösterir.","Yazlar sıcak, kışlar soğuk geçer.","Yağış miktarı kıyı Karadeniz'e göre daha azdır.","Doğal bitki örtüsü yer yer bozkır ve ormandır.","Tarım ürünleri çeşitliliği fazladır."]
  },
  "Kütahya": {
    title:"Kütahya", subtitle:"İç Batı Anadolu Karasal İklimi",
    features:["İç Batı Anadolu'da karasal iklim görülür.","Yazlar sıcak ve kurak, kışlar soğuk geçer.","Yıllık sıcaklık farkı kıyılara göre fazladır.","Doğal bitki örtüsü bozkır ve orman geçişidir.","Tahıl tarımı ve hayvancılık yaygındır."]
  },
  "Bilecik": {
    title:"Bilecik", subtitle:"Karasal Geçiş İklimi",
    features:["Marmara ile İç Anadolu arasında geçiş özelliği gösterir.","İç kesimlerde karasal etki artar.","Yazlar sıcak, kışlar soğuk geçer.","Yağışlar kıyı Marmara'ya göre daha azdır.","Tarım ve ormancılık faaliyetleri görülür."]
  },
  "Bayburt": {
    title:"Bayburt", subtitle:"Doğu Anadolu Sert Karasal İklimi",
    features:["Kışlar uzun, soğuk ve kar yağışlıdır.","Yazlar kısa ve serin geçer.","Yıllık sıcaklık farkı fazladır.","Doğal bitki örtüsü çayır ve bozkırdır.","Büyükbaş hayvancılık önemlidir."]
  },
  "Gümüşhane": {
    title:"Gümüşhane", subtitle:"Karasal Geçiş İklimi",
    features:["Kıyı Karadeniz ile Doğu Anadolu arasında geçiş özelliği gösterir.","Yükselti nedeniyle karasal etki belirgindir.","Kışlar soğuk ve kar yağışlıdır.","Yazlar kısa ve serin geçer.","Hayvancılık ve sınırlı tarım faaliyetleri görülür."]
  }

,
  "İzmir": {
    title:"İzmir", subtitle:"Akdeniz İklimi",
    features:["Yazlar sıcak ve kurak geçer.","Kışlar ılık ve yağışlıdır.","Yaz kuraklığı belirgindir.","Doğal bitki örtüsü makidir.","Zeytin, üzüm, incir ve turunçgil tarımı önemlidir."]
  },
  "Aydın": {
    title:"Aydın", subtitle:"Akdeniz İklimi",
    features:["Yazlar sıcak ve kurak, kışlar ılık ve yağışlıdır.","Yaz kuraklığı belirgindir.","Doğal bitki örtüsü makidir.","İncir üretimiyle öne çıkar.","Zeytin ve pamuk tarımı da yaygındır."]
  },
  "Muğla": {
    title:"Muğla", subtitle:"Akdeniz İklimi",
    features:["Kıyı kesimlerinde Akdeniz iklimi görülür.","Yazlar sıcak ve kurak geçer.","Kışlar ılık ve yağışlıdır.","Doğal bitki örtüsü maki ve kızılçamdır.","Zeytin, turunçgil ve seracılık önemlidir."]
  },
  "Denizli": {
    title:"Denizli", subtitle:"Akdeniz-Karasal Geçiş İklimi",
    features:["Akdeniz iklimi ile karasal iklim arasında geçiş özelliği gösterir.","Yazlar sıcak ve kuraktır.","Kışlar kıyılara göre daha soğuktur.","Yağışlar çoğunlukla kış ve ilkbaharda görülür.","Üzüm ve pamuk tarımı önemlidir."]
  },
  "Manisa": {
    title:"Manisa", subtitle:"Akdeniz-Karasal Geçiş İklimi",
    features:["Ege etkisiyle Akdeniz iklimi özellikleri görülür.","Yazlar sıcak ve kuraktır.","Kışlar ılık, iç kesimlerde daha serin geçer.","Doğal bitki örtüsü maki ve bozkır geçişidir.","Üzüm, zeytin ve pamuk tarımı önemlidir."]
  },
  "Antalya": {
    title:"Antalya", subtitle:"Akdeniz İklimi",
    features:["Tipik Akdeniz iklimi görülür.","Yazlar sıcak ve kuraktır.","Kışlar ılık ve yağışlıdır.","Doğal bitki örtüsü makidir.","Turunçgil, muz ve seracılık önemlidir."]
  },
  "Burdur": {
    title:"Burdur", subtitle:"Akdeniz-Karasal Geçiş İklimi",
    features:["Akdeniz ile İç Anadolu arasında geçiş iklimi görülür.","Yazlar sıcak ve kuraktır.","Kışlar kıyı Akdeniz'e göre daha soğuktur.","Doğal bitki örtüsü bozkır ve maki geçişidir.","Tahıl tarımı ve hayvancılık görülür."]
  },
  "Isparta": {
    title:"Isparta", subtitle:"Akdeniz-Karasal Geçiş İklimi",
    features:["Göller Yöresi'nde geçiş iklimi görülür.","Yazlar sıcak ve kuraktır.","Kışlar soğuk ve yer yer kar yağışlıdır.","Doğal bitki örtüsü bozkır, maki ve orman geçişidir.","Gül üretimiyle ayırt edilir."]
  },
  "Mersin": {
    title:"Mersin", subtitle:"Akdeniz İklimi",
    features:["Kıyı kesimlerinde tipik Akdeniz iklimi görülür.","Yazlar sıcak ve kuraktır.","Kışlar ılık ve yağışlıdır.","Doğal bitki örtüsü makidir.","Turunçgil, muz ve seracılık önemlidir."]
  },
  "Adana": {
    title:"Adana", subtitle:"Akdeniz İklimi",
    features:["Akdeniz iklimi görülür.","Yazlar çok sıcak ve kuraktır.","Kışlar ılık ve yağışlıdır.","Doğal bitki örtüsü makidir.","Pamuk, turunçgil ve mısır tarımı önemlidir."]
  },
  "Osmaniye": {
    title:"Osmaniye", subtitle:"Akdeniz İklimi",
    features:["Akdeniz iklimi özellikleri görülür.","Yazlar sıcak ve kurak geçer.","Kışlar ılık ve yağışlıdır.","Doğal bitki örtüsü maki ve kızılçamdır.","Yer fıstığı ve tahıl tarımı önemlidir."]
  },
  "Hatay": {
    title:"Hatay", subtitle:"Akdeniz İklimi",
    features:["Akdeniz iklimi belirgindir.","Yazlar sıcak ve kurak geçer.","Kışlar ılık ve yağışlıdır.","Doğal bitki örtüsü makidir.","Turunçgil, zeytin ve pamuk tarımı önemlidir."]
  },
  "Kahramanmaraş": {
    title:"Kahramanmaraş", subtitle:"Akdeniz-Karasal Geçiş İklimi",
    features:["Akdeniz ile karasal iklim arasında geçiş özelliği gösterir.","Yazlar sıcak ve kuraktır.","Kışlar kıyı Akdeniz'e göre daha soğuktur.","Yağışlar kış ve ilkbaharda artar.","Tarım ve hayvancılık birlikte görülür."]
  }


};


const svg = document.getElementById("turkeySvg");
const mapGroup = document.getElementById("mapGroup");
const provinceLayer = document.getElementById("provinceLayer");
const selectedCityLayer = document.getElementById("selectedCityLayer");
const turkeyClimateClip = document.getElementById("turkeyClimateClip");
const cityInfoCard = document.getElementById("cityInfoCard");
const cityInfoTitle = document.getElementById("cityInfoTitle");
const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
const cityInfoFeatures = document.getElementById("cityInfoFeatures");

let mapState = {
  scale: 1.16,
  tx: 0,
  ty: 10
};

let selectedProvince = null;
let geoBounds = null;

let pointerState = {
  isDragging: false,
  lastX: 0,
  lastY: 0,
  touches: new Map(),
  lastTouchDistance: null,
  lastTouchCenter: null
};

let cityCardSlide = 0;
let activeCityName = "İstanbul";
let cityCardSwipe = {
  startX: 0,
  startY: 0,
  active: false
};

// 24.0: Tüm şehirler için çoklu soru motoru.
// Özel soru bankası olan şehirlerde 4 soruya kadar gösterir.
// Özel soru yoksa şehir kartındaki bilgilere göre otomatik 2 soru üretir.
const cityQuestionBank = {
  "Ankara": [
    {
      question: "Ankara çevresinde bozkır bitki örtüsünün yaygın olmasının temel nedeni aşağıdakilerden hangisidir?",
      choices: ["Yağış miktarının yetersiz olması", "Yaz yağışlarının fazla olması", "Karadeniz etkisinin güçlü olması", "Kışların ılık geçmesi", "Maki bitki örtüsünün yaygın olması"],
      answer: "Yağış miktarının yetersiz olması"
    },
    {
      question: "İç Anadolu'da nadas uygulamasının yaygın olmasının temel sebebi aşağıdakilerden hangisidir?",
      choices: ["Yağış azlığı", "Toprakların çok nemli olması", "Yazların serin geçmesi", "Ormanların geniş yer kaplaması", "Her mevsim yağış görülmesi"],
      answer: "Yağış azlığı"
    },
    {
      question: "Ankara'da yıllık sıcaklık farkının kıyılara göre fazla olmasında aşağıdakilerden hangisi etkilidir?",
      choices: ["Karasallık", "Denizellik", "Yaz yağışları", "Muson rüzgarları", "Maki bitki örtüsü"],
      answer: "Karasallık"
    },
    {
      question: "Ankara'da yağışların daha çok ilkbaharda görülmesi aşağıdaki bölgelerden hangisinin tipik özelliğidir?",
      choices: ["İç Anadolu", "Doğu Karadeniz", "Akdeniz kıyıları", "Marmara kıyıları", "Ege kıyıları"],
      answer: "İç Anadolu"
    }
  ],
  "Konya": [
    {
      question: "Konya Ovası'nda yer altı su kullanımının artmasının temel nedeni aşağıdakilerden hangisidir?",
      choices: ["Kuraklık ve yağış yetersizliği", "Yıl boyu bol yağış", "Denizellik etkisi", "Ormanların geniş olması", "Yazların serin geçmesi"],
      answer: "Kuraklık ve yağış yetersizliği"
    },
    {
      question: "Tuz Gölü çevresinde buharlaşmanın fazla olmasının temel nedeni aşağıdakilerden hangisidir?",
      choices: ["Yaz sıcaklıklarının yüksek ve yağışın az olması", "Kışların çok yağışlı olması", "Denizelliğin güçlü olması", "Nem oranının çok yüksek olması", "Yazların serin geçmesi"],
      answer: "Yaz sıcaklıklarının yüksek ve yağışın az olması"
    },
    {
      question: "Konya'da tahıl tarımının yaygın olmasının temel nedeni aşağıdakilerden hangisidir?",
      choices: ["Karasal iklime uyumlu ürünler olması", "Çay tarımına elverişli olması", "Muz üretiminin yaygın olması", "Her mevsim bol yağış alması", "Kışların ılık geçmesi"],
      answer: "Karasal iklime uyumlu ürünler olması"
    },
    {
      question: "Konya'da doğal bitki örtüsünün bozkır olması hangi iklim özelliğiyle doğrudan ilişkilidir?",
      choices: ["Yağış azlığı", "Yıl boyu nemlilik", "Yaz yağışlarının fazlalığı", "Karadeniz etkisi", "Denizellik"],
      answer: "Yağış azlığı"
    }
  ],
  "Kayseri": [
    {
      question: "Kayseri'de yıllık sıcaklık farkının fazla olmasının temel nedeni aşağıdakilerden hangisidir?",
      choices: ["Karasallık", "Denizellik", "Yaz yağışları", "Maki örtüsü", "Kıyıda yer alması"],
      answer: "Karasallık"
    },
    {
      question: "Erciyes Dağı'nın çevrede sıcaklık ve yağış koşullarını etkilemesi hangi faktörle açıklanır?",
      choices: ["Yükselti", "Denizellik", "Enlem", "Bakı", "Akarsu rejimi"],
      answer: "Yükselti"
    },
    {
      question: "Kayseri'de yağışların daha çok ilkbaharda görülmesi hangi iklim tipinin özelliğidir?",
      choices: ["İç Anadolu karasal iklimi", "Akdeniz iklimi", "Doğu Karadeniz iklimi", "Marmara geçiş iklimi", "Muson iklimi"],
      answer: "İç Anadolu karasal iklimi"
    },
    {
      question: "Kayseri'de tahıl tarımı ve hayvancılığın yaygın olması aşağıdaki koşullardan hangisiyle daha çok ilişkilidir?",
      choices: ["Bozkır ve karasal iklim koşulları", "Yıl boyu bol yağış", "Muz yetiştirme koşulları", "Çay tarımı", "Tropikal iklim"],
      answer: "Bozkır ve karasal iklim koşulları"
    }
  ]
};

function buildGenericQuestions(cityName, info) {
  const subtitle = info.subtitle || "İklim";
  const features = Array.isArray(info.features) ? info.features : [];
  const allText = `${subtitle} ${features.join(" ")}`.toLowerCase();

  const questions = [{
    question: `${cityName} ilinde görülen iklim tipi aşağıdakilerden hangisidir?`,
    choices: [subtitle, "Karadeniz İklimi", "Akdeniz İklimi", "İç Anadolu Karasal İklimi", "Güneydoğu Karasal İklimi"]
      .filter((item, index, arr) => item && arr.indexOf(item) === index)
      .slice(0, 5),
    answer: subtitle
  }];

  if (allText.includes("bozkır")) {
    questions.push({
      question: `${cityName} çevresinde bozkır bitki örtüsünün görülmesi en çok hangi koşulla ilgilidir?`,
      choices: ["Yağış azlığı", "Yıl boyu bol yağış", "Denizellik", "Yaz yağışlarının fazlalığı", "Maki örtüsü"],
      answer: "Yağış azlığı"
    });
  } else if (allText.includes("maki")) {
    questions.push({
      question: `${cityName} çevresinde maki bitki örtüsünün görülmesi hangi iklimle ilişkilidir?`,
      choices: ["Akdeniz iklimi", "Sert karasal iklim", "Doğu Karadeniz iklimi", "Tundra iklimi", "Step iklimi"],
      answer: "Akdeniz iklimi"
    });
  } else if (allText.includes("orman")) {
    questions.push({
      question: `${cityName} çevresinde ormanların görülmesinde en etkili faktör aşağıdakilerden hangisidir?`,
      choices: ["Yağış ve nemin fazla olması", "Yağışın çok az olması", "Yaz kuraklığının çok şiddetli olması", "Sıcaklık farkının çok yüksek olması", "Çölleşme"],
      answer: "Yağış ve nemin fazla olması"
    });
  } else if (allText.includes("çayır")) {
    questions.push({
      question: `${cityName} çevresinde çayırların görülmesi daha çok hangi koşulla ilgilidir?`,
      choices: ["Yaz yağışları ve yükselti", "Yaz kuraklığı", "Denizellik", "Maki örtüsü", "Kıyı iklimi"],
      answer: "Yaz yağışları ve yükselti"
    });
  }

  if (allText.includes("ilkbahar")) {
    questions.push({
      question: `${cityName} için yağışların daha çok ilkbaharda görülmesi hangi iklim alanına işaret eder?`,
      choices: ["İç kesim karasal iklim alanı", "Doğu Karadeniz kıyısı", "Akdeniz kıyısı", "Muson iklimi", "Tropikal iklim"],
      answer: "İç kesim karasal iklim alanı"
    });
  } else if (allText.includes("her mevsim") || allText.includes("yıl boyunca")) {
    questions.push({
      question: `${cityName} için yağışın yıl içine yayılması aşağıdaki iklimlerden hangisine daha yakındır?`,
      choices: ["Karadeniz ya da geçiş iklimi", "Çöl iklimi", "Sert karasal iklim", "Muson iklimi", "Kutup iklimi"],
      answer: "Karadeniz ya da geçiş iklimi"
    });
  } else if (allText.includes("kış") && allText.includes("yağış")) {
    questions.push({
      question: `${cityName} çevresinde yağışların kış aylarında artması hangi iklim etkisini gösterir?`,
      choices: ["Akdeniz etkisi", "Doğu Karadeniz etkisi", "Sert karasal etki", "Tundra etkisi", "Çöl etkisi"],
      answer: "Akdeniz etkisi"
    });
  }

  return questions.slice(0, 4);
}

function generateClimateQuestions(cityName, info) {
  if (cityQuestionBank[cityName]) return cityQuestionBank[cityName];

  if (typeof marmaraClimateQuestions !== "undefined" && marmaraClimateQuestions[cityName]) {
    return marmaraClimateQuestions[cityName];
  }

  if (typeof karasalAQuestions !== "undefined" && karasalAQuestions[cityName]) {
    const baseQuestion = buildGenericQuestions(cityName, info)[0];
    const detailed = karasalAQuestions[cityName].map(q => ({
      question: q.question,
      choices: [
        q.answer,
        "Her mevsim bol yağış",
        "Denizellik etkisi",
        "Yaz yağışlarının fazlalığı",
        "Maki bitki örtüsü"
      ].filter((item, index, arr) => item && arr.indexOf(item) === index).slice(0, 5),
      answer: q.answer
    }));
    return [baseQuestion, ...detailed].slice(0, 4);
  }

  return buildGenericQuestions(cityName, info);
}


function generateClimateQuestionLegacy(cityName, info) {
  const subtitle = info.subtitle || "İklim";
  const correct = subtitle;
  const choices = [
    correct,
    "Karadeniz İklimi",
    "Akdeniz İklimi",
    "İç Anadolu Karasal İklimi",
    "Güneydoğu Karasal İklimi"
  ].filter((item, index, arr) => item && arr.indexOf(item) === index).slice(0, 5);

  return {
    question: `${cityName} ilinde görülen iklim tipi aşağıdakilerden hangisidir?`,
    choices,
    answer: correct,
    note: "Bu soru şehir kartındaki iklim bilgisini KPSS tarzında tekrar ettirmek için hazırlanmıştır."
  };
}

function renderCityInfoSlide(info) {
  cityInfoTitle.textContent = info.title;
  cityInfoSubtitle.textContent = info.subtitle;
  cityInfoFeatures.innerHTML = "";

  const swipeHint = document.createElement("div");
  swipeHint.className = "citySwipeHint";
  swipeHint.textContent = `${info.title} iklim soruları için kaydır 👉`;
  cityInfoFeatures.appendChild(swipeHint);

  info.features.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    cityInfoFeatures.appendChild(li);
  });
}

function renderCityQuestionSlide(info) {
  const questions = generateClimateQuestions(info.title, info);
  const questionIndex = Math.max(0, Math.min(cityCardSlide - 1, questions.length - 1));
  const q = questions[questionIndex];

  cityInfoTitle.textContent = `${info.title} İklim Sorusu`;
  cityInfoSubtitle.textContent = `${questionIndex + 1}. Soru`;

  cityInfoFeatures.innerHTML = "";

  const box = document.createElement("div");
  box.className = "questionSlide";

  const progress = document.createElement("div");
  progress.className = "questionProgress";
  progress.textContent = `${questionIndex + 1} / ${questions.length}`;
  box.appendChild(progress);

  const question = document.createElement("p");
  question.className = "questionText";
  question.textContent = q.question;
  box.appendChild(question);

  q.choices.forEach((choice, index) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "questionChoice";
    row.textContent = `${String.fromCharCode(65 + index)}) ${choice}`;
    row.dataset.correct = choice === q.answer ? "true" : "false";

    row.addEventListener("click", () => {
      if (box.dataset.answered === "true") return;
      box.dataset.answered = "true";

      box.querySelectorAll(".questionChoice").forEach(option => {
        option.disabled = true;
        if (option.dataset.correct === "true") option.classList.add("correct");
      });

      if (row.dataset.correct === "true") {
        row.classList.add("selectedCorrect");
        answer.textContent = "Doğru!";
      } else {
        row.classList.add("wrong");
        answer.textContent = `Yanlış. Doğru cevap: ${q.answer}`;
      }

      answer.classList.add("visible");
    });

    box.appendChild(row);
  });

  const answer = document.createElement("p");
  answer.className = "questionAnswer";
  answer.textContent = "";
  box.appendChild(answer);

  const note = document.createElement("p");
  note.className = "questionNote";
  note.textContent = questionIndex + 1 < questions.length
    ? "Sonraki soru için sola, bilgi kartına dönmek için sağa kaydır."
    : "Bilgi kartına dönmek için sağa kaydır.";
  box.appendChild(note);

  cityInfoFeatures.appendChild(box);
}

function renderCityCardSlide(info) {
  if (cityCardSlide === 0) {
    renderCityInfoSlide(info);
  } else {
    renderCityQuestionSlide(info);
  }
}

function setupCityCardSwipe() {
  if (!cityInfoCard || cityInfoCard.dataset.swipeReady === "true") return;
  cityInfoCard.dataset.swipeReady = "true";

  cityInfoCard.addEventListener("pointerdown", (event) => {
    cityCardSwipe.active = true;
    cityCardSwipe.startX = event.clientX;
    cityCardSwipe.startY = event.clientY;
  });

  cityInfoCard.addEventListener("pointerup", (event) => {
    if (!cityCardSwipe.active) return;
    const dx = event.clientX - cityCardSwipe.startX;
    const dy = event.clientY - cityCardSwipe.startY;
    cityCardSwipe.active = false;

    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;

    const info = cityInfoCards[activeCityName];
    if (!info) return;

    const questions = generateClimateQuestions(activeCityName, info);
    const maxSlide = questions.length;

    if (dx < 0) {
      cityCardSlide = Math.min(maxSlide, cityCardSlide + 1);
    } else {
      cityCardSlide = Math.max(0, cityCardSlide - 1);
    }

    renderCityCardSlide(info);
  });
}


function showCityInfoCard(cityName) {
  const info = cityInfoCards[cityName] || {
    title: cityName,
    subtitle: "İklim bilgisi eklenecek",
    region: `${cityName} için bölge ve konum bilgisi sonraki veri girişinde doldurulacak.`,
    features: [
      "Bu il için iklim özellikleri veri tabanına eklendikçe burada görünecek.",
      "Harita tıklaması ve şehir seçimi aktif çalışıyor.",
      "Şehir bilgi kartı sabit kalır; boş alana tıklayınca kapanmaz."
    ]
  };
  if (!cityInfoCard) return;

  activeCityName = cityName;
  cityCardSlide = 0;
  renderCityCardSlide(info);
  setupCityCardSwipe();

  cityInfoCard.classList.add("active");
}


function provinceName(feature) {
  const p = feature.properties || {};
  return p.name || p.NAME_1 || p.Name || p.il_adi || p.province || p.city || "İl";
}

function flattenCoordinates(geometry) {
  const coords = [];
  const walk = (arr) => {
    if (!Array.isArray(arr)) return;
    if (typeof arr[0] === "number" && typeof arr[1] === "number") {
      coords.push(arr);
    } else {
      arr.forEach(walk);
    }
  };
  walk(geometry.coordinates);
  return coords;
}

function calculateBounds(features) {
  let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;

  features.forEach(feature => {
    flattenCoordinates(feature.geometry).forEach(([lon, lat]) => {
      minLon = Math.min(minLon, lon);
      maxLon = Math.max(maxLon, lon);
      minLat = Math.min(minLat, lat);
      maxLat = Math.max(maxLat, lat);
    });
  });

  return { minLon, maxLon, minLat, maxLat };
}

function project(lon, lat) {
  const w = 1000;
  const h = 560;
  const padX = 78;
  const padY = 84;
  const usableW = w - padX * 2;
  const usableH = h - padY * 2;

  const x = padX + ((lon - geoBounds.minLon) / (geoBounds.maxLon - geoBounds.minLon)) * usableW;
  const y = padY + ((geoBounds.maxLat - lat) / (geoBounds.maxLat - geoBounds.minLat)) * usableH;
  return [x, y];
}

function ringPath(ring) {
  return ring.map(([lon, lat], index) => {
    const [x, y] = project(lon, lat);
    return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ") + " Z";
}

function geometryPath(geometry) {
  if (geometry.type === "Polygon") {
    return geometry.coordinates.map(ringPath).join(" ");
  }

  if (geometry.type === "MultiPolygon") {
    return geometry.coordinates.flatMap(poly => poly.map(ringPath)).join(" ");
  }

  return "";
}

function centroidOfFeature(feature) {
  const coords = flattenCoordinates(feature.geometry);
  let sx = 0, sy = 0;

  coords.forEach(([lon, lat]) => {
    const [x, y] = project(lon, lat);
    sx += x;
    sy += y;
  });

  return [sx / coords.length, sy / coords.length];
}

function applyTransform() {
  clampMapState();
  mapGroup.setAttribute(
    "transform",
    `translate(${mapState.tx.toFixed(2)} ${mapState.ty.toFixed(2)}) scale(${mapState.scale.toFixed(3)})`
  );
}

function clampScale(value) {
  return Math.min(3.15, Math.max(0.78, value));
}

function clampMapState() {
  // 11.8: Harita merkez ayarı korunur; doğuya yaklaşmak için sola kaydırma payı artırıldı.
  const maxRight = 85;
  const maxLeft = 175;
  const maxY = 55;
  mapState.tx = Math.min(maxRight, Math.max(-maxLeft, mapState.tx));
  mapState.ty = Math.min(10 + maxY, Math.max(10 - maxY, mapState.ty));
}

function clearSelectedCityLabel() {
  selectedCityLayer.innerHTML = "";
}

function showClickedCityName(cityName, x, y) {
  clearSelectedCityLabel();

  const width = Math.max(82, cityName.length * 12 + 24);
  const height = 30;

  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("transform", `translate(${x} ${y - 22})`);

  const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  rect.setAttribute("x", -width / 2);
  rect.setAttribute("y", -height / 2);
  rect.setAttribute("rx", 15);
  rect.setAttribute("ry", 15);
  rect.setAttribute("width", width);
  rect.setAttribute("height", height);
  rect.setAttribute("class", "clicked-city-label-bg");

  const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
  text.setAttribute("x", 0);
  text.setAttribute("y", 1);
  text.setAttribute("class", "clicked-city-label-text");
  text.textContent = cityName;

  g.appendChild(rect);
  g.appendChild(text);
  selectedCityLayer.appendChild(g);
}

function selectProvince(path, feature) {
  if (selectedProvince) {
    selectedProvince.classList.remove("selected");
  }

  selectedProvince = path;
  selectedProvince.classList.add("selected");

  const name = provinceName(feature);
  const [x, y] = centroidOfFeature(feature);
  showClickedCityName(name, x, y);
  showCityInfoCard(name);
}

function renderTurkey(features) {
  provinceLayer.innerHTML = "";
  if (turkeyClimateClip) turkeyClimateClip.innerHTML = "";
  geoBounds = calculateBounds(features);

  features.forEach(feature => {
    const d = geometryPath(feature.geometry);

    if (turkeyClimateClip) {
      const clipPart = document.createElementNS("http://www.w3.org/2000/svg", "path");
      clipPart.setAttribute("d", d);
      turkeyClimateClip.appendChild(clipPart);
    }

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);

    const name = provinceName(feature);
    path.setAttribute("class", "province");
    path.dataset.name = name;

    path.addEventListener("click", (event) => {
      event.stopPropagation();
      selectProvince(path, feature);
    });

    const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
    title.textContent = name;
    path.appendChild(title);

    provinceLayer.appendChild(path);
  });

  applyTransform();

  const istanbulPath = [...provinceLayer.querySelectorAll(".province")].find(path => path.dataset.name === "İstanbul");
  const istanbulFeature = features.find(feature => provinceName(feature) === "İstanbul");
  if (istanbulPath && istanbulFeature && !selectedProvince) {
    selectProvince(istanbulPath, istanbulFeature);
  } else {
    showCityInfoCard("İstanbul");
  }
}

svg.addEventListener("click", (event) => {
  // 11.8: Boş harita alanına tıklayınca şehir kartı ve seçili il kapanmaz.
  if (event.target.classList && event.target.classList.contains("province")) return;
});


document.addEventListener("click", (event) => {
  // 11.8: Kart sabit olduğu için genel sayfa tıklamaları kartı kapatmaz.
});

function initTurkeyMap() {
  fetch("https://cdn.jsdelivr.net/gh/alpers/Turkey-Maps-GeoJSON@master/tr-cities.json")
    .then(response => {
      if (!response.ok) throw new Error("Harita verisi alınamadı.");
      return response.json();
    })
    .then(data => renderTurkey(data.features))
    .catch(() => {
      const hint = document.querySelector(".hint");
      if (hint) hint.textContent = "Türkiye il haritası yüklenemedi. İnternet bağlantısı veya GeoJSON kaynağı engellenmiş olabilir.";
    });
}

function getSvgPoint(clientX, clientY) {
  const rect = svg.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * 1000,
    y: ((clientY - rect.top) / rect.height) * 560
  };
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function center(a, b) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

svg.addEventListener("pointerdown", (event) => {
  svg.setPointerCapture(event.pointerId);
  const p = getSvgPoint(event.clientX, event.clientY);
  pointerState.touches.set(event.pointerId, p);

  if (pointerState.touches.size === 1) {
    pointerState.isDragging = true;
    pointerState.lastX = p.x;
    pointerState.lastY = p.y;
  }

  if (pointerState.touches.size === 2) {
    const pts = [...pointerState.touches.values()];
    pointerState.lastTouchDistance = distance(pts[0], pts[1]);
    pointerState.lastTouchCenter = center(pts[0], pts[1]);
  }
});

svg.addEventListener("pointermove", (event) => {
  if (!pointerState.touches.has(event.pointerId)) return;

  const p = getSvgPoint(event.clientX, event.clientY);
  pointerState.touches.set(event.pointerId, p);

  if (pointerState.touches.size === 1 && pointerState.isDragging) {
    mapState.tx += p.x - pointerState.lastX;
    mapState.ty += p.y - pointerState.lastY;
    pointerState.lastX = p.x;
    pointerState.lastY = p.y;
    applyTransform();
  }

  if (pointerState.touches.size === 2) {
    const pts = [...pointerState.touches.values()];
    const newDistance = distance(pts[0], pts[1]);
    const newCenter = center(pts[0], pts[1]);

    if (pointerState.lastTouchDistance) {
      const scaleRatio = newDistance / pointerState.lastTouchDistance;
      mapState.scale = clampScale(mapState.scale * scaleRatio);

      if (pointerState.lastTouchCenter) {
        mapState.tx += newCenter.x - pointerState.lastTouchCenter.x;
        mapState.ty += newCenter.y - pointerState.lastTouchCenter.y;
      }

      applyTransform();
    }

    pointerState.lastTouchDistance = newDistance;
    pointerState.lastTouchCenter = newCenter;
  }
});

function pointerEnd(event) {
  pointerState.touches.delete(event.pointerId);
  pointerState.isDragging = false;

  if (pointerState.touches.size === 1) {
    const p = [...pointerState.touches.values()][0];
    pointerState.isDragging = true;
    pointerState.lastX = p.x;
    pointerState.lastY = p.y;
  }

  if (pointerState.touches.size < 2) {
    pointerState.lastTouchDistance = null;
    pointerState.lastTouchCenter = null;
  }
}

svg.addEventListener("pointerup", pointerEnd);
svg.addEventListener("pointercancel", pointerEnd);

svg.addEventListener("wheel", (event) => {
  event.preventDefault();
  const delta = event.deltaY > 0 ? -0.08 : 0.08;
  mapState.scale = clampScale(mapState.scale + delta);
  applyTransform();
}, { passive: false });

document.getElementById("zoomInBtn").addEventListener("click", () => {
  mapState.scale = clampScale(mapState.scale + 0.14);
  applyTransform();
});

document.getElementById("zoomOutBtn").addEventListener("click", () => {
  mapState.scale = clampScale(mapState.scale - 0.14);
  applyTransform();
});

document.getElementById("resetMapBtn").addEventListener("click", () => {
  mapState = {
    scale: 1.16,
    tx: 0,
    ty: 10
  };
  applyTransform();
});

document.querySelectorAll(".nav[data-topic]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    document.getElementById("topicSelect").value = button.dataset.topic;
  });
});

document.getElementById("topicSelect").addEventListener("change", (event) => {
  const topic = event.target.value;
  document.querySelectorAll(".nav").forEach(b => {
    b.classList.toggle("active", b.dataset.topic === topic);
  });
});

document.getElementById("quizBtn").addEventListener("click", () => {
  alert("Soru aklımızda duruyor ortak. Bunu sonra ekleyeceğiz.");
});

document.querySelectorAll(".bottomCards button").forEach(button => {
  button.addEventListener("click", () => {
    alert("Bu alt başlığı sonraki adımda temiz harita üzerinde konu katmanı olarak açacağız.");
  });
});

initTurkeyMap();


document.body.classList.add("topic-iklim");


// 23.0 İç Anadolu Karasal İklimi şehirleri için 2-3-4. sorular
const karasalAQuestions = {
"Ankara":[
{question:"Türkiye'de bozkır bitki örtüsünün yaygın olmasının temel nedeni nedir?",answer:"Yağış miktarının yetersiz olması"},
{question:"İç Anadolu'da nadas uygulamasının yaygın olmasının temel sebebi nedir?",answer:"Yağış azlığı"},
{question:"Ankara çevresinde doğal bitki örtüsünün bozkır olması hangi iklim özelliğiyle ilişkilidir?",answer:"Yaz kuraklığı ve az yağış"}
],
"Konya":[
{question:"Konya Ovası'nda yer altı su kullanımının artmasının temel nedeni nedir?",answer:"Kuraklık ve yağış yetersizliği"},
{question:"Tuz Gölü çevresinde buharlaşmanın fazla olmasının temel nedeni nedir?",answer:"Yaz sıcaklıklarının yüksek olması"},
{question:"Konya'da tahıl tarımının yaygın olmasının temel nedeni nedir?",answer:"Karasal iklime uyumlu ürünler olması"}
],
"Kayseri":[
{question:"Erciyes Dağı'nın çevre iklime etkisi hangi kavramla açıklanır?",answer:"Yükselti"},
{question:"Kayseri'de yıllık sıcaklık farkının fazla olmasının temel nedeni nedir?",answer:"Karasallık"},
{question:"Kayseri'de yağışların en fazla görüldüğü mevsim hangisidir?",answer:"İlkbahar"}
]
};
