/* HealthKeep — translations (EN / RU / KZ).
   The screens are written in English. After every render the app walks the visible text
   and swaps each phrase for its Russian or Kazakh version: whole phrases from the
   dictionary first, then patterns for text with numbers, dates and names. */

(() => {
  "use strict";

  // [English, Russian, Kazakh]
  const PHRASES = [
    // sign in
    ["Care on your schedule. Book a doctor at any of our 4 clinics in Almaty in under 2 minutes.", "Забота в удобное время. Запишитесь к врачу в любую из 4 клиник Алматы меньше чем за 2 минуты.", "Сізге ыңғайлы уақытта күтім. Алматыдағы 4 клиниканың кез келгеніне 2 минутқа жетпей дәрігерге жазылыңыз."],
    ["I am a", "Я", "Мен"],
    ["Role", "Роль", "Рөл"],
    ["Patient", "Пациент", "Науқас"],
    ["Doctor", "Врач", "Дәрігер"],
    ["Phone number", "Номер телефона", "Телефон нөмірі"],
    ["I agree to the processing of my personal data", "Я согласен на обработку персональных данных", "Дербес деректерімді өңдеуге келісемін"],
    ["Get SMS code", "Получить SMS-код", "SMS-код алу"],
    ["Look around without signing in", "Посмотреть без входа", "Кірмей-ақ қарау"],
    ["Enter 10 digits that start with 7, e.g. 701 234 56 78.", "Введите 10 цифр, начиная с 7, например 701 234 56 78.", "7-ден басталатын 10 цифр енгізіңіз, мысалы 701 234 56 78."],
    ["Please agree to the processing of personal data.", "Подтвердите согласие на обработку персональных данных.", "Дербес деректерді өңдеуге келісім беріңіз."],
    ["Enter the code", "Введите код", "Кодты енгізіңіз"],
    ["Step 2 of 2", "Шаг 2 из 2", "2-қадам / 2"],
    ["We sent a 4-digit code to", "Мы отправили 4-значный код на", "4 таңбалы кодты мына нөмірге жібердік:"],
    [". Demo code:", ". Демо-код:", ". Демо-код:"],
    ["SMS code", "SMS-код", "SMS-код"],
    ["Verify and sign in", "Подтвердить и войти", "Растау және кіру"],
    ["Send the code again", "Отправить код ещё раз", "Кодты қайта жіберу"],
    ["Enter all 4 digits.", "Введите все 4 цифры.", "4 цифрды толық енгізіңіз."],
    ["Wrong code. Check the SMS and try again.", "Неверный код. Проверьте SMS и попробуйте ещё раз.", "Код қате. SMS-ті тексеріп, қайталап көріңіз."],
    ["A new code was sent. Demo code: 1234", "Новый код отправлен. Демо-код: 1234", "Жаңа код жіберілді. Демо-код: 1234"],
    ["Language", "Язык", "Тіл"],

    // tabs and common
    ["Main navigation", "Главное меню", "Негізгі мәзір"],
    ["Home", "Главная", "Басты бет"],
    ["Bookings", "Записи", "Жазылулар"],
    ["Results", "Анализы", "Нәтижелер"],
    ["Profile", "Профиль", "Профиль"],
    ["Sessions", "Приёмы", "Қабылдаулар"],
    ["Schedule", "График", "Кесте"],
    ["Prices", "Цены", "Бағалар"],
    ["Back", "Назад", "Артқа"],
    ["Close", "Закрыть", "Жабу"],
    ["Notifications", "Уведомления", "Хабарламалар"],
    ["Continue", "Продолжить", "Жалғастыру"],
    ["Save", "Сохранить", "Сақтау"],
    ["Saved", "Сохранено", "Сақталды"],
    ["Cancel", "Отменить", "Болдырмау"],
    ["Later", "Позже", "Кейін"],
    ["Today", "Сегодня", "Бүгін"],
    ["Upcoming", "Предстоящие", "Алдағы"],
    ["Completed", "Завершён", "Аяқталды"],
    ["No-show", "Не пришёл", "Келмеді"],
    ["Cancelled", "Отменён", "Болдырылмады"],
    ["Past", "Прошедшие", "Өткен"],
    ["New", "Новое", "Жаңа"],
    ["Ready", "Готово", "Дайын"],
    ["Pending", "В работе", "Өңделуде"],
    ["processing", "в обработке", "өңделуде"],
    ["Free", "Свободно", "Бос"],
    ["Selected", "Выбрано", "Таңдалды"],
    ["Busy", "Занято", "Бос емес"],
    ["Day off", "Выходной", "Демалыс"],
    ["Off", "Выходной", "Демалыс"],
    ["Error", "Ошибка", "Қате"],
    ["Fully booked", "Нет мест", "Орын жоқ"],
    ["Coming in the next version", "Будет в следующей версии", "Келесі нұсқада болады"],

    // home
    ["Hello, Aliya", "Здравствуйте, Алия", "Сәлеметсіз бе, Әлия"],
    ["Hello, guest", "Здравствуйте, гость", "Сәлеметсіз бе, қонақ"],
    ["Good morning!", "Доброе утро!", "Қайырлы таң!"],
    ["Good afternoon!", "Добрый день!", "Қайырлы күн!"],
    ["Good evening!", "Добрый вечер!", "Қайырлы кеш!"],
    ["Search doctor, service or clinic", "Поиск врача, услуги или клиники", "Дәрігер, қызмет не клиника іздеу"],
    ["Upcoming visit", "Ближайший приём", "Алдағы қабылдау"],
    ["Book by service", "Запись по услуге", "Қызмет бойынша жазылу"],
    ["Our clinics", "Наши клиники", "Біздің клиникалар"],
    ["Book a visit", "Записаться", "Жазылу"],
    ["Nothing found. Try another word.", "Ничего не найдено. Попробуйте другое слово.", "Ештеңе табылмады. Басқа сөзбен көріңіз."],

    // booking
    ["Choose a clinic", "Выберите клинику", "Клиниканы таңдаңыз"],
    ["Branch", "Филиал", "Филиал"],
    ["All four clinics have the same prices. Pick the one closest to home or work.", "Цены во всех четырёх клиниках одинаковые. Выберите ближайшую к дому или работе.", "Төрт клиниканың бағасы бірдей. Үйге не жұмысқа жақынын таңдаңыз."],
    ["Choose a service", "Выберите услугу", "Қызметті таңдаңыз"],
    ["Consultations", "Консультации", "Кеңестер"],
    ["Diagnostics", "Диагностика", "Диагностика"],
    ["Lab tests", "Анализы", "Талдаулар"],
    ["Documents", "Документы", "Құжаттар"],
    ["Not available in this clinic", "Нет в этой клинике", "Бұл клиникада жоқ"],
    ["Choose a doctor", "Выберите врача", "Дәрігерді таңдаңыз"],
    ["Pick a time", "Выберите время", "Уақытты таңдаңыз"],
    ["Reschedule", "Перенести", "Ауыстыру"],
    ["Select date", "Дата", "Күні"],
    ["Selected date:", "Выбранная дата:", "Таңдалған күн:"],
    ["Available time", "Свободное время", "Бос уақыт"],
    ["Pick another date above.", "Выберите другую дату выше.", "Жоғарыдан басқа күнді таңдаңыз."],
    ["Choose a time slot", "Выберите время", "Уақытты таңдаңыз"],
    ["Move my visit", "Перенести приём", "Қабылдауды ауыстыру"],
    ["Previous month", "Предыдущий месяц", "Алдыңғы ай"],
    ["Next month", "Следующий месяц", "Келесі ай"],
    ["Check your booking", "Проверьте запись", "Жазылуды тексеріңіз"],
    ["Clinic", "Клиника", "Клиника"],
    ["Service", "Услуга", "Қызмет"],
    ["Date and time", "Дата и время", "Күні мен уақыты"],
    ["Price", "Цена", "Бағасы"],
    ["Who is it for?", "Для кого?", "Кім үшін?"],
    ["Who is it for", "Для кого", "Кім үшін"],
    ["Payment", "Оплата", "Төлем"],
    ["Pay now, get a receipt in the app", "Оплата сейчас, чек в приложении", "Қазір төлеу, чек қосымшада"],
    ["At the clinic", "В клинике", "Клиникада"],
    ["Kaspi QR or card at the reception", "Kaspi QR или картой на ресепшене", "Тіркеуде Kaspi QR не картамен"],
    ["Confirm booking", "Подтвердить запись", "Жазылуды растау"],
    ["Sign in to book", "Войдите, чтобы записаться", "Жазылу үшін кіріңіз"],
    ["It takes 30 seconds: phone number and an SMS code. Your choice will be kept.", "Это 30 секунд: номер телефона и SMS-код. Ваш выбор сохранится.", "Бар болғаны 30 секунд: телефон нөмірі мен SMS-код. Таңдауыңыз сақталады."],
    ["You're booked!", "Вы записаны!", "Сіз жазылдыңыз!"],
    ["We'll remind you 1 day and 2 hours before.", "Напомним за 1 день и за 2 часа.", "1 күн және 2 сағат бұрын еске саламыз."],
    ["When", "Когда", "Қашан"],
    ["Paid", "Оплачено", "Төленді"],
    ["Paid online", "Оплачено онлайн", "Онлайн төленді"],
    ["Go to my bookings", "Мои записи", "Менің жазылуларым"],
    ["Back to home", "На главную", "Басты бетке"],
    ["Skip breakfast — this ultrasound is done on an empty stomach.", "Не завтракайте — это УЗИ делают натощак.", "Таңғы ас ішпеңіз — бұл УДЗ аш қарынға жасалады."],
    ["Come in the morning, 8 hours after your last meal.", "Приходите утром, через 8 часов после еды.", "Таңертең, соңғы тамақтан 8 сағаттан кейін келіңіз."],
    ["Bring your child's vaccination record.", "Возьмите прививочный сертификат ребёнка.", "Баланың екпе төлқұжатын алып келіңіз."],
    ["The doctor calls you 30 minutes before arriving.", "Врач позвонит за 30 минут до приезда.", "Дәрігер келуден 30 минут бұрын қоңырау шалады."],
    ["You get a video link by SMS 10 minutes before the visit.", "Ссылку на видеозвонок пришлём по SMS за 10 минут до приёма.", "Бейнеқоңырау сілтемесі қабылдаудан 10 минут бұрын SMS арқылы келеді."],

    // bookings
    ["My bookings", "Мои записи", "Менің жазылуларым"],
    ["New booking", "Новая запись", "Жаңа жазылу"],
    ["Filter bookings", "Фильтр записей", "Жазылулар сүзгісі"],
    ["When you book a doctor, the visit appears here.", "Когда вы запишетесь к врачу, приём появится здесь.", "Дәрігерге жазылғанда, қабылдау осында шығады."],
    ["No upcoming visits", "Нет предстоящих приёмов", "Алдағы қабылдау жоқ"],
    ["No past visits", "Нет прошедших приёмов", "Өткен қабылдау жоқ"],
    ["View result", "Открыть результат", "Нәтижені ашу"],
    ["Book a follow-up", "Записаться повторно", "Қайта жазылу"],
    ["Cancel this visit?", "Отменить приём?", "Қабылдауды болдырмау керек пе?"],
    ["Cancel visit", "Отменить приём", "Қабылдауды болдырмау"],
    ["Keep it", "Оставить", "Қалдыру"],
    ["Visit cancelled. The slot is free again.", "Приём отменён. Время снова свободно.", "Қабылдау болдырылмады. Уақыт қайта бос."],

    // results
    ["Test results", "Результаты анализов", "Талдау нәтижелері"],
    ["No results yet", "Пока нет результатов", "Әзірге нәтиже жоқ"],
    ["Your doctor uploads results here after the visit.", "Врач загрузит результаты сюда после приёма.", "Дәрігер нәтижені қабылдаудан кейін осында жүктейді."],
    ["Test", "Показатель", "Көрсеткіш"],
    ["Value", "Значение", "Мәні"],
    ["Normal", "Норма", "Қалыпты"],
    ["Doctor's note", "Комментарий врача", "Дәрігердің пікірі"],
    ["No comment.", "Без комментария.", "Пікір жоқ."],
    ["PDF · signed by the clinic", "PDF · подписан клиникой", "PDF · клиника қол қойған"],
    ["Download", "Скачать", "Жүктеу"],
    ["Result saved to Files", "Результат сохранён в Файлы", "Нәтиже Файлдарға сақталды"],
    ["Haemoglobin", "Гемоглобин", "Гемоглобин"],
    ["WBC", "Лейкоциты", "Лейкоциттер"],
    ["Platelets", "Тромбоциты", "Тромбоциттер"],
    ["ESR", "СОЭ", "ЭТЖ"],
    ["All values are within the normal range except a slightly raised white blood cell count. Repeat in 2 weeks if symptoms continue.", "Все показатели в норме, кроме немного повышенных лейкоцитов. Если симптомы сохранятся, повторите через 2 недели.", "Лейкоциттердің сәл жоғарылауынан басқа барлық көрсеткіш қалыпты. Белгілер сақталса, 2 аптадан кейін қайталаңыз."],

    // profile
    ["Guest", "Гость", "Қонақ"],
    ["Sign in to book and see results", "Войдите, чтобы записываться и видеть анализы", "Жазылу және нәтижелерді көру үшін кіріңіз"],
    ["Family members", "Члены семьи", "Отбасы мүшелері"],
    ["+ Add", "+ Добавить", "+ Қосу"],
    ["Me", "Я", "Мен"],
    ["Settings", "Настройки", "Баптаулар"],
    ["Dark theme", "Тёмная тема", "Қараңғы тақырып"],
    ["Visit reminders", "Напоминания о приёме", "Қабылдау туралы еске салу"],
    ["1 day and 2 hours before", "За 1 день и за 2 часа", "1 күн және 2 сағат бұрын"],
    ["Payment cards", "Платёжные карты", "Төлем карталары"],
    ["Sign out", "Выйти", "Шығу"],
    ["Sign out?", "Выйти из аккаунта?", "Аккаунттан шығу керек пе?"],
    ["You will need an SMS code to sign in again.", "Чтобы войти снова, понадобится SMS-код.", "Қайта кіру үшін SMS-код қажет болады."],
    ["Sign in", "Войти", "Кіру"],
    ["HealthKeep v1.0 · UI/UX final project", "HealthKeep v1.0 · финальный проект UI/UX", "HealthKeep v1.0 · UI/UX қорытынды жобасы"],
    ["Add a family member", "Добавить члена семьи", "Отбасы мүшесін қосу"],
    ["Full name", "ФИО", "Аты-жөні"],
    ["e.g. Dana Nurlanova", "например, Дана Нурланова", "мысалы, Дана Нұрланова"],
    ["Relation", "Кем приходится", "Туыстығы"],
    ["Year of birth", "Год рождения", "Туған жылы"],
    ["Add to family", "Добавить в семью", "Отбасына қосу"],
    ["Enter the full name.", "Введите ФИО.", "Аты-жөнін енгізіңіз."],
    ["This person is already in your family list.", "Этот человек уже есть в списке семьи.", "Бұл адам отбасы тізімінде бар."],
    ["Their past visits stay in your history. You can add them again later.", "Прошлые приёмы останутся в истории. Позже можно добавить снова.", "Өткен қабылдаулар тарихта қалады. Кейін қайта қосуға болады."],
    ["Remove", "Удалить", "Жою"],
    ["Daughter", "Дочь", "Қызы"],
    ["Son", "Сын", "Ұлы"],
    ["Spouse", "Супруг(а)", "Жұбайы"],
    ["Parent", "Родитель", "Ата-анасы"],
    ["Other", "Другое", "Басқа"],
    ["Reminder", "Напоминание", "Еске салу"],
    ["Your visit is tomorrow. Tap Bookings to see details.", "Приём завтра. Подробности — во вкладке «Записи».", "Қабылдау ертең. Толығы «Жазылулар» бөлімінде."],
    ["Your blood test is ready", "Анализ крови готов", "Қан талдауы дайын"],
    ["Open Results to see the values", "Откройте «Анализы», чтобы увидеть показатели", "Көрсеткіштерді көру үшін «Нәтижелер» бөлімін ашыңыз"],

    // doctor
    // reviews and notifications
    ["Reviews", "Отзывы", "Пікірлер"],
    ["My reviews", "Мои отзывы", "Менің пікірлерім"],
    ["See reviews ›", "Отзывы ›", "Пікірлер ›"],
    ["Rate this visit", "Оценить приём", "Қабылдауды бағалау"],
    ["Your rating", "Ваша оценка", "Сіздің бағаңыз"],
    ["How was your visit?", "Как прошёл приём?", "Қабылдау қалай өтті?"],
    ["Rating", "Оценка", "Баға"],
    ["Your comment (optional)", "Комментарий (необязательно)", "Пікіріңіз (міндетті емес)"],
    ["e.g. The doctor explained everything clearly.", "например: врач всё понятно объяснил.", "мысалы: дәрігер бәрін түсінікті айтты."],
    ["Publish review", "Опубликовать отзыв", "Пікірді жариялау"],
    ["Thanks! Your review is published.", "Спасибо! Ваш отзыв опубликован.", "Рақмет! Пікіріңіз жарияланды."],
    ["No notifications", "Нет уведомлений", "Хабарлама жоқ"],
    ["Sign in to get visit reminders and results.", "Войдите, чтобы получать напоминания и результаты.", "Еске салу мен нәтижелерді алу үшін кіріңіз."],
    ["Very attentive doctor. She explained every result and what to do next.", "Очень внимательный врач. Объяснила каждый результат и что делать дальше.", "Өте мұқият дәрігер. Әр нәтижені және әрі қарай не істеу керегін түсіндірді."],
    ["Booked in the evening for the next morning. No queue, everything on time.", "Записалась вечером на следующее утро. Без очереди, всё вовремя.", "Кешке келесі таңға жазылдым. Кезексіз, бәрі уақытында."],
    ["Good consultation. Had to wait about 10 minutes, but the doctor was great.", "Хорошая консультация. Пришлось подождать около 10 минут, но врач отличный.", "Жақсы кеңес. 10 минуттай күттім, бірақ дәрігер керемет."],
    ["Clear, calm and friendly. I finally understood my blood test.", "Понятно, спокойно и доброжелательно. Наконец-то понял свой анализ крови.", "Түсінікті, сабырлы, мейірімді. Қан талдауымды ақыры түсіндім."],
    ["I booked for my mother from my phone. The doctor called us back with advice.", "Записала маму с телефона. Врач перезвонила с советами.", "Анамды телефоннан жаздым. Дәрігер кеңеспен қайта қоңырау шалды."],
    ["Quick visit between classes. The price was the same as in the app.", "Быстрый приём между парами. Цена была такой же, как в приложении.", "Сабақ арасында жылдам қабылдау. Баға қосымшадағыдай болды."],
    ["Professional and kind. The reminder the day before really helped.", "Профессионально и по-доброму. Напоминание накануне очень помогло.", "Кәсіби әрі мейірімді. Алдыңғы күнгі еске салу көп көмектесті."],
    ["The doctor sent the result to the app the same day. No second trip.", "Врач отправила результат в приложение в тот же день. Ехать второй раз не пришлось.", "Дәрігер нәтижені сол күні қосымшаға жіберді. Қайта бару керек болмады."],
    ["Everything was fine. I would like more evening slots.", "Всё хорошо. Хотелось бы больше вечерних слотов.", "Бәрі жақсы. Кешкі уақыт көбірек болса екен."],
    ["Best clinic experience in Almaty so far. Will book again.", "Лучший опыт клиники в Алматы. Запишусь ещё.", "Алматыдағы ең жақсы клиника тәжірибесі. Тағы жазыламын."],
    ["She listened carefully and did not rush. Highly recommend.", "Внимательно выслушала и не торопила. Очень рекомендую.", "Мұқият тыңдады, асықтырмады. Қатты ұсынамын."],
    ["Good doctor, clean clinic. Parking near Dostyk is hard.", "Хороший врач, чистая клиника. У Достыка сложно припарковаться.", "Жақсы дәрігер, таза клиника. Достық жанында көлік қою қиын."],
    ["Today's sessions", "Приёмы сегодня", "Бүгінгі қабылдаулар"],
    ["All patients", "Все пациенты", "Барлық науқастар"],
    ["All patients ›", "Все пациенты ›", "Барлық науқастар ›"],
    ["No patients this week", "На этой неделе пациентов нет", "Осы аптада науқас жоқ"],
    ["Earned, ₸", "Заработано, ₸", "Табыс, ₸"],
    ["No sessions yet", "Пока нет приёмов", "Әзірге қабылдау жоқ"],
    ["Free slots are open for booking in the app.", "Свободное время открыто для записи в приложении.", "Бос уақыт қосымшада жазылуға ашық."],
    ["Open schedule", "Открыть график", "Кестені ашу"],
    ["New · app", "Новая · приложение", "Жаңа · қосымша"],
    ["New booking from the app", "Новая запись из приложения", "Қосымшадан жаңа жазылу"],
    ["Your next session starts in 30 min", "Следующий приём через 30 минут", "Келесі қабылдау 30 минуттан кейін"],
    ["Check today's list", "Проверьте список на сегодня", "Бүгінгі тізімді тексеріңіз"],
    ["Status", "Статус", "Мәртебе"],
    ["Phone", "Телефон", "Телефон"],
    ["Visit outcome", "Итог приёма", "Қабылдау қорытындысы"],
    ["The patient came and was seen", "Пациент пришёл, приём проведён", "Науқас келіп, қабылданды"],
    ["The patient did not come", "Пациент не пришёл", "Науқас келмеді"],
    ["Still waiting", "Ещё ждём", "Әлі күтудеміз"],
    ["Keep the visit open", "Оставить приём открытым", "Қабылдауды ашық қалдыру"],
    ["Test result", "Результат анализа", "Талдау нәтижесі"],
    ["Title", "Название", "Атауы"],
    ["File (PDF or image)", "Файл (PDF или фото)", "Файл (PDF не сурет)"],
    ["Choose a file", "Выбрать файл", "Файлды таңдау"],
    ["Choose result file", "Выбрать файл результата", "Нәтиже файлын таңдау"],
    ["Comment for the patient", "Комментарий для пациента", "Науқасқа пікір"],
    ["e.g. All values are normal. Repeat in 6 months.", "например: Всё в норме. Повторить через 6 месяцев.", "мысалы: Бәрі қалыпты. 6 айдан кейін қайталаңыз."],
    ["Notify the patient by push and SMS", "Уведомить пациента push и SMS", "Науқасқа push және SMS жіберу"],
    ["Attach the result file or clear the comment.", "Прикрепите файл результата или очистите комментарий.", "Нәтиже файлын тіркеңіз не пікірді өшіріңіз."],
    ["Saved. The patient got the result.", "Сохранено. Пациент получил результат.", "Сақталды. Науқас нәтижені алды."],
    ["Saved with the result.", "Сохранено вместе с результатом.", "Нәтижемен бірге сақталды."],
    ["Visit saved", "Приём сохранён", "Қабылдау сақталды"],
    ["Working hours", "Рабочие часы", "Жұмыс уақыты"],
    ["Patients see free slots from this schedule", "Пациенты видят свободное время по этому графику", "Науқастар бос уақытты осы кесте бойынша көреді"],
    ["Working days", "Рабочие дни", "Жұмыс күндері"],
    ["Hours", "Часы", "Сағаттар"],
    ["Start", "Начало", "Басы"],
    ["End", "Конец", "Соңы"],
    ["The end time must be later than the start time.", "Время окончания должно быть позже начала.", "Аяқталу уақыты басталудан кеш болуы керек."],
    ["Lunch break 13:00–14:00", "Обед 13:00–14:00", "Түскі үзіліс 13:00–14:00"],
    ["Lunch break", "Обед", "Түскі үзіліс"],
    ["Slot length", "Длина слота", "Слот ұзақтығы"],
    ["Check the hours", "Проверьте часы", "Сағаттарды тексеріңіз"],
    ["Save schedule", "Сохранить график", "Кестені сақтау"],
    ["Schedule saved. Patients see the new slots.", "График сохранён. Пациенты видят новое время.", "Кесте сақталды. Науқастар жаңа уақытты көреді."],
    ["Services and prices", "Услуги и цены", "Қызметтер мен бағалар"],
    ["What patients see when they book you", "Что видят пациенты при записи к вам", "Науқастар сізге жазылғанда не көреді"],
    ["Type a new price and it is saved right away. Switch a service off to hide it from booking.", "Введите новую цену — она сохранится сразу. Выключите услугу, чтобы скрыть её из записи.", "Жаңа бағаны енгізіңіз — ол бірден сақталады. Жазылудан жасыру үшін қызметті өшіріңіз."],
    ["Visible to patients", "Видна пациентам", "Науқастарға көрінеді"],
    ["Hidden from booking", "Скрыта из записи", "Жазылудан жасырылған"],
    ["Duration", "Длительность", "Ұзақтығы"],
    ["Prices update in the patient app right away. Patients who already booked keep their price.", "Цены сразу меняются в приложении пациента. У тех, кто уже записался, цена не меняется.", "Бағалар науқас қосымшасында бірден өзгереді. Жазылып қойғандардың бағасы өзгермейді."],
    ["Price updated", "Цена обновлена", "Баға жаңартылды"],
    ["The minimum price is 1 000 ₸", "Минимальная цена — 1 000 ₸", "Ең төменгі баға — 1 000 ₸"],

    // services, specialities, places
    ["GP consultation", "Приём терапевта", "Терапевт қабылдауы"],
    ["Cardiologist consultation", "Консультация кардиолога", "Кардиолог кеңесі"],
    ["Paediatrician consultation", "Консультация педиатра", "Педиатр кеңесі"],
    ["Abdominal ultrasound", "УЗИ брюшной полости", "Іш қуысының УДЗ"],
    ["ECG", "ЭКГ", "ЭКГ"],
    ["Complete blood count", "Общий анализ крови", "Жалпы қан талдауы"],
    ["Repeat consultation", "Повторный приём", "Қайта қабылдау"],
    ["Home visit", "Вызов на дом", "Үйге шақыру"],
    ["Online consultation", "Онлайн-консультация", "Онлайн кеңес"],
    ["Blood pressure check", "Измерение давления", "Қан қысымын өлшеу"],
    ["Medical certificate", "Медицинская справка", "Медициналық анықтама"],
    ["Therapist", "Терапевт", "Терапевт"],
    ["GP", "Терапевт", "Терапевт"],
    ["Repeat", "Повторный приём", "Қайта қабылдау"],
    ["Online", "Онлайн", "Онлайн"],
    ["Book a doctor in four quick steps.", "Запишитесь к врачу за четыре шага.", "Дәрігерге төрт қадамда жазылыңыз."],
    ["Cardiologist", "Кардиолог", "Кардиолог"],
    ["Paediatrician", "Педиатр", "Педиатр"],
    ["Sonographer", "Врач УЗИ", "УДЗ дәрігері"],
    ["Lab nurse", "Медсестра лаборатории", "Зертхана мейірбикесі"],
    ["HealthKeep Dostyk, Abay", "HealthKeep Достык, Абай", "HealthKeep Достық, Абай"],
    ["Dostyk", "Достык", "Достық"],
    ["Abay", "Абай", "Абай"],
    ["Samal", "Самал", "Самал"],
    ["Tole Bi", "Толе би", "Төле би"],
    ["HealthKeep Dostyk", "HealthKeep Достык", "HealthKeep Достық"],
    ["HealthKeep Abay", "HealthKeep Абай", "HealthKeep Абай"],
    ["HealthKeep Samal", "HealthKeep Самал", "HealthKeep Самал"],
    ["HealthKeep Tole Bi", "HealthKeep Толе би", "HealthKeep Төле би"],
    ["52 Abay Ave, Almaly", "пр. Абая, 52, Алмалинский р-н", "Абай даңғ., 52, Алмалы ауд."],
    ["118 Dostyk Ave, Medeu", "пр. Достык, 118, Медеуский р-н", "Достық даңғ., 118, Медеу ауд."],
    ["33 Samal-2, Medeu", "мкр Самал-2, 33, Медеуский р-н", "Самал-2 ш/а, 33, Медеу ауд."],
    ["210 Tole Bi St, Auezov", "ул. Толе би, 210, Ауэзовский р-н", "Төле би к., 210, Әуезов ауд."]
  ];

  const DAYS = {
    EN: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    RU: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
    KZ: ["Жс", "Дс", "Сс", "Ср", "Бс", "Жм", "Сб"]
  };
  const DAYS_LONG = {
    EN: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    RU: ["воскресенье", "понедельник", "вторник", "среду", "четверг", "пятницу", "субботу"],
    KZ: ["жексенбі", "дүйсенбі", "сейсенбі", "сәрсенбі", "бейсенбі", "жұма", "сенбі"]
  };
  const DAYS_LONG_NOM = { RU: ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"], KZ: ["Жексенбі", "Дүйсенбі", "Сейсенбі", "Сәрсенбі", "Бейсенбі", "Жұма", "Сенбі"] };
  const CAL = { EN: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], RU: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"], KZ: ["Дс", "Сс", "Ср", "Бс", "Жм", "Сб", "Жс"] };
  const MON = {
    EN: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    RU: ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
    KZ: ["қаң", "ақп", "нау", "сәу", "мам", "мау", "шіл", "там", "қыр", "қаз", "қар", "жел"]
  };
  const MON_LONG = {
    EN: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    RU: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
    KZ: ["Қаңтар", "Ақпан", "Наурыз", "Сәуір", "Мамыр", "Маусым", "Шілде", "Тамыз", "Қыркүйек", "Қазан", "Қараша", "Желтоқсан"]
  };

  const dict = { RU: new Map(), KZ: new Map() };
  for (const [en, ru, kz] of PHRASES) { dict.RU.set(en, ru); dict.KZ.set(en, kz); }

  const D = DAYS.EN.join("|"), M = MON.EN.join("|"), DL = DAYS_LONG.EN.join("|"), ML = MON_LONG.EN.join("|");
  const day = (L, d) => DAYS[L][DAYS.EN.indexOf(d)];
  const mon = (L, m) => MON[L][MON.EN.indexOf(m)];
  const dayLong = (L, d) => DAYS_LONG[L][DAYS_LONG.EN.indexOf(d)];
  const dayLongNom = (L, d) => DAYS_LONG_NOM[L][DAYS_LONG.EN.indexOf(d)];
  const date = (L, d, n, m) => `${day(L, d)}, ${n} ${mon(L, m)}`;
  const plural = (n, one, few, many) => { n = Math.abs(n) % 100; const n1 = n % 10; if (n > 10 && n < 20) return many; if (n1 > 1 && n1 < 5) return few; if (n1 === 1) return one; return many; };

  // [regex, (lang, ...groups) => text]
  const PATTERNS = [
    [new RegExp(`^(${D}), (\\d+) (${M})$`), (L, d, n, m) => date(L, d, n, m)],
    [new RegExp(`^(\\d+) (${M})(, day off)?$`), (L, n, m, off) => `${n} ${mon(L, m)}${off ? (L === "RU" ? ", выходной" : ", демалыс") : ""}`],
    [new RegExp(`^(${DL}) (\\d+)(, day off)?$`), (L, d, n, off) => `${dayLongNom(L, d)}, ${n}${off ? (L === "RU" ? ", выходной" : ", демалыс") : ""}`],
    [new RegExp(`^(${D})$`), (L, d) => day(L, d)],
    [new RegExp(`^(${CAL.EN.join("|")})$`), (L, d) => CAL[L][CAL.EN.indexOf(d)]],
    [new RegExp(`^(${D}) (\\d\\d:\\d\\d)$`), (L, d, t) => `${day(L, d)} ${t}`],
    [/^(\d\d:\d\d), busy$/, (L, t) => `${t}, ${L === "RU" ? "занято" : "бос емес"}`],
    [/^(\d\d:\d\d)–(\d\d:\d\d) · lunch 13–14$/, (L, a, b) => `${a}–${b} · ${L === "RU" ? "обед 13–14" : "түскі ас 13–14"}`],
    [/^Digit (\d)$/, (L, n) => (L === "RU" ? `Цифра ${n}` : `${n}-цифр`)],
    [/^Today (\d\d:\d\d)$/, (L, t) => `${L === "RU" ? "Сегодня" : "Бүгін"} ${t}`],
    [new RegExp(`^(${ML}) (\\d{4})$`), (L, m, y) => `${MON_LONG[L][MON_LONG.EN.indexOf(m)]} ${y}`],
    [new RegExp(`^(${M}) (\\d{4}) ›$`), (L, m, y) => `${MON_LONG[L][MON.EN.indexOf(m)]} ${y} ›`],
    [/^Step (\d) of (\d)$/, (L, a, b) => (L === "RU" ? `Шаг ${a} из ${b}` : `${a}-қадам / ${b}`)],
    [/^(\d+) min$/, (L, n) => `${n} ${L === "RU" ? "мин" : "мин"}`],
    [/^(\d+) slots$/, (L, n) => (L === "RU" ? `${n} ${plural(n, "слот", "слота", "слотов")}` : `${n} слот`)],
    [/^(\d+) pts$/, (L, n) => (L === "RU" ? `${n} пац.` : `${n} науқ.`)],
    [/^(\d+) visits$/, (L, n) => (L === "RU" ? `${n} ${plural(n, "приём", "приёма", "приёмов")}` : `${n} қабылдау`)],
    [/^(\d+) reviews$/, (L, n) => (L === "RU" ? `${n} ${plural(n, "отзыв", "отзыва", "отзывов")}` : `${n} пікір`)],
    [/^(\d+) years$/, (L, n) => (L === "RU" ? `${n} ${plural(n, "год", "года", "лет")}` : `${n} жыл`)],
    [/^([\d.]+) km$/, (L, n) => `${n} км`],
    [/^(\d+) specialist\(s\)$/, (L, n) => (L === "RU" ? `${n} ${plural(n, "специалист", "специалиста", "специалистов")}` : `${n} маман`)],
    [/^(\d+) specialists? at (.+)$/, (L, n, c) => (L === "RU" ? `${n} ${plural(n, "специалист", "специалиста", "специалистов")} в ${tr(c, L)}` : `${tr(c, L)}: ${n} маман`)],
    [/^(\d+) patients this week$/, (L, n) => (L === "RU" ? `${n} ${plural(n, "пациент", "пациента", "пациентов")} на этой неделе` : `Осы аптада ${n} науқас`)],
    [/^Upcoming \((\d+)\)$/, (L, n) => `${tr("Upcoming", L)} (${n})`],
    [/^from (.+)$/, (L, p) => (L === "RU" ? `от ${p}` : `${p} бастап`)],
    [/^Show (.+)$/, (L, s) => (L === "RU" ? `Показывать «${tr(s, L)}»` : `«${tr(s, L)}» көрсету`)],
    [/^Remove (.+?)(\?)?$/, (L, n, q) => (L === "RU" ? `Удалить ${tr(n, L)}${q || ""}` : `${tr(n, L)} жою${q ? " керек пе?" : ""}`)],
    [/^For (.+)$/, (L, n) => (L === "RU" ? `Для: ${tr(n, L)}` : `${tr(n, L)} үшін`)],
    [/^Me — (.+)$/, (L, n) => `${tr("Me", L)} — ${tr(n, L)}`],
    [/^(Son|Daughter|Spouse|Parent), (\d+)$/, (L, r, n) => `${tr(r, L)}, ${n}`],
    [/^(.+) \((Son|Daughter|Spouse|Parent|Other)(, \d+)?\)$/, (L, n, r, a) => `${tr(n, L)} (${tr(r, L)}${a || ""})`],
    [/^No (upcoming|past) visits$/, (L, k) => tr(`No ${k} visits`, L)],
    [/^Results for “(.+)”$/, (L, q) => (L === "RU" ? `Результаты по запросу «${q}»` : `«${q}» бойынша нәтижелер`)],
    [/^(.+) is fully booked this day$/, (L, n) => (L === "RU" ? `У врача ${n} в этот день нет мест` : `${n} дәрігерде бұл күні орын жоқ`)],
    [new RegExp(`^See you on (${DL}) at (\\d\\d:\\d\\d)\\.$`), (L, d, t) => (L === "RU" ? `Ждём вас в ${dayLong(L, d)} в ${t}.` : `Сізді ${dayLong(L, d)} күні сағат ${t}-де күтеміз.`)],
    [new RegExp(`^You don't work on (${DL})s\\. Change it in Schedule\\.$`), (L, d) => (L === "RU" ? `В ${dayLong(L, d)} вы не работаете. Это можно изменить в «Графике».` : `Сіз ${dayLong(L, d)} күні жұмыс істемейсіз. Оны «Кесте» бөлімінде өзгертуге болады.`)],
    [/^(.+) works (.+)\. Grey crossed-out days are off\.$/, (L, n, days) => {
      const list = days.split(", ").map((d) => day(L, d)).join(", ");
      return L === "RU" ? `${n} работает: ${list}. Серые зачёркнутые дни — выходные.` : `${n} жұмыс күндері: ${list}. Сұр сызылған күндер — демалыс.`; }],
    [new RegExp(`^(.+), (${D}), (\\d+) (${M}) at (\\d\\d:\\d\\d)\\.( The money returns to your card in 1–3 days\\.)?$`), (L, n, d, num, m, t, money) =>
      `${n}, ${date(L, d, num, m)}, ${t}.${money ? (L === "RU" ? " Деньги вернутся на карту за 1–3 дня." : " Ақша картаға 1–3 күнде қайтады.") : ""}`],
    [new RegExp(`^Result “(.+)” was sent to the patient on (${D}), (\\d+) (${M})\\.$`), (L, r, d, n, m) =>
      (L === "RU" ? `Результат «${tr(r, L)}» отправлен пациенту ${date(L, d, n, m)}.` : `«${tr(r, L)}» нәтижесі науқасқа ${date(L, d, n, m)} жіберілді.`)],
    [new RegExp(`^Moved to (${D}), (\\d+) (${M}) at (\\d\\d:\\d\\d)$`), (L, d, n, m, t) => (L === "RU" ? `Перенесено на ${date(L, d, n, m)}, ${t}` : `${date(L, d, n, m)}, ${t} уақытына ауыстырылды`)],
    [/^(.+) added\. Choose them in “Who is it for\?”$/, (L, n) => (L === "RU" ? `${n} добавлен(а). Выберите в поле «Для кого?»` : `${n} қосылды. «Кім үшін?» өрісінде таңдаңыз`)],
    [/^(.+) removed$/, (L, n) => (L === "RU" ? `${tr(n, L)} удалён(а)` : `${tr(n, L)} жойылды`)],
    [/^(.+) booked (.+)$/, (L, n, s) => (L === "RU" ? `${tr(n, L)} записалась: ${tr(s, L)}` : `${tr(n, L)} жазылды: ${tr(s, L)}`)],
    [/^New review · (\d) stars$/, (L, n) => (L === "RU" ? `Новый отзыв · ${n} ★` : `Жаңа пікір · ${n} ★`)],
    [/^(\d) stars$/, (L, n) => (L === "RU" ? `${n} ${plural(Number(n), "звезда", "звезды", "звёзд")}` : `${n} жұлдыз`)],
    [/^Showing (\d+) of (\d+) reviews · demo$/, (L, a, b) => (L === "RU" ? `Показано ${a} из ${b} отзывов · демо` : `${b} пікірдің ${a}-і көрсетілді · демо`)],
    [/^([\d.]+) · (\d+) reviews$/, (L, a, b) => (L === "RU" ? `${a} · ${b} ${plural(Number(b), "отзыв", "отзыва", "отзывов")}` : `${a} · ${b} пікір`)],
    [/^(\d+) visits?$/, (L, n) => (L === "RU" ? `${n} ${plural(n, "приём", "приёма", "приёмов")}` : `${n} қабылдау`)]
  ];

  function tr(text, L) {
    if (L === "EN" || !dict[L]) return text;
    if (dict[L].has(text)) return dict[L].get(text);
    for (const [re, fn] of PATTERNS) { const m = text.match(re); if (m) return fn(L, ...m.slice(1)); }
    for (const sep of [" · ", " – "]) if (text.includes(sep)) return text.split(sep).map((p) => tr(p, L)).join(sep);
    const end = text.match(/^(.+?)([.:!?])$/); // phrase with a trailing mark that the dictionary has without it
    if (end && dict[L].has(end[1])) return dict[L].get(end[1]) + end[2];
    return text;
  }

  function translate(root, L) {
    if (L === "EN") return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = []; let n;
    while ((n = walker.nextNode())) nodes.push(n);
    for (const node of nodes) {
      const raw = node.nodeValue; const t = raw.trim();
      if (!t || !/[A-Za-z]/.test(t)) continue;
      const out = tr(t, L);
      if (out !== t) node.nodeValue = raw.replace(t, out);
    }
    root.querySelectorAll("[placeholder],[aria-label],[title]").forEach((el) => {
      for (const a of ["placeholder", "aria-label", "title"]) {
        const v = el.getAttribute(a);
        if (v && /[A-Za-z]/.test(v)) { const out = tr(v.trim(), L); if (out !== v) el.setAttribute(a, out); }
      }
    });
  }

  window.HKi18n = { translate, tr };
})();
