
const egzersizler = [
    
    {
        ad: "Klasik Şınav (Push-Up)",
        bolge: "kol",
        bolgeAdi: "Kol & Göğüs",
        aciklama: "Eller omuz genişliğinden biraz açık, vücut düz bir çizgi halindeyken göğsü yere yaklaştırıp güçlüce yukarı itin.",
        set: "4 Set x 12-15 Tekrar | Dinlenme: 45 sn"
    },
    {
        ad: "Sandalye Dips (Triceps Dips)",
        bolge: "kol",
        bolgeAdi: "Kol & Göğüs",
        aciklama: "Sağlam bir sandalyeye arkanızı dönüp ellerinizi kenara sabitleyin. Kalçanızı aşağı indirip arka kollarınızla yukarı itin.",
        set: "3 Set x 12-15 Tekrar | Dinlenme: 45 sn"
    },
    {
        ad: "Elmas Şınav (Diamond Push-Up)",
        bolge: "kol",
        bolgeAdi: "Kol & Göğüs",
        aciklama: "Ellerinizi göğsünüzün altında başparmak ve işaret parmaklarınız birbirine değecek şekilde birleştirip şınav çekin.",
        set: "3 Set x 8-12 Tekrar | Dinlenme: 60 sn"
    },
    {
        ad: "Pike Push-Up (Omuz Şınavı)",
        bolge: "kol",
        bolgeAdi: "Kol & Göğüs",
        aciklama: "Kalçanızı yukarı kaldırarak vücudunuza ters V şekli verin. Başınızı ellerinizin arasına yaklaştırıp omuz gücünüzle yukarı itin.",
        set: "3 Set x 10 Tekrar | Dinlenme: 60 sn"
    },
    {
        ad: "Geniş Tutuş Şınav (Wide Push-Up)",
        bolge: "kol",
        bolgeAdi: "Kol & Göğüs",
        aciklama: "Ellerinizi omuz genişliğinden daha açık konumlandırın; dış göğüs kaslarını maksimum seviyede hedefleyerek inip kalkın.",
        set: "3 Set x 12-15 Tekrar | Dinlenme: 45 sn"
    },
    {
        ad: "Plank Up-Down (Komando Plank)",
        bolge: "kol",
        bolgeAdi: "Kol & Göğüs",
        aciklama: "Dirsek plank pozisyonundan sırayla sağ ve sol elinizin üzerine kalkıp şınav pozisyonuna geçin, ardından tekrar dirseklere inin.",
        set: "3 Set x 10 Tekrar | Dinlenme: 50 sn"
    },

    
    {
        ad: "Klasik Plank",
        bolge: "karin",
        bolgeAdi: "Karın (Core)",
        aciklama: "Dirsekler omuzların tam altında, vücut yere paralel sabit durun. Belinizi düşürmeden karnınızı sıkın.",
        set: "4 Set x 45-60 Saniye | Dinlenme: 40 sn"
    },
    {
        ad: "Bisiklet Mekik (Bicycle Crunch)",
        bolge: "karin",
        bolgeAdi: "Karın (Core)",
        aciklama: "Sırt üstü yatın, sağ dirseği sol dize yaklaştırırken sağ bacağı düz uzatın; pedal çevirir gibi ritmik yön değiştirin.",
        set: "3 Set x 20 Tekrar | Dinlenme: 45 sn"
    },
    {
        ad: "Bacak Kaldırma (Leg Raises)",
        bolge: "karin",
        bolgeAdi: "Karın (Core)",
        aciklama: "Sırt üstü yatın, elleri kalça altına koyun. Bacakları bükmeden 90 derece kaldırıp yere değdirmeden yavaşça indirin.",
        set: "3 Set x 15 Tekrar | Dinlenme: 45 sn"
    },
    {
        ad: "Rus Dönüşü (Russian Twist)",
        bolge: "karin",
        bolgeAdi: "Karın (Core)",
        aciklama: "Yere oturun, dizleri hafif büküp gövdeyi 45 derece geriye yaslayın. Elleri önde birleştirip gövdeyi sağa ve sola çevirin.",
        set: "3 Set x 24 Tekrar | Dinlenme: 40 sn"
    },
    {
        ad: "Mountain Climber (Dağ Tırmanışı)",
        bolge: "karin",
        bolgeAdi: "Karın (Core)",
        aciklama: "Şınav pozisyonunda kalçayı sabit tutarak dizlerinizi sırayla göğsünüze doğru hızlı ve tempolu şekilde çekin.",
        set: "4 Set x 30 Saniye | Dinlenme: 40 sn"
    },
    {
        ad: "Dead Bug (Ters Kol Ters Bacak)",
        bolge: "karin",
        bolgeAdi: "Karın (Core)",
        aciklama: "Sırt üstü yatıp kolları tavana, dizleri 90 derece yukarı kaldırın. Beli yerden ayırmadan sağ kol ve sol bacağı yere yaklaştırın.",
        set: "3 Set x 16 Tekrar | Dinlenme: 40 sn"
    },

    // ================= BACAK & KALÇA HAREKETLERİ (6 Hareket) =================
    {
        ad: "Klasik Squat (Çömelme)",
        bolge: "bacak",
        bolgeAdi: "Bacak & Kalça",
        aciklama: "Ayaklar omuz genişliğinde açık, sırt dik şekilde arkadaki bir sandalyeye oturuyormuş gibi kalçayı geriye vererek çömelin.",
        set: "4 Set x 15-20 Tekrar | Dinlenme: 50 sn"
    },
    {
        ad: "İleri Adım (Forward Lunge)",
        bolge: "bacak",
        bolgeAdi: "Bacak & Kalça",
        aciklama: "Dik duruşu bozmadan öne büyük bir adım atın, arka diz yere yaklaşana dek alçalın ve ön topuktan güç alarak kalkın.",
        set: "3 Set x 12 Tekrar (Her Bacak) | Dinlenme: 50 sn"
    },
    {
        ad: "Glute Bridge (Kalça Köprüsü)",
        bolge: "bacak",
        bolgeAdi: "Bacak & Kalça",
        aciklama: "Sırt üstü yatın, dizleri bükün ve ayak tabanlarını yere basın. Kalçayı yukarı kaldırıp en üstte 2 saniye sıkın.",
        set: "4 Set x 15 Tekrar | Dinlenme: 40 sn"
    },
    {
        ad: "Wall Sit (Duvar Oturuşu)",
        bolge: "bacak",
        bolgeAdi: "Bacak & Kalça",
        aciklama: "Sırtınızı düz duvara yaslayın ve dizleriniz tam 90 derece bükülü kalacak şekilde görünmez bir sandalyede oturur gibi bekleyin.",
        set: "3 Set x 45-60 Saniye | Dinlenme: 45 sn"
    },
    {
        ad: "Jump Squat (Sıçramalı Squat)",
        bolge: "bacak",
        bolgeAdi: "Bacak & Kalça",
        aciklama: "Klasik squat pozisyonuna çömelin, ardından tüm bacak gücünüzle yukarı sıçrayın ve dizleri yumuşak kırarak yere inin.",
        set: "3 Set x 12 Tekrar | Dinlenme: 60 sn"
    },
    {
        ad: "Standing Calf Raise (Baldır Yükselme)",
        bolge: "bacak",
        bolgeAdi: "Bacak & Kalça",
        aciklama: "Ayaklar kalça genişliğinde açıkken parmak uçlarınıza yükselin, en üst noktada baldır kaslarını 1 saniye sıkıp topukları indirin.",
        set: "4 Set x 20 Tekrar | Dinlenme: 35 sn"
    }
];


document.addEventListener("DOMContentLoaded", function () {
    const listeAlani = document.getElementById("hareket-listesi");
    if (listeAlani) {
        hareketleriGoster(egzersizler);
    }

    const programFormu = document.getElementById("program-formu");
    if (programFormu) {
        programFormu.addEventListener("submit", kisiselProgramOlustur);
    }

    const beslenmeFormu = document.getElementById("beslenme-formu");
    if (beslenmeFormu) {
        beslenmeFormu.addEventListener("submit", diyetProgramiOlustur);
    }

    const talepFormu = document.getElementById("talep-formu");
    if (talepFormu) {
        talepFormu.addEventListener("submit", formDogrula);
    }
});


function hareketleriGoster(liste) {
    const kapsayici = document.getElementById("hareket-listesi");
    if (!kapsayici) return;
    kapsayici.innerHTML = "";

    liste.forEach(function (hareket) {
        const kartHTML = `
            <article class="kart">
                <div>
                    <span class="etiket">${hareket.bolgeAdi}</span>
                    <h3>${hareket.ad}</h3>
                    <p>${hareket.aciklama}</p>
                </div>
                <div class="set-bilgisi">${hareket.set}</div>
            </article>
        `;
        kapsayici.innerHTML += kartHTML;
    });
}

function hareketleriFiltrele(secilenBolge, tiklananButon) {
    const butonlar = document.querySelectorAll(".filtre-btn");
    butonlar.forEach(btn => btn.classList.remove("secili"));
    if (tiklananButon) {
        tiklananButon.classList.add("secili");
    }

    if (secilenBolge === "tumu") {
        hareketleriGoster(egzersizler);
    } else {
        const filtrelenen = egzersizler.filter(h => h.bolge === secilenBolge);
        hareketleriGoster(filtrelenen);
    }
}


let aktifKullaniciVerisi = null;

const bolgeselHaftalikPlanlar = {
    tumu: {
        kolay: [
            { gun: "Pazartesi", bolge: "Kol & Göğüs", detay: "3x8 Diz Üstü Şınav • 3x10 Sandalye Dips • 3x20 sn Kol Daireleri" },
            { gun: "Salı", bolge: "Bacak & Kalça", detay: "3x12 Klasik Squat • 3x8 İleri Adım (Lunge) • 3x12 Glute Bridge" },
            { gun: "Çarşamba", bolge: "Karın (Core)", detay: "3x25 sn Klasik Plank • 3x12 Yarım Mekik • 3x10 Dead Bug" },
            { gun: "Perşembe", bolge: "Aktif Dinlenme", detay: "20 Dakika Hafif Tempolu Yürüyüş ve Tüm Vücut Esneme" },
            { gun: "Cuma", bolge: "Kol & Karın", detay: "3x8 Duvar Şınavı • 3x10 Sandalye Dips • 3x12 Bisiklet Mekik • 2x30 sn Plank" },
            { gun: "Cumartesi", bolge: "Bacak & Kardiyo", detay: "3x12 Squat • 3x25 sn Wall Sit • 3x20 sn Düşük Tempo Jumping Jack" },
            { gun: "Pazar", bolge: "Tam Dinlenme", detay: "Kasların yenilenmesi ve toparlanması için tam dinlenme günü" }
        ],
        orta: [
            { gun: "Pazartesi", bolge: "Kol & Göğüs", detay: "4x12 Klasik Şınav • 4x12 Sandalye Dips • 3x8 Elmas Şınav • 3x10 Pike Push-Up" },
            { gun: "Salı", bolge: "Bacak & Kalça", detay: "4x15 Squat • 3x12 İleri Adım (Lunge) • 4x15 Glute Bridge • 3x45 sn Wall Sit" },
            { gun: "Çarşamba", bolge: "Karın & Core", detay: "4x45 sn Plank • 3x20 Bisiklet Mekik • 3x15 Bacak Kaldırma • 3x24 Rus Dönüşü" },
            { gun: "Perşembe", bolge: "Aktif Dinlenme", detay: "30 Dakika Tempolu Yürüyüş ve Mobilite Egzersizleri" },
            { gun: "Cuma", bolge: "Üst Vücut & Karın", detay: "4x12 Şınav • 3x10 Plank Up-Down • 3x30 sn Mountain Climber • 3x15 Bacak Kaldırma" },
            { gun: "Cumartesi", bolge: "Bacak & Tüm Vücut", detay: "4 Tur Süperset: 15 Squat + 10 Jump Squat + 12 Şınav + 40 sn Plank" },
            { gun: "Pazar", bolge: "Tam Dinlenme", detay: "Haftalık toparlanma ve esneme günü" }
        ],
        zor: [
            { gun: "Pazartesi", bolge: "Kol, Göğüs & Omuz", detay: "5x15 Şınav • 4x15 Sandalye Dips • 4x12 Elmas Şınav • 4x12 Pike Push-Up" },
            { gun: "Salı", bolge: "Yüksek Hacimli Bacak", detay: "5x20 Squat • 4x15 Jump Squat • 4x14 Lunge • 4x60 sn Wall Sit • 4x20 Calf Raise" },
            { gun: "Çarşamba", bolge: "İleri Seviye Karın & HIIT", detay: "4x60 sn Plank • 4x25 Bisiklet Mekik • 4x18 Bacak Kaldırma • 4x45 sn Mountain Climber" },
            { gun: "Perşembe", bolge: "Aktif Toparlanma", detay: "25 Dakika Core Aktivasyonu ve Derin Kas Esnetme" },
            { gun: "Cuma", bolge: "Üst Vücut & Core Süperset", detay: "4 Tur: 15 Elmas Şınav + 15 Dips + 12 Plank Up-Down + 30 Rus Dönüşü" },
            { gun: "Cumartesi", bolge: "Tüm Vücut Kondisyon", detay: "5 Tur: 12 Burpee + 20 Squat + 15 Şınav + 15 Lunge + 60 sn Plank" },
            { gun: "Pazar", bolge: "Tam Dinlenme", detay: "Tam dinlenme ve uyku düzeni" }
        ]
    },
    kol: {
        kolay: [
            { gun: "Pazartesi", bolge: "Göğüs & Ön Kol Odak", detay: "3x8 Diz Üstü Şınav • 3x10 Duvar Şınavı • 3x20 sn Kol Daireleri" },
            { gun: "Salı", bolge: "Destekleyici Core & Esneme", detay: "3x25 sn Plank • 3x12 Dead Bug • 10 dk Omuz ve Göğüs Esnetme" },
            { gun: "Çarşamba", bolge: "Arka Kol (Triceps) & Omuz", detay: "3x10 Sandalye Dips • 3x8 Eğimli Pike Push-Up • 3x20 sn İzometrik Şınav Bekleme" },
            { gun: "Perşembe", bolge: "Tam Dinlenme", detay: "Üst vücut kas liflerinin onarımı için dinlenme günü" },
            { gun: "Cuma", bolge: "Göğüs & Triceps Süperset", detay: "3x8 Geniş Tutuş Diz Üstü Şınav • 3x10 Sandalye Dips • 3x6 Komando Plank" },
            { gun: "Cumartesi", bolge: "Hafif Alt Vücut Denge", detay: "3x12 Squat • 3x12 Glute Bridge • 15 dk Hafif Yürüyüş" },
            { gun: "Pazar", bolge: "Tam Dinlenme", detay: "Haftalık dinlenme günü" }
        ],
        orta: [
            { gun: "Pazartesi", bolge: "Göğüs & Ön Omuz Hacim", detay: "4x12 Klasik Şınav • 4x12 Geniş Tutuş Şınav • 3x10 Pike Push-Up" },
            { gun: "Salı", bolge: "Core Stabilizasyon", detay: "4x45 sn Plank • 3x20 Bisiklet Mekik • 3x30 sn Mountain Climber" },
            { gun: "Çarşamba", bolge: "Arka Kol (Triceps) & İç Göğüs", detay: "4x14 Sandalye Dips • 4x8 Elmas Şınav • 3x10 Komando Plank" },
            { gun: "Perşembe", bolge: "Aktif Dinlenme", detay: "Omuz mobilitesi ve üst vücut esnetme rutini (20 dk)" },
            { gun: "Cuma", bolge: "Üst Vücut Dayanıklılık", detay: "4 Tur: 12 Klasik Şınav + 12 Sandalye Dips + 8 Pike Push-Up + 30 sn Plank" },
            { gun: "Cumartesi", bolge: "Bacak & Kondisyon Denge", detay: "4x15 Squat • 3x12 Lunge • 4x15 Glute Bridge" },
            { gun: "Pazar", bolge: "Tam Dinlenme", detay: "Kas toparlanması için tam dinlenme" }
        ],
        zor: [
            { gun: "Pazartesi", bolge: "Maksimum Göğüs & Omuz", detay: "5x15 Klasik Şınav • 4x15 Geniş Şınav • 4x12 Pike Push-Up • 3x15 sn Alt Nokta Bekleme" },
            { gun: "Salı", bolge: "Core & Patlayıcı Kondisyon", detay: "4x60 sn Plank • 4x45 sn Mountain Climber • 4x15 Bacak Kaldırma" },
            { gun: "Çarşamba", bolge: "İleri Seviye Triceps & İç Göğüs", detay: "5x12 Elmas Şınav • 5x16 Sandalye Dips • 4x14 Komando Plank" },
            { gun: "Perşembe", bolge: "Aktif Toparlanma", detay: "Derin göğüs-omuz esnetme ve hafif yürüyüş" },
            { gun: "Cuma", bolge: "Üst Vücut Ölümcül Süperset", detay: "5 Tur: 15 Şınav + 12 Elmas Şınav + 15 Dips + 10 Pike Push-Up" },
            { gun: "Cumartesi", bolge: "Alt Vücut & Burpee Kondisyon", detay: "4x20 Squat • 4x15 Jump Squat • 4x12 Burpee" },
            { gun: "Pazar", bolge: "Tam Dinlenme", detay: "Tam dinlenme ve uyku" }
        ]
    },
    karin: {
        kolay: [
            { gun: "Pazartesi", bolge: "Üst & Alt Karın Temel", detay: "3x12 Yarım Mekik • 3x10 Dead Bug • 3x25 sn Klasik Plank" },
            { gun: "Salı", bolge: "Hafif Tüm Vücut Destek", detay: "3x10 Squat • 3x8 Diz Üstü Şınav • 15 dk Tempolu Yürüyüş" },
            { gun: "Çarşamba", bolge: "Yan Karın (Oblik) & Bel", detay: "3x16 Rus Dönüşü • 3x15 sn Yan Plank (Sağ/Sol) • 3x12 Glute Bridge" },
            { gun: "Perşembe", bolge: "Tam Dinlenme", detay: "Karın ve bel kaslarının toparlanması için dinlenme" },
            { gun: "Cuma", bolge: "Dinamik Core Rutini", detay: "3x14 Bisiklet Mekik • 3x20 sn Yavaş Mountain Climber • 3x30 sn Plank" },
            { gun: "Cumartesi", bolge: "Kardiyo & Yağ Yakımı", detay: "20 Dakika Tempolu Yürüyüş + 10 Dakika Karın-Bel Esnetme" },
            { gun: "Pazar", bolge: "Tam Dinlenme", detay: "Haftalık dinlenme günü" }
        ],
        orta: [
            { gun: "Pazartesi", bolge: "Alt Karın & Merkez (Core)", detay: "4x15 Bacak Kaldırma • 4x45 sn Plank • 3x16 Dead Bug" },
            { gun: "Salı", bolge: "Üst & Alt Vücut Denge", detay: "4x12 Şınav • 4x15 Squat • 3x12 Sandalye Dips" },
            { gun: "Çarşamba", bolge: "Oblik (Yan Karın) & Rotasyon", detay: "4x24 Rus Dönüşü • 3x20 Bisiklet Mekik • 3x30 sn Yan Plank (Sağ/Sol)" },
            { gun: "Perşembe", bolge: "Aktif Dinlenme", detay: "30 Dakika Tempolu Yürüyüş ve Kobra Esnetmesi" },
            { gun: "Cuma", bolge: "HIIT Karın & Yağ Yakımı", detay: "4 Tur: 30 sn Mountain Climber + 15 Bacak Kaldırma + 20 Bisiklet Mekik + 40 sn Plank" },
            { gun: "Cumartesi", bolge: "Bacak & Metabolik Kondisyon", detay: "4x15 Squat • 3x12 Lunge • 3x45 sn Wall Sit" },
            { gun: "Pazar", bolge: "Tam Dinlenme", detay: "Tam dinlenme günü" }
        ],
        zor: [
            { gun: "Pazartesi", bolge: "İleri Seviye Alt & Üst Karın", detay: "5x18 Bacak Kaldırma • 4x60 sn Plank • 4x25 Bisiklet Mekik" },
            { gun: "Salı", bolge: "Tam Vücut Güç Denge", detay: "4x15 Şınav • 4x20 Squat • 4x15 Dips" },
            { gun: "Çarşamba", bolge: "Oblik & Komando Core", detay: "4x30 Rus Dönüşü • 4x14 Komando Plank • 4x45 sn Yan Plank (Sağ/Sol)" },
            { gun: "Perşembe", bolge: "Aktif Toparlanma", detay: "25 Dakika Nefes Egzersizi, Vakum ve Derin Esneme" },
            { gun: "Cuma", bolge: "Karın Parçalama Süperseti", detay: "5 Tur (Dinlenmesiz): 45 sn Mountain Climber + 18 Bacak Kaldırma + 24 Bisiklet Mekik + 60 sn Plank" },
            { gun: "Cumartesi", bolge: "Yüksek Tempo Kardiyo", detay: "5 Tur: 12 Burpee + 15 Jump Squat + 30 Rus Dönüşü" },
            { gun: "Pazar", bolge: "Tam Dinlenme", detay: "Tam dinlenme ve uyku" }
        ]
    },
    bacak: {
        kolay: [
            { gun: "Pazartesi", bolge: "Ön Bacak & Kalça Temel", detay: "3x12 Klasik Squat • 3x12 Glute Bridge • 3x25 sn Wall Sit" },
            { gun: "Salı", bolge: "Üst Vücut & Core Denge", detay: "3x8 Diz Üstü Şınav • 3x10 Sandalye Dips • 3x25 sn Plank" },
            { gun: "Çarşamba", bolge: "Denge, Lunge & Baldır", detay: "3x8 İleri Adım (Lunge) • 3x15 Standing Calf Raise • 3x12 Glute Bridge" },
            { gun: "Perşembe", bolge: "Tam Dinlenme", detay: "Bacak kaslarının toparlanması için dinlenme günü" },
            { gun: "Cuma", bolge: "Alt Vücut Dayanıklılık", detay: "3x15 Squat • 3x30 sn Wall Sit • 3x15 Calf Raise" },
            { gun: "Cumartesi", bolge: "Hafif Kardiyo & Esneme", detay: "20 Dakika Yürüyüş ve 10 Dakika Bacak-Kalça Esnetme" },
            { gun: "Pazar", bolge: "Tam Dinlenme", detay: "Haftalık dinlenme günü" }
        ],
        orta: [
            { gun: "Pazartesi", bolge: "Bacak Hacim & Güç", detay: "4x16 Klasik Squat • 4x12 İleri Adım (Lunge) • 4x15 Glute Bridge" },
            { gun: "Salı", bolge: "Üst Vücut & Karın Denge", detay: "4x12 Şınav • 4x12 Sandalye Dips • 4x45 sn Plank" },
            { gun: "Çarşamba", bolge: "İzometrik Yanma & Kalça", detay: "4x50 sn Wall Sit • 4x18 Glute Bridge • 4x20 Standing Calf Raise" },
            { gun: "Perşembe", bolge: "Aktif Dinlenme", detay: "25 Dakika Hafif Yürüyüş ve Kalça Mobilitesi" },
            { gun: "Cuma", bolge: "Patlayıcı Bacak Süperseti", detay: "4 Tur: 15 Squat + 10 Jump Squat + 12 Lunge + 40 sn Wall Sit" },
            { gun: "Cumartesi", bolge: "Core & Kardiyo Denge", detay: "3x20 Bisiklet Mekik • 3x30 sn Mountain Climber • 3x15 Bacak Kaldırma" },
            { gun: "Pazar", bolge: "Tam Dinlenme", detay: "Tam dinlenme günü" }
        ],
        zor: [
            { gun: "Pazartesi", bolge: "Ağır Hacimli Bacak", detay: "5x20 Squat • 4x15 Jump Squat • 4x14 Lunge • 4x25 Calf Raise" },
            { gun: "Salı", bolge: "Üst Vücut & Core Denge", detay: "4x15 Şınav • 4x15 Dips • 4x60 sn Plank • 3x20 Bacak Kaldırma" },
            { gun: "Çarşamba", bolge: "Kalça & Arka Bacak Odak", detay: "5x20 Glute Bridge • 4x60 sn Wall Sit • 4x16 Geri Adım Lunge" },
            { gun: "Perşembe", bolge: "Aktif Toparlanma", detay: "Derin bacak/kalça esnetme ve 20 dk hafif yürüyüş" },
            { gun: "Cuma", bolge: "Bacak Dayanıklılık Cehennemi", detay: "5 Tur (Dinlenmesiz): 20 Squat + 12 Jump Squat + 14 Lunge + 45 sn Wall Sit" },
            { gun: "Cumartesi", bolge: "HIIT Kondisyon", detay: "4 Tur: 12 Burpee + 45 sn Mountain Climber + 20 Calf Raise" },
            { gun: "Pazar", bolge: "Tam Dinlenme", detay: "Tam dinlenme ve uyku" }
        ]
    }
};

function kisiselProgramOlustur(olay) {
    olay.preventDefault();

    const cinsiyet = document.getElementById("prog-cinsiyet").value;
    const bolge = document.getElementById("prog-bolge").value;
    const seviye = document.getElementById("prog-seviye").value;
    const boy = Number(document.getElementById("prog-boy").value);
    const kilo = Number(document.getElementById("prog-kilo").value);
    const hataKutusu = document.getElementById("program-hata");

    hataKutusu.style.display = "none";

    if (!cinsiyet || !bolge || !boy || !kilo) {
        hataKutusu.style.display = "block";
        hataKutusu.textContent = "Lütfen cinsiyet, odak bölge, boy ve kilo bilgilerinin tamamını giriniz.";
        return;
    }

    if (boy < 120 || boy > 230 || kilo < 35 || kilo > 220) {
        hataKutusu.style.display = "block";
        hataKutusu.textContent = "Lütfen geçerli bir boy (120-230 cm) ve kilo (35-220 kg) değeri giriniz.";
        return;
    }

    const boyMetre = boy / 100;
    const vki = (kilo / (boyMetre * boyMetre)).toFixed(1);

    let onerilenSeviye = "Orta Seviye";
    let uyarlamaNotu = "";

    if (vki >= 28) {
        onerilenSeviye = "Kolay (Başlangıç)";
        uyarlamaNotu = "Eklem sağlığını korumak için sıçramalı hareketleri düşük tempoda uygula ve set arası dinlenmeleri 60-75 sn tut.";
    } else if (vki < 19) {
        onerilenSeviye = "Orta Seviye";
        uyarlamaNotu = "Kas kütlesi kazanımı için hareketleri yavaş ve kontrollü (negatif tekrarlara odaklanarak) uygula.";
    } else {
        onerilenSeviye = "Orta / Zor Seviye";
        uyarlamaNotu = "Vücut oranın tempolu antrenmanlara uygun; set aralarını 40-45 sn tutarak yağ yakımını hızlandırabilirsin.";
    }

    const bolgeEtiketleri = {
        tumu: "Tüm Vücut",
        kol: "Kol & Göğüs Odaklı",
        karin: "Karın (Core) Odaklı",
        bacak: "Bacak & Kalça Odaklı"
    };

    aktifKullaniciVerisi = {
        cinsiyet: cinsiyet === "erkek" ? "Erkek" : "Kadın",
        bolge: bolge,
        bolgeAdi: bolgeEtiketleri[bolge],
        boy: boy,
        kilo: kilo,
        vki: vki,
        onerilenSeviye: onerilenSeviye,
        uyarlamaNotu: uyarlamaNotu
    };

    document.getElementById("seviye-secici-bar").style.display = "flex";
    programTablosunuCiz(seviye);
}

function hizliSeviyeDegistir(yeniSeviye) {
    document.getElementById("prog-seviye").value = yeniSeviye;
    programTablosunuCiz(yeniSeviye);
}

function programTablosunuCiz(seviye) {
    const sonucAlani = document.getElementById("program-sonuc");
    if (!sonucAlani || !aktifKullaniciVerisi) return;

    ["kolay", "orta", "zor"].forEach(s => {
        const btn = document.getElementById("btn-" + s);
        if (btn) {
            btn.classList.toggle("secili", s === seviye);
        }
    });

    const seviyeAdi = seviye === "kolay" ? "Kolay (Başlangıç)" : seviye === "orta" ? "Orta Seviye" : "Zor (İleri Seviye)";
    const plan = bolgeselHaftalikPlanlar[aktifKullaniciVerisi.bolge][seviye];

    let ciktiHTML = `
        <div class="istatistik-seridi" style="margin-bottom: 1.5rem;">
            <div class="istatistik-kutu">
                <strong>${aktifKullaniciVerisi.cinsiyet}</strong>
                <span>${aktifKullaniciVerisi.boy} cm • ${aktifKullaniciVerisi.kilo} kg</span>
            </div>
            <div class="istatistik-kutu">
                <strong>${aktifKullaniciVerisi.vki}</strong>
                <span>Vücut Kitle İndeksi</span>
            </div>
            <div class="istatistik-kutu">
                <strong>${aktifKullaniciVerisi.bolgeAdi}</strong>
                <span>Seçilen Odak Bölge</span>
            </div>
            <div class="istatistik-kutu">
                <strong>${seviyeAdi}</strong>
                <span>Öneri: ${aktifKullaniciVerisi.onerilenSeviye}</span>
            </div>
        </div>

        <p style="margin-bottom: 1.5rem; padding: 1rem; background-color: rgba(18, 21, 24, 0.9); border-left: 4px solid var(--ana-yesil); color: var(--metin-beyaz);">
            <strong style="color: var(--ana-yesil);">Kişisel Koç Notu:</strong> ${aktifKullaniciVerisi.uyarlamaNotu}
        </p>

        <table class="program-tablosu">
            <thead>
                <tr>
                    <th>Gün</th>
                    <th>Antrenman Odağı</th>
                    <th>Uygulanacak Hareketler ve Setler (${aktifKullaniciVerisi.bolgeAdi} - ${seviyeAdi})</th>
                </tr>
            </thead>
            <tbody>
    `;

    plan.forEach(function (gunluk) {
        ciktiHTML += `
            <tr>
                <td><strong>${gunluk.gun}</strong></td>
                <td><span class="etiket" style="margin-bottom: 0;">${gunluk.bolge}</span></td>
                <td>${gunluk.detay}</td>
            </tr>
        `;
    });

    ciktiHTML += `</tbody></table>`;
    sonucAlani.innerHTML = ciktiHTML;
}

const diyetSablonlari = {
    dusukKalori: [
        { gun: "Pazartesi", sabah: "2 Haşlanmış Yumurta, 1 Dilim Tam Buğday Ekmeği, Bol Yeşillik, Salatalık", ogle: "150g Izgara Tavuk Göğsü, Mevsim Salata (1 Tatlı Kaşığı Zeytinyağı), 4 Kaşık Yoğurt", ara: "1 Adet Yeşil Elma + 10 Çiğ Badem", aksam: "1 Kase Mercimek Çorbası, Zeytinyağlı Kabak Yemeği, Salata" },
        { gun: "Salı", sabah: "2 Yumurtalı Sebzeli Omlet, 5 Zeytin, Domates-Biber", ogle: "150g Izgara Köfte, 4 Kaşık Bulgur Pilavı, Cacık", ara: "1 Kase Yarım Yağlı Yoğurt + Tarçın", aksam: "160g Fırında Somon veya Levrek, Buharda Brokoli" },
        { gun: "Çarşamba", sabah: "4 Kaşık Yulaf Ezmesi, 1 Bardak Süt, Yarım Muz", ogle: "Ton Balıklı Bol Yeşillikli Salata (1 Kutu Light Ton Balığı)", ara: "10 Ceviz İçi + Şekersiz Türk Kahvesi", aksam: "150g Haşlama Tavuk, 1 Kase Sebze Çorbası" },
        { gun: "Perşembe", sabah: "2 Haşlanmış Yumurta, 30g Lor Peyniri, Roka-Maydanoz", ogle: "1 Tabak Etli/Tavuklu Nohut Yemeği, 3 Kaşık Yoğurt", ara: "1 Porsiyon Mevsim Meyvesi", aksam: "Izgara Sebze Tabağı + 120g Izgara Hindi Göğüs" },
        { gun: "Cuma", sabah: "Menemen (2 Yumurtalı, Az Yağlı), 1 Dilim Tam Tahıllı Ekmek", ogle: "150g Tavuk Sote, 4 Kaşık Karabuğday (Greçka), Salata", ara: "1 Bardak Kefir + 8 Çiğ Fındık", aksam: "Zeytinyağlı Taze Fasulye, 1 Kase Cacık" },
        { gun: "Cumartesi", sabah: "2 Haşlanmış Yumurta, 1 Dilim Beyaz Peynir, Bol Yeşillik", ogle: "150g Izgara Tavuk Şiş, Közlenmiş Biber-Domates, Ayran", ara: "1 Adet Portakal veya Kivi", aksam: "1 Kase Ezogelin Çorbası, Peynirli Mevsim Salata" },
        { gun: "Pazar", sabah: "2 Yumurtalı Mantarlı Omlet, 5 Zeytin, 1 Dilim Tam Buğday Ekmeği", ogle: "160g Fırın Balık, Bol Roka Salatası", ara: "10 Çiğ Badem + Yeşil Çay", aksam: "1 Kase Yoğurt Çorbası, Izgara Kabak ve Patlıcan" }
    ],
    ortaKalori: [
        { gun: "Pazartesi", sabah: "3 Haşlanmış Yumurta, 2 Dilim Tam Buğday Ekmeği, Beyaz Peynir, Yeşillik", ogle: "180g Izgara Tavuk Göğsü, 6 Kaşık Bulgur Pilavı, Ayran", ara: "1 Muz + 15 Çiğ Badem", aksam: "180g Izgara Köfte, Mevsim Salata, 1 Kase Yoğurt" },
        { gun: "Salı", sabah: "5 Kaşık Yulaf Ezmesi, 1 Bardak Süt, 1 Muz, 1 Kaşık Fıstık Ezmesi", ogle: "200g Fırın Somon, 1 Orta Boy Haşlanmış Patates, Salata", ara: "1 Kase Yoğurt + 10 Ceviz", aksam: "150g Tavuk Sote, 1 Kase Mercimek Çorbası, Salata" },
        { gun: "Çarşamba", sabah: "3 Yumurtalı Peynirli Omlet, 2 Dilim Tam Tahıllı Ekmek, Zeytin", ogle: "1 Tabak Kuru Fasulye/Nohut, 5 Kaşık Pirinç Pilavı, Cacık", ara: "1 Elma + 1 Bardak Kefir", aksam: "180g Izgara Hindi Göğüs, Haşlanmış Sebze" },
        { gun: "Perşembe", sabah: "3 Haşlanmış Yumurta, Lor Peyniri, Avokado veya 8 Zeytin, 2 Dilim Ekmek", ogle: "Ton Balıklı Makarna (1 Kutu Ton Balığı + 1 Tabak Tam Buğday Makarna)", ara: "15 Çiğ Fındık + Kahve", aksam: "150g Et Sote, Mevsim Salata, 4 Kaşık Yoğurt" },
        { gun: "Cuma", sabah: "Menemen (3 Yumurtalı), 2 Dilim Tam Buğday Ekmeği, Yeşillik", ogle: "180g Izgara Tavuk, 6 Kaşık Karabuğday Pilavı, Salata", ara: "1 Porsiyon Meyve + 10 Badem", aksam: "200g Izgara Balık, Bol Yeşillikli Salata" },
        { gun: "Cumartesi", sabah: "4 Kaşık Yulaf + 2 Haşlanmış Yumurta + 1 Dilim Peynir", ogle: "180g Ev Yapımı Izgara Köfte, 5 Kaşık Bulgur Pilavı, Ayran", ara: "1 Kase Yoğurt + Yaban Mersini/Çilek", aksam: "150g Tavuk Haşlama, 1 Kase Sebze Çorbası" },
        { gun: "Pazar", sabah: "3 Yumurtalı Sebzeli Omlet, 2 Dilim Tam Buğday Ekmeği, Zeytin-Domates", ogle: "180g Fırında Tavuk But (Derisiz), Fırın Patates, Salata", ara: "1 Muz + 10 Ceviz İçi", aksam: "Zeytinyağlı Sebze Yemeği, 1 Kase Cacık, 1 Dilim Ekmek" }
    ],
    yuksekKalori: [
        { gun: "Pazartesi", sabah: "4 Yumurta (2 Tam, 2 Beyaz), 3 Dilim Tam Buğday Ekmeği, Peynir, Zeytin", ogle: "220g Izgara Tavuk Göğsü, 8 Kaşık Pirinç/Bulgur Pilavı, Yoğurt", ara: "1 Muz + 20 Badem + 1 Bardak Süt", aksam: "200g Kırmızı Et / Köfte, 1 Tabak Makarna, Salata" },
        { gun: "Salı", sabah: "7 Kaşık Yulaf Ezmesi, 1.5 Bardak Süt, 1 Muz, 1.5 Kaşık Fıstık Ezmesi", ogle: "220g Fırın Somon, 2 Haşlanmış Patates, Zeytinyağlı Salata", ara: "1 Kase Yoğurt + 15 Ceviz + 1 Elma", aksam: "200g Tavuk Sote, 6 Kaşık Bulgur Pilavı, 1 Kase Çorba" },
        { gun: "Çarşamba", sabah: "4 Yumurtalı Kaşarlı Omlet, 3 Dilim Ekmek, Bal-Kaymak (1 Tatlı Kaşığı)", ogle: "220g Izgara Hindi, 1 Tabak Tam Buğday Makarna, Ayran", ara: "Ton Balıklı Sandviç (2 Dilim Tam Buğday Ekmeği ile)", aksam: "1 Tabak Etli Nohut Yemeği, 6 Kaşık Pilav, Cacık" },
        { gun: "Perşembe", sabah: "4 Haşlanmış Yumurta, 60g Beyaz Peynir, 10 Zeytin, 3 Dilim Tam Buğday Ekmeği", ogle: "220g Izgara Tavuk Şiş, 8 Kaşık Karabuğday Pilavı, Yoğurt", ara: "1 Muz + 20 Çiğ Fındık", aksam: "220g Izgara Balık, Fırınlanmış Tatlı Patates, Salata" },
        { gun: "Cuma", sabah: "Menemen (4 Yumurtalı), 3 Dilim Tam Tahıllı Ekmek, Peynir-Yeşillik", ogle: "200g Izgara Köfte, 8 Kaşık Pirinç Pilavı, 1 Kase Cacık", ara: "1 Bardak Kefir + 15 Badem + 1 Porsiyon Meyve", aksam: "200g Tavuk Göğsü, 1 Kase Mercimek Çorbası, Salata" },
        { gun: "Cumartesi", sabah: "6 Kaşık Yulaf + 3 Haşlanmış Yumurta + 2 Dilim Tam Buğday Ekmeği", ogle: "220g Et Sote, 8 Kaşık Bulgur Pilavı, Ayran", ara: "Fıstık Ezmeli Muzlu Tam Buğday Tost", aksam: "200g Fırın Tavuk, Haşlanmış Sebze ve Patates" },
        { gun: "Pazar", sabah: "4 Yumurtalı Sucuklu/Peynirli Omlet, 3 Dilim Ekmek, Bol Yeşillik", ogle: "220g Izgara Somon veya Levrek, 1 Tabak Makarna, Salata", ara: "1 Kase Yoğurt + 15 Ceviz", aksam: "200g Izgara Tavuk, 1 Kase Ezogelin Çorbası, Salata" }
    ]
};

function diyetProgramiOlustur(olay) {
    olay.preventDefault();

    const cinsiyet = document.getElementById("diyet-cinsiyet").value;
    const boy = Number(document.getElementById("diyet-boy").value);
    const kilo = Number(document.getElementById("diyet-kilo").value);
    const hedefKilo = Number(document.getElementById("diyet-hedef-kilo").value);
    const hataKutusu = document.getElementById("diyet-hata");
    const sonucAlani = document.getElementById("diyet-sonuc");

    hataKutusu.style.display = "none";

    if (!cinsiyet || !boy || !kilo || !hedefKilo) {
        hataKutusu.style.display = "block";
        hataKutusu.textContent = "Lütfen cinsiyet, boy, mevcut kilo ve hedef kilo alanlarının tamamını doldurunuz.";
        return;
    }

    if (boy < 120 || boy > 230 || kilo < 35 || kilo > 220 || hedefKilo < 35 || hedefKilo > 220) {
        hataKutusu.style.display = "block";
        hataKutusu.textContent = "Lütfen geçerli boy (120-230 cm) ve kilo (35-220 kg) değerleri giriniz.";
        return;
    }

    let bmr = (10 * kilo) + (6.25 * boy) - (5 * 25) + (cinsiyet === "erkek" ? 5 : -161);
    let gunlukIhtiyac = Math.round(bmr * 1.45);

    const kiloFarki = kilo - hedefKilo;
    let hedefKalori = gunlukIhtiyac;
    let durumMetni = "";
    let secilenPlan = diyetSablonlari.ortaKalori;

    if (kiloFarki > 0) {
        hedefKalori = Math.max(1350, gunlukIhtiyac - 500);
        durumMetni = `Hedefin: ${kiloFarki.toFixed(1)} kg vermek (Tahmini süre: ~${Math.ceil(kiloFarki / 0.6)} hafta)`;
    } else if (kiloFarki < 0) {
        hedefKalori = gunlukIhtiyac + 400;
        durumMetni = `Hedefin: ${Math.abs(kiloFarki).toFixed(1)} kg kas kütlesi kazanmak`;
    } else {
        durumMetni = "Hedefin: Mevcut formunu ve kilonu korumak";
    }

    if (hedefKalori < 1750) {
        secilenPlan = diyetSablonlari.dusukKalori;
    } else if (hedefKalori <= 2350) {
        secilenPlan = diyetSablonlari.ortaKalori;
    } else {
        secilenPlan = diyetSablonlari.yuksekKalori;
    }

    const proteinGram = Math.round(hedefKilo * 1.8);
    const yagGram = Math.round((hedefKalori * 0.25) / 9);
    const karbonhidratGram = Math.max(80, Math.round((hedefKalori - (proteinGram * 4 + yagGram * 9)) / 4));

    let ciktiHTML = `
        <div class="istatistik-seridi" style="margin-bottom: 2rem;">
            <div class="istatistik-kutu">
                <strong>${hedefKalori} kcal</strong>
                <span>Günlük Hedef Kalori</span>
            </div>
            <div class="istatistik-kutu">
                <strong>${proteinGram}g</strong>
                <span>Günlük Protein</span>
            </div>
            <div class="istatistik-kutu">
                <strong>${karbonhidratGram}g</strong>
                <span>Günlük Karbonhidrat</span>
            </div>
            <div class="istatistik-kutu">
                <strong>${yagGram}g</strong>
                <span>Sağlıklı Yağ</span>
            </div>
        </div>

        <p style="margin-bottom: 1rem; color: var(--ana-yesil); font-weight: bold;">${durumMetni} • Günlük en az ${(kilo * 0.035).toFixed(1)} litre su tüketmeyi unutma.</p>

        <table class="program-tablosu">
            <thead>
                <tr>
                    <th>Gün</th>
                    <th>Kahvaltı</th>
                    <th>Öğle Yemeği</th>
                    <th>Ara Öğün</th>
                    <th>Akşam Yemeği</th>
                </tr>
            </thead>
            <tbody>
    `;

    secilenPlan.forEach(function (gunluk) {
        ciktiHTML += `
            <tr>
                <td><strong>${gunluk.gun}</strong></td>
                <td>${gunluk.sabah}</td>
                <td>${gunluk.ogle}</td>
                <td>${gunluk.ara}</td>
                <td>${gunluk.aksam}</td>
            </tr>
        `;
    });

    ciktiHTML += `</tbody></table>`;
    sonucAlani.innerHTML = ciktiHTML;
}


function formDogrula(olay) {
    olay.preventDefault();

    const adSoyad = document.getElementById("adSoyad").value.trim();
    const eposta = document.getElementById("eposta").value.trim();
    const cinsiyet = document.getElementById("cinsiyet").value;
    const boy = document.getElementById("boy").value.trim();
    const kilo = document.getElementById("kilo").value.trim();
    const hedef = document.getElementById("hedef").value;
    const mesaj = document.getElementById("mesaj").value.trim();
    const mesajKutusu = document.getElementById("form-mesaj");

    mesajKutusu.style.display = "block";

    if (adSoyad === "" || eposta === "" || cinsiyet === "" || boy === "" || kilo === "" || hedef === "" || mesaj === "") {
        mesajKutusu.className = "mesaj-kutusu hata";
        mesajKutusu.textContent = "Lütfen cinsiyet, boy, kilo ve diğer tüm zorunlu alanları doldurunuz.";
        return;
    }

    if (!eposta.includes("@") || !eposta.includes(".")) {
        mesajKutusu.className = "mesaj-kutusu hata";
        mesajKutusu.textContent = "Lütfen geçerli bir e-posta adresi giriniz.";
        return;
    }

    if (Number(boy) < 120 || Number(boy) > 230 || Number(kilo) < 35 || Number(kilo) > 220) {
        mesajKutusu.className = "mesaj-kutusu hata";
        mesajKutusu.textContent = "Lütfen geçerli bir boy (120-230 cm) ve kilo (35-220 kg) değeri giriniz.";
        return;
    }

    mesajKutusu.className = "mesaj-kutusu basari";
    mesajKutusu.textContent = `Teşekkürler ${adSoyad}! (${boy} cm, ${kilo} kg) bilgilerinize göre kişisel program talebiniz başarıyla alındı.`;
    document.getElementById("talep-formu").reset();
}