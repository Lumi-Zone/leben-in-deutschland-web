// Generated from the DTZ app repo (marketing/app-store/custom-product-pages) by a one-off
// import script. Screenshots live in public/dtz/screens/<page>/<locale>/0N.webp.
// Each Custom Product Page opens the App Store listing with screenshots that match one
// search intent, so every DTZ page links to the page that fits its topic.

export type DtzProductPage = 'brief' | 'sprechen' | 'modelltest' | 'integration';
export type DtzStoreLocale = 'ar-SA' | 'de-DE' | 'en-GB' | 'ru' | 'tr' | 'uk';

export interface DtzProductPageCopy {
  /** Promotional text from App Store Connect for this page and locale. */
  promo: string;
  /** Captions printed on the first screenshots, used as alt text. */
  headlines: string[];
}

export const DTZ_PRODUCT_PAGES: Record<DtzProductPage, { ppid: string; locales: Record<DtzStoreLocale, DtzProductPageCopy> }> = {
  "brief": {
    "ppid": "db3a0273-5cc7-479f-a18f-32746dbbe9ce",
    "locales": {
      "ar-SA": {
        "promo": "صوّر رسالتك المكتوبة بخط اليد واحصل فورًا على تقييم B1/A2 حسب معايير DTZ الرسمية الأربعة. كل خطأ يُصحَّح ويُشرح بالعربية مع نسخة محسّنة. التقييم الأول مجاني.",
        "headlines": [
          "رسالتك بخط اليد؟ صوّرها وقيّمها فورًا",
          "تقييم دقيق حسب معايير DTZ الأربعة",
          "كل خطأ مُصحَّح ومشروح بالعربية"
        ]
      },
      "de-DE": {
        "promo": "Handgeschriebenen Brief fotografieren und sofort nach den 4 offiziellen DTZ-Kriterien bewerten lassen. Jeder Fehler markiert & erklärt. Erste Brief-Bewertung kostenlos.",
        "headlines": [
          "Handgeschrieben? Einfach fotografieren",
          "Bewertet nach den 4 DTZ-Kriterien",
          "Jeder Fehler erklärt und korrigiert"
        ]
      },
      "en-GB": {
        "promo": "Snap a photo of your handwritten DTZ letter and get scored on the 4 official criteria in seconds. Every mistake corrected and explained in English. First letter free.",
        "headlines": [
          "Handwritten letter? Just take a photo",
          "Scored on the 4 DTZ criteria",
          "Every mistake explained in English"
        ]
      },
      "ru": {
        "promo": "Сфотографируй рукописное письмо DTZ и сразу получи оценку B1/A2 по 4 официальным критериям. Каждая ошибка исправлена и объяснена на русском. Первая оценка бесплатно.",
        "headlines": [
          "Рукописное письмо? Просто сфотографируй",
          "Оценка B1 по 4 критериям DTZ",
          "Каждая ошибка объяснена на русском"
        ]
      },
      "tr": {
        "promo": "Kağıda yazdığın DTZ mektubunun fotoğrafını çek, resmi 4 kritere göre anında B1/A2 puanını öğren. Her hatan Türkçe açıklansın ve düzeltilsin. İlk mektup puanı ücretsiz.",
        "headlines": [
          "El yazısı mektubunu çek, anında puanlat",
          "Resmi 4 DTZ kriteriyle A2 / B1 puanı",
          "Her hatan Türkçe açıklanır ve düzeltilir"
        ]
      },
      "uk": {
        "promo": "Сфотографуй рукописний лист DTZ і миттєво отримай оцінку B1/A2 за 4 офіційними критеріями. Кожна помилка виправлена й пояснена українською. Перший лист безкоштовно.",
        "headlines": [
          "Рукописний лист? Просто сфотографуй",
          "Оцінка B1 за 4 критеріями DTZ",
          "Кожна помилка пояснена українською"
        ]
      }
    }
  },
  "sprechen": {
    "ppid": "ab030ce8-60b9-4f3d-91f9-74d0771d2fc6",
    "locales": {
      "ar-SA": {
        "promo": "المحادثة بمستوى B1 إلزامية للنجاح! تدرّب على الأجزاء الثلاثة ووصف الصورة مع ممتحنة ذكية تتفاعل معك، واحصل على تقييم النطق والطلاقة بالعربية. التجربة الأولى مجانية.",
        "headlines": [
          "امتحان المحادثة مع ممتحنة ذكية",
          "تقييم النطق والطلاقة للأجزاء 1 و2 و3",
          "رسالتك أيضًا تُقيَّم لمستوى B1 أو A2"
        ]
      },
      "de-DE": {
        "promo": "Für B1 ist Sprechen Pflicht: Übe Teil 1, Bild beschreiben und Gemeinsam planen mit der AI-Prüferin. Mit Aussprache- und Flüssigkeits-Note. Erster Test kostenlos.",
        "headlines": [
          "Mündliche Prüfung mit der AI-Prüferin",
          "Aussprache & Punkte für Teil 1, 2 und 3",
          "Auch dein Brief: bewertet wie im DTZ"
        ]
      },
      "en-GB": {
        "promo": "B1 speaking is mandatory: practise all 3 DTZ oral parts with an interactive AI examiner. Get pronunciation, fluency and grammar feedback in English. First score free.",
        "headlines": [
          "Oral exam dialog with an AI examiner",
          "Pronunciation & B1 score for Parts 1–3",
          "Your DTZ letter scored for B1 too"
        ]
      },
      "ru": {
        "promo": "Для сертификата B1 устная часть на B1 обязательна! Тренируй все 3 части и описание фото с AI-экзаменатором, получай оценку произношения и разбор на русском.",
        "headlines": [
          "Устный экзамен DTZ с AI-экзаменатором",
          "Оценка произношения за части 1, 2 и 3",
          "И твоё письмо оценит AI по критериям DTZ"
        ]
      },
      "tr": {
        "promo": "B1 sertifikası için Sprechen B1 zorunlu! Kendini tanıtma, resim anlatma ve plan yapmayı AI sınav görevlisiyle çalış; telaffuz puanı ve Türkçe geri bildirim al.",
        "headlines": [
          "AI sınav görevlisiyle canlı Sprechen sınavı",
          "Teil 1–3 için telaffuz ve akıcılık puanı",
          "Mektubun da 4 resmi kriterle puanlanır"
        ]
      },
      "uk": {
        "promo": "Для сертифіката B1 говоріння B1 обов’язкове! Тренуй усі 3 частини й опис фото з AI-екзаменатором, отримуй оцінку вимови та розбір українською. Перший тест безкоштовно.",
        "headlines": [
          "Усний іспит DTZ з AI-екзаменатором",
          "Оцінка вимови й бали за частини 1, 2 і 3",
          "І твій лист оцінить AI за критеріями DTZ"
        ]
      }
    }
  },
  "modelltest": {
    "ppid": "3e60b840-daaa-4348-8ebe-01493f0f44bf",
    "locales": {
      "ar-SA": {
        "promo": "10 نماذج امتحانات DTZ كاملة (استماع، قراءة، كتابة، محادثة) بنفس شكل الامتحان الحقيقي مع النصوص الصوتية وتقييم الذكاء الاصطناعي. النموذج الأول مجاني بدون حساب.",
        "headlines": [
          "10 امتحانات تجريبية كاملة لامتحان DTZ",
          "الاستماع والقراءة مع النص والحلول",
          "ومعلّم ذكاء اصطناعي للرسالة والمحادثة"
        ]
      },
      "de-DE": {
        "promo": "10 komplette DTZ-Modelltests (Hören, Lesen, Schreiben, Sprechen) im echten Prüfungsformat – mit Transkripten, Erklärungen und AI-Bewertung. Modelltest 1 kostenlos.",
        "headlines": [
          "10 DTZ-Modelltests im Prüfungsformat",
          "Hören & Lesen mit Transkript & Lösung",
          "Plus AI-Lehrer für Brief und Sprechen"
        ]
      },
      "en-GB": {
        "promo": "10 full DTZ mock tests (listening, reading, writing and speaking) with transcripts, step-by-step explanations and AI scoring. Try Mock Test 1 free, no account needed.",
        "headlines": [
          "10 full mock exams for DTZ A2–B1",
          "Listening & reading with transcripts",
          "Plus AI grading for writing & speaking"
        ]
      },
      "ru": {
        "promo": "10 полных пробных тестов DTZ (аудирование, чтение, письмо и устная часть) в формате экзамена с транскриптами и AI-оценкой. Первый пробный тест бесплатно без аккаунта.",
        "headlines": [
          "10 полных тестов в формате экзамена DTZ",
          "Hören и Lesen с транскриптом и разбором",
          "Плюс AI-учитель для письма и устной части"
        ]
      },
      "tr": {
        "promo": "Gerçek sınav formatında 10 tam DTZ deneme sınavı: Hören, Lesen, Schreiben ve Sprechen. Transkriptler, Türkçe soru açıklamaları ve AI puanlama. 1. deneme sınavı ücretsiz.",
        "headlines": [
          "Sınav formatında 10 tam DTZ denemesi",
          "Transkriptli Hören & Lesen ve Türkçe çözümler",
          "Artı: Mektup ve konuşma için AI öğretmen"
        ]
      },
      "uk": {
        "promo": "10 повних пробних тестів DTZ (аудіювання, читання, лист і говоріння) у форматі реального іспиту з транскриптами та AI-оцінкою. Перший пробний тест безкоштовний.",
        "headlines": [
          "10 повних тестів у форматі іспиту DTZ",
          "Hören і Lesen із транскриптом і розбором",
          "Плюс AI-вчитель для листа й говоріння"
        ]
      }
    }
  },
  "integration": {
    "ppid": "06c001a6-0d09-40f2-97c1-c0325b2115b6",
    "locales": {
      "ar-SA": {
        "promo": "تستعد لكورس الاندماج أو شهادة B1 للجنسية الألمانية؟ خطة يومية، 10 امتحانات DTZ، تصوير الرسالة وممتحنة محادثة ذكية — مع شرح كامل بالعربية. ابدأ مجانًا بدون حساب.",
        "headlines": [
          "طريقك الواضح لشهادة B1 وكورس الاندماج",
          "كل خطأ مُصحَّح ومشروح بالعربية",
          "امتحان المحادثة مع ممتحنة ذكية"
        ]
      },
      "de-DE": {
        "promo": "Dein Begleiter im Integrationskurs bis zum B1-Zertifikat für Einbürgerung & Beruf: Tagesplan, 10 DTZ-Modelltests, Brief-Foto & AI-Prüfer. Erklärungen in 11 Sprachen.",
        "headlines": [
          "Sicher zum B1 im Integrationskurs",
          "Jeder Fehler erklärt und korrigiert",
          "Mündliche Prüfung mit der AI-Prüferin"
        ]
      },
      "en-GB": {
        "promo": "Preparing for your Integrationskurs or German citizenship B1 certificate? Daily study plan, 10 DTZ mock tests, letter photo & AI speaking examiner – explained in English.",
        "headlines": [
          "Your clear path to the B1 certificate",
          "Every mistake explained in English",
          "Oral exam dialog with an AI examiner"
        ]
      },
      "ru": {
        "promo": "Готовишься к DTZ на интеграционном курсе или для гражданства Германии? План до B1, 10 тестов, проверка письма по фото и устный AI-экзаменатор — всё с разбором на русском.",
        "headlines": [
          "Твой путь к B1 на интеграционном курсе",
          "Каждая ошибка объяснена на русском",
          "Устный экзамен DTZ с AI-экзаменатором"
        ]
      },
      "tr": {
        "promo": "Entegrasyon kursu veya vatandaşlık için B1 belgesi mi lazım? Günlük çalışma planı, 10 DTZ denemesi, mektup fotoğrafı ve AI konuşma hocası – tamamı Türkçe açıklamalı.",
        "headlines": [
          "Entegrasyon kursu ve vatandaşlık için B1",
          "Her hatan Türkçe açıklanır ve düzeltilir",
          "AI sınav görevlisiyle canlı Sprechen sınavı"
        ]
      },
      "uk": {
        "promo": "Готуєшся до DTZ на інтеграційному курсі чи для громадянства Німеччини? Щоденний план до B1, 10 тестів, перевірка листа за фото й AI-екзаменатор — українською мовою.",
        "headlines": [
          "Твій шлях до B1 на інтеграційному курсі",
          "Кожна помилка пояснена українською",
          "Усний іспит DTZ з AI-екзаменатором"
        ]
      }
    }
  }
};

/** Website language to App Store screenshot locale (Persian has none, so English). */
export const DTZ_STORE_LOCALE: Record<string, DtzStoreLocale> = {"de": "de-DE", "en": "en-GB", "tr": "tr", "ar": "ar-SA", "ua": "uk", "ru": "ru", "fa": "en-GB"};

export const DTZ_SCREEN_COUNT = 3;
export const DTZ_SCREEN_SIZE = { width: 440, height: 956 };
