import React, { useState } from 'react';
import './App.css';
import hero from './assets/a.jpg'


const translations = {
  en: {
    headerTitle: 'GlobusTrip',
    headerSubtitle: 'Your Gateway to Uzbekistan and Beyond',
    aboutTitle: 'About GlobusTrip',
    aboutText: 'GlobusTrip is a leading travel agency based in Uzbekistan, specializing in providing exceptional tourism experiences. We offer comprehensive travel services including flight bookings, hotel reservations, guided tours, and personalized travel packages. Our mission is to make travel accessible and enjoyable for everyone, showcasing the rich cultural heritage and natural beauty of Uzbekistan and connecting you to exciting destinations worldwide.',
    destinationsTitle: 'Destinations We Fly To',
    russia: 'Russia',
    russiaDesc: 'Explore the vast landscapes, rich history, and vibrant cities of Russia. From Moscow\'s iconic landmarks to St. Petersburg\'s cultural treasures.',
    kazakhstan: 'Kazakhstan',
    kazakhstanDesc: 'Discover the steppes, mountains, and modern cities of Kazakhstan. Visit Almaty and experience the blend of tradition and modernity.',
    kyrgyzstan: 'Kyrgyzstan',
    kyrgyzstanDesc: 'Adventure awaits in the stunning Tian Shan mountains. Trek through pristine valleys, explore ancient Silk Road routes, and experience nomadic culture.',
    turkey: 'Turkey',
    turkeyDesc: 'Immerse yourself in the crossroads of Europe and Asia. From Istanbul\'s bustling markets to the serene beaches of Antalya.',
    uae: 'United Arab Emirates',
    uaeDesc: 'Experience luxury and innovation in Dubai and Abu Dhabi. Skyscrapers, desert safaris, and world-class shopping await.',
    thailand: 'Thailand',
    thailandDesc: 'Relax on pristine beaches, explore ancient temples, and enjoy the vibrant street life of Bangkok and Phuket.',
    malaysia: 'Malaysia',
    malaysiaDesc: 'From Kuala Lumpur\'s Petronas Towers to the rainforests of Borneo, Malaysia offers diverse adventures and culinary delights.',
    geolocationTitle: 'Our Location & Geolocation Services',
    geolocationText: 'GlobusTrip is proudly based in Tashkent, the capital of Uzbekistan. Our central location allows us to efficiently serve travelers from across Central Asia and beyond.',
    headquarters: 'Headquarters:',
    address: 'Chilanzar District, Chilanzar Massif, 6thn Quarter, 59, Tashkent, Uzbekistan',
    phone: 'Phone: +998 71 202 55 00',
    email: 'Email: info@globustrip.uz',
    geolocationServices: 'Geolocation Services:',
    geolocationServicesText: 'We provide GPS-guided tours, location-based recommendations, and real-time travel assistance to ensure you make the most of your journey. Our app integrates geolocation features for seamless navigation and discovery of hidden gems in your destination.',
    ticketsTitle: 'Book Your Tickets',
    ticketsText: 'Secure your flights, hotels, and tours with ease. Our ticket booking system offers competitive prices and flexible options.',
    destinationLabel: 'Destination',
    selectDestination: 'Select a destination',
    departureDate: 'Departure Date',
    returnDate: 'Return Date',
    passengers: 'Number of Passengers',
    searchFlights: 'Search Flights',
    moreInfoTitle: 'More Information',
    travelTips: 'Travel Tips',
    tip1: 'Check visa requirements for your destination',
    tip2: 'Pack according to the weather and cultural norms',
    tip3: 'Learn basic phrases in the local language',
    tip4: 'Purchase travel insurance for peace of mind',
    tip5: 'Respect local customs and traditions',
    servicesTitle: 'Services We Offer',
    service1: 'Flight bookings and consolidations',
    service2: 'Hotel and accommodation arrangements',
    service3: 'Guided tours and excursions',
    service4: 'Visa assistance and documentation',
    service5: 'Travel insurance and medical assistance',
    service6: '24/7 customer support',
    footerTitle: 'GlobusTrip',
    footerSubtitle: 'Your trusted travel partner in Uzbekistan',
    contactUs: 'Contact Us',
    followUs: 'Follow Us',
    followText: 'Stay connected for travel updates and special offers',
    copyright: '© 2024 GlobusTrip. All rights reserved.',
    language: 'Language',
    featuredDealsTitle: '🎯 Featured Deals & Discounts',
    dealSummerSpecial: '🔥 Summer Special',
    dealLuxuryPackage: '✨ Luxury Package',
    dealMountainAdventure: '🏔️ Mountain Adventure',
    dealCulturalTour: '🌅 Cultural Tour',
    dealFrom: 'From',
    dealOff: 'OFF',
    aboutDestination: 'About',
    whyVisit: 'Why Visit',
    richHistory: 'Rich History & Culture',
    stunningLandscapes: 'Stunning Landscapes',
    uniqueCuisine: 'Unique Cuisine',
    russiaWhy1: 'Explore iconic landmarks like the Kremlin and Red Square',
    russiaWhy2: 'Experience vast landscapes from Siberia to the Black Sea',
    russiaWhy3: 'Savor traditional dishes like borscht and caviar',
    kazakhstanWhy1: 'Visit the futuristic city of Astana',
    kazakhstanWhy2: 'Discover the Altai Mountains and steppes',
    kazakhstanWhy3: 'Enjoy Kazakh cuisine with lamb and horse meat specialties',
    kyrgyzstanWhy1: '🏔️ Пройдитесь по горам Тянь-Шань',
    kyrgyzstanWhy2: '🏕️ Испытайте кочевую культуру и юрты',
    kyrgyzstanWhy3: '🍽️ Попробуйте кумыс и лагман',
    turkeyWhy1: 'Discover ancient ruins and Byzantine history',
    turkeyWhy2: 'Relax on Mediterranean beaches',
    turkeyWhy3: 'Indulge in kebabs and baklava',
    uaeWhy1: 'Marvel at skyscrapers and luxury shopping',
    uaeWhy2: 'Go on desert safaris and camel rides',
    uaeWhy3: 'Experience Arabian cuisine and shawarma',
    thailandWhy1: 'Visit ancient temples like Wat Arun',
    thailandWhy2: 'Relax on islands like Phuket and Koh Samui',
    thailandWhy3: 'Enjoy street food like pad thai and mango sticky rice',
    malaysiaWhy1: 'See the Petronas Towers in Kuala Lumpur',
    malaysiaWhy2: 'Explore rainforests and wildlife',
    malaysiaWhy3: 'Savor nasi lemak and satay',
    readMore: 'Read More',
    close: 'Close',
    bookNow: 'Book Now',
    planYourTrip: 'Plan Your Trip',
    dealLuxuryPackageDetails: 'Experience luxury in Dubai and Abu Dhabi. Includes 5-star hotel, desert safari, and Burj Khalifa entrance tickets.',
    bookingComingSoon: 'Your order has been booked successfully!',
    tripPlanningComingSoon: 'Your trip has been planned successfully!',
    flightSearchComingSoon: 'Your flight search has been completed successfully!',
    websiteEnhancementsTitle: '✨ Website Enhancements',
    websiteEnhancementsText: 'To make your experience more engaging and keep you connected with the latest travel updates, we\'ve added smooth animations throughout the site and integrated direct links to our social media channels. Follow us on Instagram, Telegram, and TikTok for exclusive deals, travel tips, and behind-the-scenes content from GlobusTrip!',
    heroTitle: 'Discover the World with GlobusTrip',
    heroSubtitle: 'Unforgettable journeys await',
  },
  ru: {
    headerTitle: 'GlobusTrip',
    headerSubtitle: 'Ваш путь в Узбекистан и за его пределы',
    aboutTitle: 'О GlobusTrip',
    aboutText: 'GlobusTrip - ведущая туристическая компания в Узбекистане, специализирующаяся на предоставлении исключительных туристических впечатлений. Мы предлагаем полный спектр туристических услуг, включая бронирование авиабилетов, гостиниц, экскурсии и персонализированные туристические пакеты. Наша миссия - сделать путешествия доступными и приятными для всех, демонстрируя богатое культурное наследие и природную красоту Узбекистана и соединяя вас с захватывающими направлениями по всему миру.',
    destinationsTitle: 'Направления, куда мы летаем',
    russia: 'Россия',
    russiaDesc: 'Исследуйте обширные ландшафты, богатую историю и vibrant города России. От иконических достопримечательностей Москвы до культурных сокровищ Санкт-Петербурга.',
    kazakhstan: 'Казахстан',
    kazakhstanDesc: 'Откройте для себя степи, горы и современные города Казахстана. Посетите Алматы и испытайте сочетание традиций и современности.',
    kyrgyzstan: 'Киргизия',
    kyrgyzstanDesc: 'Приключения ждут в потрясающих горах Тянь-Шань. Пешие прогулки по нетронутым долинам, изучение древних маршрутов Шелкового пути и опыт кочевой культуры.',
    turkey: 'Турция',
    turkeyDesc: 'Погрузитесь в перекресток Европы и Азии. От оживленных рынков Стамбула до спокойных пляжей Анталии.',
    uae: 'Объединенные Арабские Эмираты',
    uaeDesc: 'Испытайте роскошь и инновации в Дубае и Абу-Даби. Небоскребы, сафари в пустыне и шопинг мирового класса ждут вас.',
    thailand: 'Таиланд',
    thailandDesc: 'Расслабьтесь на первоклассных пляжах, исследуйте древние храмы и наслаждайтесь vibrant уличной жизнью Бангкока и Пхукета.',
    malaysia: 'Малайзия',
    malaysiaDesc: 'От башен Петронас в Куала-Лумпуре до дождевых лесов Борнео, Малайзия предлагает разнообразные приключения и кулинарные удовольствия.',
    geolocationTitle: 'Наше местоположение и геолокационные услуги',
    geolocationText: 'GlobusTrip с гордостью базируется в Ташкенте, столице Узбекистана. Наше центральное расположение позволяет нам эффективно обслуживать путешественников из Центральной Азии и за ее пределами.',
    headquarters: 'Штаб-квартира:',
    address: 'Ташкент, Чилансарский район, массив Чилансар, 6-й квартал, 59',
    phone: 'Телефон: +998 71 202 55 00',
    email: 'Email: info@globustrip.uz',
    geolocationServices: 'Геолокационные услуги:',
    geolocationServicesText: 'Мы предоставляем GPS-управляемые экскурсии, рекомендации на основе местоположения и помощь в реальном времени, чтобы вы могли максимально использовать свое путешествие. Наше приложение интегрирует геолокационные функции для беспрепятственной навигации и открытия скрытых жемчужин в вашем пункте назначения.',
    ticketsTitle: 'Забронируйте билеты',
    ticketsText: 'Защитите свои рейсы, отели и экскурсии с легкостью. Наша система бронирования билетов предлагает конкурентные цены и гибкие варианты.',
    destinationLabel: 'Направление',
    selectDestination: 'Выберите направление',
    departureDate: 'Дата вылета',
    returnDate: 'Дата возвращения',
    passengers: 'Количество пассажиров',
    searchFlights: 'Поиск рейсов',
    moreInfoTitle: 'Дополнительная информация',
    travelTips: 'Советы по путешествиям',
    tip1: 'Проверьте требования к визе для вашего направления',
    tip2: 'Упакуйте в соответствии с погодой и культурными нормами',
    tip3: 'Изучите основные фразы на местном языке',
    tip4: 'Приобретите туристическую страховку для спокойствия',
    tip5: 'Уважайте местные обычаи и традиции',
    servicesTitle: 'Услуги, которые мы предлагаем',
    service1: 'Бронирование авиабилетов и консолидация',
    service2: 'Организация гостиниц и размещения',
    service3: 'Экскурсии и экскурсии с гидом',
    service4: 'Помощь с визами и документацией',
    service5: 'Туристическая страховка и медицинская помощь',
    service6: 'Круглосуточная поддержка клиентов',
    footerTitle: 'GlobusTrip',
    footerSubtitle: 'Ваш надежный партнер по путешествиям в Узбекистане',
    contactUs: 'Свяжитесь с нами',
    followUs: 'Следите за нами',
    followText: 'Оставайтесь на связи для обновлений путешествий и специальных предложений',
    copyright: '© 2024 GlobusTrip. Все права защищены.',
    language: 'Язык',
    featuredDealsTitle: '🎯 Избранные предложения и скидки',
    dealSummerSpecial: '🔥 Летний Special',
    dealLuxuryPackage: '✨ Люкс-пакет',
    dealMountainAdventure: '🏔️ Горное приключение',
    dealCulturalTour: '🌅 Культурный тур',
    dealFrom: 'От',
    dealOff: 'СКИДКА',
    aboutDestination: 'О стране',
    whyVisit: 'Почему посетить',
    richHistory: 'Богатая история и культура',
    stunningLandscapes: 'Потрясающие пейзажи',
    uniqueCuisine: 'Уникальная кухня',
    russiaWhy1: 'Исследуйте иконические достопримечательности, такие как Кремль и Красная площадь',
    russiaWhy2: 'Ощутите обширные ландшафты от Сибири до Черного моря',
    russiaWhy3: 'Наслаждайтесь традиционными блюдами, такими как борщ и икра',
    kazakhstanWhy1: 'Посетите футуристический город Астана',
    kazakhstanWhy2: 'Откройте для себя горы Алтая и степи',
    kazakhstanWhy3: 'Наслаждайтесь казахской кухней с бараниной и конскими мясными деликатесами',
    kyrgyzstanWhy1: '🏔️ Пройдитесь по горам Тянь-Шань',
    kyrgyzstanWhy2: '🏕️ Испытайте кочевую культуру и юрты',
    kyrgyzstanWhy3: '🍽️ Попробуйте кумыс и лагман',
    turkeyWhy1: 'Откройте древние руины и византийскую историю',
    turkeyWhy2: 'Расслабьтесь на средиземноморских пляжах',
    turkeyWhy3: 'Наслаждайтесь кебабами и бакловой',
    uaeWhy1: 'Восхититесь небоскребами и роскошными покупками',
    uaeWhy2: 'Отправьтесь на сафари в пустыне и верблюжьи прогулки',
    uaeWhy3: 'Испытайте арабскую кухню и шаурму',
    thailandWhy1: 'Посетите древние храмы, такие как Ват Арун',
    thailandWhy2: 'Расслабьтесь на островах, таких как Пхукет и Ко Самуи',
    thailandWhy3: 'Наслаждайтесь уличной едой, такой как пад тай и манговый клейкий рис',
    malaysiaWhy1: 'Увидьте башни Петронас в Куала-Лумпуре',
    malaysiaWhy2: 'Исследуйте дождевые леса и дикую природу',
    malaysiaWhy3: 'Наслаждайтесь nasi lemak и сатэ',
    readMore: 'Подробнее',
    close: 'Закрыть',
    bookNow: 'Забронировать',
    planYourTrip: 'Планировать поездку',
    packageDetails: 'Детали пакета',
    dealSummerSpecialDetails: 'Наслаждайтесь первозданными пляжами, древними храмами и яркой ночной жизнью. Включает проживание на 5 ночей, ежедневный завтрак и экскурсии с гидом.',
    dealLuxuryPackageDetails: 'Испытайте роскошь в Дубае и Абу-Даби. Включает 5-звездочный отель, сафари в пустыне и билеты на Бурдж-Халифа.',
    dealMountainAdventureDetails: 'Пройдите по потрясающим горам и спите под звездами. Включает кемпинг, местных гидов и аутентичные кочевые впечатления.',
    dealCulturalTourDetails: 'Откройте для себя Стамбул и Каппадокию. Включает отель, полет на воздушном шаре и посещение исторических мест с опытными гидами.',
    bookingComingSoon: 'Ваш заказ успешно забронирован!',
    tripPlanningComingSoon: 'Ваша поездка успешно спланирована!',
    flightSearchComingSoon: 'Поиск рейсов успешно завершен!',
    websiteEnhancementsTitle: '✨ Улучшения сайта',
    websiteEnhancementsText: 'Чтобы сделать ваш опыт более увлекательным и держать вас в курсе последних новостей о путешествиях, мы добавили плавные анимации по всему сайту и интегрировали прямые ссылки на наши каналы в социальных сетях. Следите за нами в Instagram, Telegram и TikTok для эксклюзивных предложений, советов по путешествиям и закулисного контента от GlobusTrip!',
    heroTitle: 'Откройте мир с GlobusTrip',
    heroSubtitle: 'Незабываемые путешествия ждут',
  },
  uz: {
    headerTitle: 'GlobusTrip',
    headerSubtitle: 'O\'zbekiston va undan tashqariga sizning kirish darvozaniz',
    aboutTitle: 'GlobusTrip haqida',
    aboutText: 'GlobusTrip O\'zbekistonda joylashgan yetakchi sayyohlik agentligi bo\'lib, ajoyib sayyohlik tajribalarini taqdim etishga ixtisoslashgan. Biz aviachiptalar bron qilish, mehmonxona bron qilish, gidli ekskursiyalar va shaxsiy sayyohlik paketlarini o\'z ichiga olgan keng qamrovli sayyohlik xizmatlarini taklif etamiz. Bizning vazifamiz - sayyohlikni hamma uchun qulay va zavqli qilish, O\'zbekistonning boy madaniy merosi va tabiiy go\'zalligini namoyish etish va sizni butun dunyo bo\'ylab qiziqarli manzillar bilan bog\'lash.',
    destinationsTitle: 'Biz uchadigan manzillar',
    russia: 'Rossiya',
    kazakhstanDesc: 'Qozog\'istonning dashtlari, tog\'lari va zamonaviy shaharlarini kashf eting. Olmotiga tashrif buyuring va an\'ana va zamonaviylik uyg\'unligini his eting.',
    kyrgyzstan: 'Qirgiziston',
    kyrgyzstanDesc: 'Sarmoya Tyan-Shan tog\'larida kutmoqda. Toza vodiylar bo\'ylab piyoda sayyohliklar, qadimiy Ipak yo\'li marshrutlarini o\'rganish va nomad madaniyatini tajriba qiling.',
    kazakhstan: 'Qozog\'iston',
    kazakhstanDesc: 'Qozog\'istonning dashtlari, tog\'lari va zamonaviy shaharlarini kashf eting. Olmotiga tashrif buyuring va an\'ana va zamonaviylik uyg\'unligini his eting.',
    turkey: 'Turkiya',
    turkeyDesc: 'Yevropa va Osiyoning chorrahasiga sho\'ng\'ing. Istanbulning gavjum bozorlaridan Antaliyaning sokin plyajlarigacha.',
    russiaDesc: 'Rossiyaning ulkan landshaftlari, boy tarixi va jonli shaharlarini o  rganing.Moskvaning diqqatga sazovor joylaridan Sankt- Peterburgning madaniy boyliklarigacha.',
    uae: 'Birlashgan Arab Amirliklari',
    uaeDesc: 'Dubay va Abu-Dabida hashamat va innovatsiyani his eting. Osmono\'par binolar, cho\'l safari va dunyo darajasidagi xaridlar sizni kutmoqda.',
    thailand: 'Tailand',
    thailandDesc: 'Musaffo plyajlarda dam oling, qadimiy ibodatxonalarini kashf eting va Bangkok va Phuketing jonli ko\'cha hayotidan zavqlaning.',
    malaysia: 'Malayziya',
    malaysiaDesc: 'Kuala-Lumpurdagi Petronas minoralaridan Bornoning yomg\'ir o\'rmonlarigacha, Malayziya turli xil sarguzashtlar va oshpazlik zavqlarini taklif etadi.',
    geolocationTitle: 'Bizning joylashuvimiz va geolokatsiya xizmatlari',
    geolocationText: 'GlobusTrip faxr bilan O\'zbekiston poytaxti Toshkentda joylashgan. Bizning markaziy joylashuvimiz Markaziy Osiyodan va undan tashqaridan sayyohlarga samarali xizmat ko\'rsatishga imkon beradi.',
    headquarters: 'Bosh qarorgoh:',
    address: 'Toshkent, Chilansar Tumani, Chilansar Massivi, 6-chi Kvartal, 59',
    phone: 'Telefon: +998 71 202 55 00',
    email: 'Email: info@globustrip.uz',
    geolocationServices: 'Geolokatsiya xizmatlari:',
    geolocationServicesText: 'Biz GPS bilan boshqariladigan ekskursiyalar, joylashuvga asoslangan tavsiyalar va real vaqtda yordam taqdim etamiz, shuning uchun sizning sayohatingizdan maksimal foydalanishga ishonch hosil qiling. Bizning ilovamiz sizning manzilingizda yashirin marvaridlarni oson navigatsiya va kashf qilish uchun geolokatsiya funksiyalarini birlashtiradi.',
    ticketsTitle: 'Chiptalaringizni bron qiling',
    ticketsText: 'O\'z reyslaringiz, mehmonxonalaringiz va ekskursiyalaringizni osonlik bilan himoya qiling. Bizning chipta bron qilish tizimi raqobatbardosh narxlar va moslashuvchan variantlarni taklif etadi.',
    destinationLabel: 'Manzil',
    selectDestination: 'Manzilni tanlang',
    departureDate: 'Ketish sanasi',
    returnDate: 'Qaytish sanasi',
    passengers: 'Yo\'lovchilar soni',
    searchFlights: 'Reyslar qidiruvi',
    moreInfoTitle: 'Qoshimcha ma\'lumot',
    travelTips: 'Sayohat maslahatlari',
    tip1: 'Sizning manzilingiz uchun viza talablarini tekshiring',
    tip2: 'Ob-havo va madaniy normalarga muvofiq qadoqlang',
    tip3: 'Mahalliy tilda asosiy iboralarni o\'rganing',
    tip4: 'Tinchlik uchun sayohat sug\'urtasini sotib oling',
    tip5: 'Mahalliy urf-odatlar va an\'analarga hurmat qiling',
    servicesTitle: 'Biz taklif etadigan xizmatlar',
    service1: 'Aviachiptalar bron qilish va konsolidatsiya',
    service2: 'Mehmonxona va joylashuv tartibga solish',
    service3: 'Gidli turlar va ekskursiyalar',
    service4: 'Viza yordami va hujjatlar',
    service5: 'Sayohat sug\'urtasi va tibbiy yordam',
    service6: '24/7 mijozlarga xizmat ko\'rsatish',
    footerTitle: 'GlobusTrip',
    footerSubtitle: 'O\'zbekistonda sizning ishonchli sayohat hamkoringiz',
    contactUs: 'Biz bilan bog\'laning',
    followUs: 'Bizni kuzatib boring',
    followText: 'Sayohat yangiliklari va maxsus takliflar uchun bog\'lanib turing',
    copyright: '© 2024 GlobusTrip. Barcha huquqlar himoyalangan.',
    language: 'Til',
    featuredDealsTitle: '🎯 Maxsus takliflar va chegirmalar',
    dealSummerSpecial: '🔥 Yozni Special',
    dealLuxuryPackage: '✨ Hashamatli Paket',
    dealMountainAdventure: '🏔️ Tog\' sarguzashti',
    dealCulturalTour: '🌅 Madaniy tur',
    dealFrom: 'Dan boshlab',
    dealOff: 'CHEGIRMA',
    aboutDestination: 'Davlat haqida',
    whyVisit: 'Nega tashrif buyurish kerak',
    richHistory: 'Boy tarix va madaniyat',
    stunningLandscapes: 'Hayratlanarli landshaftlar',
    uniqueCuisine: 'Noyob oshpazlik',
    russiaWhy1: 'Kreml va Qizil maydon kabi ramziy joylarni kashf eting',
    russiaWhy2: 'Sibiriyadan Qora dengizgacha keng landshaftlarni his eting',
    russiaWhy3: 'Borshcht va ikra kabi an\'anaviy taomlarni tatib ko\'ring',
    kazakhstanWhy1: 'Futuristik Astana shahriga tashrif buyuring',
    kazakhstanWhy2: 'Altay tog\'lari va dashtlarni kashf eting',
    kazakhstanWhy3: 'Qo\'zi go\'shti va ot go\'shti maxsus taomlar bilan kazax taomlaridan zavqlaning',
    kyrgyzstanWhy1: 'Tian Shan tog\'larida piyoda sayohat qiling',
    kyrgyzstanWhy2: 'Ko\'chmanchi madaniyat va yurtlarni tajriba qiling',
    kyrgyzstanWhy3: 'Kumis va laghman makaronlarini sinab ko\'ring',
    turkeyWhy1: 'Qadimiy xarobalar va Vizantiya tarixini kashf eting',
    turkeyWhy2: 'O\'rta er dengizi plyajlarida dam oling',
    turkeyWhy3: 'Kebab va baklavadan zavqlaning',
    uaeWhy1: 'Osmono\'par binolar va hashamatli xaridlardan hayratda qoling',
    uaeWhy2: 'Cho\'l safari va tuya sayohatlariga boring',
    uaeWhy3: 'Arab taomlari va shavermadan zavqlaning',
    thailandWhy1: 'Wat Arun kabi qadimiy ibodatxonalarni ziyorat qiling',
    thailandWhy2: 'Phuket va Ko Samui kabi orollarda dam oling',
    thailandWhy3: 'Pad tay va mango yopishqoq guruch kabi ko\'cha taomlaridan zavqlaning',
    malaysiaWhy1: 'Kuala Lumpurdagi Petronas minoralarini ko\'ring',
    malaysiaWhy2: 'Yomg\'ir o\'rmonlari va yovvoyi tabiatni kashf eting',
    malaysiaWhy3: 'Nasi lemak va sataydan zavqlaning',
    readMore: 'Batafsil',
    close: 'Yopish',
    bookNow: 'Bron qilish',
    planYourTrip: 'Sayohatingizni rejalashtiring',
    packageDetails: 'Paket tafsilotlari',
    dealSummerSpecialDetails: 'Musaffo plyajlardan zavqlaning, qadimiy ibodatxonalarni kashf eting va Bangkok va Phuketing jonli tungi hayotidan zavqlaning. 5 kechalik turar joy, har kungi nonushta va gidli ekskursiyalarni o‘z ichiga oladi.',
    dealLuxuryPackageDetails: 'Dubay va Abu-Dabida hashamatni his eting. 5 yulduzli mehmonxona, cho‘l safari va Burj Xalifa kirish chiptalarini o‘z ichiga oladi.',
    dealMountainAdventureDetails: 'Hayratlanarli tog‘lar bo‘ylab sayohat qiling va yulduzlar ostida uxlang. Lager, mahalliy gidlar va haqiqiy ko‘chmanchi tajribalarni o‘z ichiga oladi.',
    dealCulturalTourDetails: 'Istanbul va Kapadokiyani kashf eting. Mehmonxona, havo sharida uchish va tajribali gidlar bilan tarixiy joylarga tashrifni o‘z ichiga oladi.',
    bookingComingSoon: 'Sizning buyurtmangiz muvaffaqiyatli bron qilindi!',
    tripPlanningComingSoon: 'Sizning sayohatingiz muvaffaqiyatli rejalashtirildi!',
    flightSearchComingSoon: 'Reys qidiruvi muvaffaqiyatli yakunlandi!',
    websiteEnhancementsTitle: '✨ Sayt yaxshilanishlari',
    websiteEnhancementsText: 'Sizning tajribangizni yanada qiziqarli qilish va sizni eng so\'nggi sayohat yangiliklari bilan bog\'lash uchun biz butun sayt bo\'ylab silliq animatsiyalar qo\'shdik va ijtimoiy tarmoq kanallarimizga to\'g\'ridan-to\'g\'ri havolalarni birlashtirdik. GlobusTrip-dan eksklyuziv takliflar, sayohat maslahatlari va sahna ortidagi kontent uchun Instagram, Telegram va TikTok-da bizni kuzatib boring!',
  }
};


const destinations = [
  {
    key: 'russia',
    image: 'https://images.unsplash.com/photo-1513326738677-b964603b136d?w=1200&h=800&fit=crop&crop=center',
  },
  {
    key: 'kazakhstan',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&h=800&fit=crop&crop=center',
  },
  {
    key: 'kyrgyzstan',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&crop=center',
  },
  {
    key: 'turkey',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1200&h=800&fit=crop&crop=center',
  },
  {
    key: 'uae',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&h=800&fit=crop&crop=center',
  },
  {
    key: 'thailand',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&h=800&fit=crop&crop=center',
  },
  {
    key: 'malaysia',
    image: 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=1200&h=800&fit=crop&crop=center',
  },
];


const featuredDeals = [
  {
    titleKey: 'dealSummerSpecial',
    destinationKey: 'thailand',
    discount: '35%',
    price: '$599',
    color: 'bg-gradient-to-br from-orange-400 to-red-500',
    detailsKey: 'dealSummerSpecialDetails',
  },
  {
    titleKey: 'dealLuxuryPackage',
    destinationKey: 'uae',
    discount: '25%',
    price: '$799',
    color: 'bg-gradient-to-br from-purple-400 to-pink-500',
    detailsKey: 'dealLuxuryPackageDetails',
  },
  {
    titleKey: 'dealMountainAdventure',
    destinationKey: 'kazakhstan',
    discount: '40%',
    price: '$449',
    color: 'bg-gradient-to-br from-green-400 to-teal-500',
    detailsKey: 'dealMountainAdventureDetails',
  },
  {
    titleKey: 'dealCulturalTour',
    destinationKey: 'turkey',
    discount: '30%',
    price: '$649',
    color: 'bg-gradient-to-br from-yellow-400 to-orange-500',
    detailsKey: 'dealCulturalTourDetails',
  },
];

function App() {
  const [language, setLanguage] = useState('en');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [selectedDestination, setSelectedDestination] = useState(null);

  const t = (key) => translations[language][key] || key;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % destinations.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + destinations.length) % destinations.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">

      <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-6 shadow-lg">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold drop-shadow-lg animate-bounce-in">{t('headerTitle')}</h1>
            <p className="text-lg drop-shadow-md">{t('headerSubtitle')}</p>
          </div>
          <div className="flex items-center bg-white bg-opacity-20 rounded-lg px-4 py-2 backdrop-blur-sm">
            <label htmlFor="language-select" className="mr-2 font-semibold">{t('language')}:</label>
            <select
              id="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className=" placeholder:text-gray-500 placeholder:font-semibold bg-gradient-to-r  from-purple-500 to-pink-500 text-black   border-2 border-white rounded px-2 py-1 font-semibold focus:outline-none w-"
            >
              <option value="en">English</option>
              <option value="ru">Русский</option>
              <option value="uz">O'zbek</option>
            </select>
          </div>
        </div>
      </header>



      <main className="container mx-auto px-4 py-8">

        <section id="about" className="mb-12 bg-gradient-to-r from-cyan-50 to-blue-50 p-8 rounded-2xl shadow-md border-l-4 border-cyan-500 animate-fade-in-up">
          <h2 className="text-3xl  font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">{t('aboutTitle')}</h2>
          <p className=" text-gray-700 leading-relaxed text-lg">
            {t('aboutText')}
          </p>

        </section>


        <section id="deals" className="mb-12 animate-fade-in-up">
          <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-600 to-purple-600">{t('featuredDealsTitle')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDeals.map((deal, idx) => (
              <div key={idx} className={`${deal.color} rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform duration-300 cursor-pointer flex flex-col h-full`}>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold flex-1">{t(deal.titleKey)}</h3>
                  <span className="bg-white text-gray-900 px-2 py-1 rounded-full text-xs font-bold whitespace-nowrap ml-2">{deal.discount} {t('dealOff')}</span>
                </div>
                <p className="text-sm opacity-90 mb-2">📍 {t(deal.destinationKey)}</p>
                <p className="text-2xl font-bold mb-4">💰 {t('dealFrom')} {deal.price}</p>
                <button onClick={() => setSelectedDeal(deal)} className="mt-auto w-full bg-white text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition">
                  📖 {t('readMore')}
                </button>
              </div>
            ))}
          </div>


          {selectedDeal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className={`${selectedDeal.color} rounded-2xl shadow-2xl p-8 max-w-2xl w-full text-white`}>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-3xl font-bold">{t(selectedDeal.titleKey)}</h2>
                    <p className="text-lg opacity-90 mt-2">📍 {t(selectedDeal.destinationKey)}</p>
                  </div>
                  <button onClick={() => setSelectedDeal(null)} className="text-2xl font-bold hover:text-gray-300">✕</button>
                </div>

                <div className="bg-white p-6 rounded-xl mb-6 backdrop-blur-sm">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">✨ {t('packageDetails')}:</h3>
                  <p className="text-base leading-relaxed text-gray-800 font-semibold">{t(selectedDeal.detailsKey)}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                    <p className="text-sm opacity-75">Regular Price</p>
                    <p className="text-2xl font-bold">Price</p>
                  </div>
                  <div className="bg-white bg-opacity-30 p-4 rounded-lg">
                    <p className="text-sm opacity-75">Your Discount</p>
                    <p className="text-2xl font-bold">{selectedDeal.discount} {t('dealOff')}!</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setSelectedDeal(null)} className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-300 transition">
                    {t('close')}
                  </button>
                  <button onClick={() => alert(t('bookingComingSoon'))} className="flex-1 bg-yellow-400 text-gray-900 py-3 rounded-lg font-bold hover:bg-yellow-500 transition">
                    🎫 {t('bookNow')}
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>


        <section id="destinations" className="mb-12 animate-fade-in-up">
          <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600">{t('destinationsTitle')}</h2>
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {destinations.map((dest, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
                      <img
                        src={dest.image}
                        alt={t(dest.key)}
                        className="w-full h-96 object-cover"
                      />
                      <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50">
                        <h3 className="text-2xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">{t(dest.key)}</h3>
                        <p className="text-gray-700 leading-relaxed mb-4">{t(`${dest.key}Desc`)}</p>
                        <button onClick={() => setSelectedDestination(dest)} className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition">
                          📖 {t('readMore')}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-full p-3 shadow-lg transition-all hover:shadow-xl"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-full p-3 shadow-lg transition-all hover:shadow-xl"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <div className="flex justify-center mt-6 space-x-2">
              {destinations.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`transition-all ${index === currentSlide ? 'bg-gradient-to-r from-blue-600 to-purple-600 w-8 h-3' : 'bg-gray-300 w-3 h-3'} rounded-full`}
                />
              ))}
            </div>
          </div>


          {selectedDestination && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl w-full">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">{t(selectedDestination.key)}</h2>
                    <p className="text-lg text-gray-600 mt-2">🌍 {t('destinationsTitle')}</p>
                  </div>
                  <button onClick={() => setSelectedDestination(null)} className="text-3xl font-bold text-gray-400 hover:text-gray-600">✕</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <img
                      src={selectedDestination.image}
                      alt={t(selectedDestination.key)}
                      className="w-full h-64 object-cover rounded-xl shadow-lg"
                    />
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl">
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">✨ {t('aboutDestination')} {t(selectedDestination.key)}:</h3>
                    <p className="text-gray-700 leading-relaxed text-lg">{t(`${selectedDestination.key}Desc`)}</p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl mb-6">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">🎯 {t('whyVisit')} {t(selectedDestination.key)}?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-3xl mb-2">🏛️</div>
                      <p className="text-sm text-gray-600">{t(`${selectedDestination.key}Why1`)}</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl mb-2">🏔️</div>
                      <p className="text-sm text-gray-600">{t(`${selectedDestination.key}Why2`)}</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl mb-2">🍽️</div>
                      <p className="text-sm text-gray-600">{t(`${selectedDestination.key}Why3`)}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setSelectedDestination(null)} className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-300 transition">
                    {t('close')}
                  </button>
                  <button onClick={() => alert(t('tripPlanningComingSoon'))} className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-bold hover:from-blue-700 hover:to-purple-700 transition">
                    ✈️ {t('planYourTrip')}
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>


        <section id="geolocation" className="mb-12 animate-fade-in-up">
          <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">{t('geolocationTitle')}</h2>
          <div className="bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 p-8 rounded-2xl shadow-lg border-l-4 border-orange-500">
            <p className="text-gray-700 mb-6 text-lg leading-relaxed">
              {t('geolocationText')}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-orange-100 to-yellow-100 p-6 rounded-xl">
                <h3 className="text-lg font-bold mb-3 text-orange-700">📍 {t('headquarters')}</h3>
                <p className="text-orange-900">{t('address')}</p>
                <p className="text-orange-900">{t('phone')}</p>
                <p className="text-orange-900">{t('email')}</p>
              </div>
              <div className="bg-gradient-to-br from-red-100 to-pink-100 p-6 rounded-xl">
                <h3 className="text-lg font-bold mb-3 text-red-700">🗺️ {t('geolocationServices')}</h3>
                <p className="text-red-900">
                  {t('geolocationServicesText')}
                </p>
              </div>
            </div>
          </div>
        </section>


        <section id="tickets" className="mb-12 animate-fade-in-up">
          <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">{t('ticketsTitle')}</h2>
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-8 rounded-2xl shadow-lg border-l-4 border-pink-500">
            <p className="text-gray-700 mb-6 text-lg">
              {t('ticketsText')}
            </p>
            <form className="space-y-4">
              <div>
                <label htmlFor="destination" className="block text-sm font-bold text-gray-700">{t('destinationLabel')}</label>
                <select id="destination" className="mt-1 block w-full px-3 py-3 border-2 border-pink-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500 bg-white font-semibold">
                  <option>{t('selectDestination')}</option>
                  <option>{t('russia')}</option>
                  <option>{t('kazakhstan')}</option>
                  <option>{t('turkey')}</option>
                  <option>{t('uae')}</option>
                  <option>{t('thailand')}</option>
                  <option>{t('malaysia')}</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="departure-date" className="block text-sm font-bold text-gray-700">{t('departureDate')}</label>
                  <input type="date" id="departure-date" className="mt-1 block w-full px-3 py-3 border-2 border-pink-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500" />
                </div>
                <div>
                  <label htmlFor="return-date" className="block text-sm font-bold text-gray-700">{t('returnDate')}</label>
                  <input type="date" id="return-date" className="mt-1 block w-full px-3 py-3 border-2 border-pink-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500" />
                </div>
                <div>
                  <label htmlFor="passengers" className="block text-sm font-bold text-gray-700">{t('passengers')}</label>
                  <input type="number" id="passengers" min="1" className="mt-1 block w-full px-3 py-3 border-2 border-pink-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500" />
                </div>
              </div>
              <button type="submit" onClick={(e) => { e.preventDefault(); alert(t('flightSearchComingSoon')); }} className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                ✈️ {t('searchFlights')}
              </button>
            </form>
          </div>
        </section>


        <section id="more-info" className="mb-12 animate-fade-in-up">
          <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">{t('moreInfoTitle')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-2xl shadow-lg border-l-4 border-indigo-500 hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">✈️ {t('travelTips')}</h3>
              <ul className="text-gray-700 space-y-2 text-lg">
                <li>💡 {t('tip1')}</li>
                <li>🎒 {t('tip2')}</li>
                <li>🗣️ {t('tip3')}</li>
                <li>🛡️ {t('tip4')}</li>
                <li>🙏 {t('tip5')}</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl shadow-lg border-l-4 border-green-500 hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">🎯 {t('servicesTitle')}</h3>
              <ul className="text-gray-700 space-y-2 text-lg">
                <li>🎫 {t('service1')}</li>
                <li>🏨 {t('service2')}</li>
                <li>🗺️ {t('service3')}</li>
                <li>📝 {t('service4')}</li>
                <li>🏥 {t('service5')}</li>
                <li>📞 {t('service6')}</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <section className="bg-gradient-to-r from-purple-100 via-pink-100 to-red-100 py-12 animate-fade-in-up">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">{t('websiteEnhancementsTitle')}</h2>
          <p className="text-gray-700 text-lg leading-relaxed max-w-4xl mx-auto">
            {t('websiteEnhancementsText')}
          </p>
        </div>
      </section>

      <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-12 shadow-2xl animate-slide-in-left">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-6 rounded-xl shadow-lg animate-slide-in-left">
              <h3 className="text-2xl font-bold mb-2">{t('footerTitle')}</h3>
              <p className="text-gray-100">{t('footerSubtitle')}</p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-red-600 p-6 rounded-xl shadow-lg animate-fade-in-up">
              <h3 className="text-2xl font-bold mb-2">📞 {t('contactUs')}</h3>
              <p className="text-gray-100">{t('phone')}</p>
              <p className="text-gray-100">{t('email')}</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-teal-600 p-6 rounded-xl shadow-lg animate-slide-in-right">
              <h3 className="text-2xl font-bold mb-2">📱 {t('followUs')}</h3>
              <p className="text-gray-100 mb-4">{t('followText')}</p>
              <div className="flex space-x-4">
                <a href="https://instagram.com/globustrip" target="_blank" rel="noopener noreferrer" className="text-white hover:text-pink-300 transition-colors transform hover:scale-110">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.162c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a href="https://t.me/globustrip" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-300 transition-colors transform hover:scale-110">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                </a>
                <a href="https://tiktok.com/@globustrip" target="_blank" rel="noopener noreferrer" className="text-white hover:text-pink-300 transition-colors transform hover:scale-110">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-700 text-center">
            <p className="text-gray-400 font-semibold">{t('copyright')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;