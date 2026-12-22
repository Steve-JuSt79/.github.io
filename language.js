const translations = {
  de: {
    indexTitle: "Informationen zur App",
    navigationLabel: "App-Informationen",
    privacyTitle: "Datenschutzerklärung",
    privacyDescription: "Informationen zur Datenverarbeitung",
    supportTitle: "Support",
    supportDescription: "Hilfe und Kontakt",
    back: "Zurück zur Übersicht",
    privacyPageTitle: "Datenschutzerklärung",
    lastUpdated: "Letzte Aktualisierung",
    monthDecember: "Dezember",
    controllerTitle: "Verantwortlicher",
    controllerName: "Bücherregal zum verwalten der eigenen Bibliothek",
    emailLabel: "E-Mail",
    dataTitle: "Welche Daten verarbeitet die App?",
    dataText: "Die App bookShelf erhebt, speichert oder übermittelt keine personenbezogenen Daten.",
    localTitle: "Lokale Daten",
    localText: "Vom Nutzer erfasste Bibliotheksdaten werden ausschließlich in der App auf dem jeweiligen Gerät verarbeitet und gespeichert. Die App überträgt diese Daten nicht an den Verantwortlichen oder Dritte.",
    analyticsTitle: "Analyse und Werbung",
    analyticsText: "bookShelf verwendet keine Analyse- oder Werbedienste und setzt keine Werbetracker ein.",
    sharingTitle: "Weitergabe von Daten",
    sharingText: "Es findet keine Weitergabe personenbezogener Daten an Dritte statt.",
    systemTitle: "Externes Verhalten und Systemdienste",
    systemText: "Sofern die App Systemdienste des Apple-Betriebssystems verwendet, gelten zusätzlich deren Datenschutzeinstellungen und die Datenschutzrichtlinien von Apple. Für die Verarbeitung durch Apple ist Apple verantwortlich.",
    deletionTitle: "Deaktivierung oder Löschung",
    deletionText: "Durch das Löschen der App werden die in der App lokal gespeicherten Daten vom Gerät entfernt.",
    contactTitle: "Kontaktdaten bei Datenschutzfragen",
    contactText: "Bei Fragen zum Datenschutz wenden Sie sich bitte an",
    supportPageTitle: "Support",
    supportIntro: "Bei Fragen, Problemen oder Verbesserungsvorschlägen hilft das Support-Team gerne weiter.",
    contactSectionTitle: "Kontakt",
    emailSupport: "E-Mail an den Support",
    supportMailSubject: "Support%20bookShelf",
    messagePrompt: "Bitte nennen Sie in Ihrer Nachricht:",
    supportListOne: "eine kurze Beschreibung des Problems oder der Frage",
    supportListTwo: "Ihre Geräte- und iOS-Version",
    supportListThree: "gegebenenfalls Schritte, mit denen das Problem reproduziert werden kann",
    faqTitle: "Häufige Fragen",
    faqStorageTitle: "Wo werden meine Bibliotheksdaten gespeichert?",
    faqStorageText: "Die Daten werden lokal in der App auf Ihrem Gerät gespeichert. Sie werden nicht an den Entwickler oder Dritte übertragen.",
    faqDeleteTitle: "Wie kann ich meine Daten löschen?",
    faqDeleteText: "Sie können Daten in der App löschen oder die App vom Gerät entfernen. Beim Entfernen der App werden die lokal gespeicherten App-Daten gelöscht.",
    faqSupportTitle: "Welche Informationen werden bei einer Support-Anfrage verarbeitet?",
    faqSupportText: "Über einen Kontakt per E-Mail erhalten wir die Informationen, die Sie in der Nachricht bereitstellen. Diese werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet.",
    privacySectionTitle: "Datenschutz",
    privacyMoreText: "Weitere Informationen finden Sie in der"
  },
  en: {
    indexTitle: "App information",
    navigationLabel: "App information",
    privacyTitle: "Privacy Policy",
    privacyDescription: "Information about data processing",
    supportTitle: "Support",
    supportDescription: "Help and contact",
    back: "Back to overview",
    privacyPageTitle: "Privacy Policy",
    lastUpdated: "Last updated",
    monthDecember: "December",
    controllerTitle: "Data controller",
    controllerName: "Bücherregal zum verwalten der eigenen Bibliothek",
    emailLabel: "Email",
    dataTitle: "What data does the app process?",
    dataText: "The bookShelf app does not collect, store, or transmit any personal data.",
    localTitle: "Local data",
    localText: "Library data entered by the user is processed and stored only within the app on the respective device. The app does not transmit this data to the data controller or third parties.",
    analyticsTitle: "Analytics and advertising",
    analyticsText: "bookShelf does not use analytics or advertising services and does not use advertising trackers.",
    sharingTitle: "Data sharing",
    sharingText: "No personal data is shared with third parties.",
    systemTitle: "External behavior and system services",
    systemText: "If the app uses Apple operating system services, Apple's privacy settings and privacy policies apply to those services. Apple is responsible for processing performed by Apple.",
    deletionTitle: "Disabling or deletion",
    deletionText: "Deleting the app removes any app data stored locally on the device.",
    contactTitle: "Privacy contact",
    contactText: "If you have any questions about privacy, please contact",
    supportPageTitle: "Support",
    supportIntro: "If you have questions, problems, or suggestions for improvement, our support team is happy to help.",
    contactSectionTitle: "Contact",
    emailSupport: "Email support",
    supportMailSubject: "Support%20bookShelf",
    messagePrompt: "Please include the following in your message:",
    supportListOne: "a short description of the problem or question",
    supportListTwo: "your device model and iOS version",
    supportListThree: "steps to reproduce the problem, if applicable",
    faqTitle: "Frequently asked questions",
    faqStorageTitle: "Where is my library data stored?",
    faqStorageText: "The data is stored locally within the app on your device. It is not transmitted to the developer or third parties.",
    faqDeleteTitle: "How can I delete my data?",
    faqDeleteText: "You can delete data within the app or remove the app from your device. Removing the app deletes the app data stored locally.",
    faqSupportTitle: "What information is processed for a support request?",
    faqSupportText: "When you contact us by email, we receive the information you provide in the message. It is used only to handle your request.",
    privacySectionTitle: "Privacy",
    privacyMoreText: "More information is available in our"
  }
};

function setLanguage(language) {
  const selected = translations[language] ? language : "de";
  document.documentElement.lang = selected;
  const page = document.body.dataset.page;
  if (page === "privacy") {
    document.title = `${selected === "de" ? "Datenschutzerklärung" : "Privacy Policy"} – bookShelf`;
  } else if (page === "support") {
    document.title = `Support – bookShelf`;
  } else {
    document.title = selected === "de" ? "bookShelf – Informationen" : "bookShelf – App Information";
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[selected][key]) {
      element.textContent = translations[selected][key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    if (translations[selected][key]) {
      element.setAttribute("aria-label", translations[selected][key]);
    }
  });

  document.querySelectorAll("[data-i18n-href]").forEach((element) => {
    const key = element.dataset.i18nHref;
    if (translations[selected][key]) {
      element.href = `mailto:steffen.ei@icloud.com?subject=${translations[selected][key]}`;
    }
  });

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === selected));
  });

  localStorage.setItem("bookshelf-language", selected);
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

setLanguage(localStorage.getItem("bookshelf-language") || "de");
