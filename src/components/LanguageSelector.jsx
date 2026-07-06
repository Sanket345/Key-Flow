function LanguageSelector({ selectedLanguage, setSelectedLanguage }) {
  const languages = [
    { name: "English", value: "English", icon: "✎" },
    { name: "C++", value: "cpp", icon: "" },
    { name: "Java", value: "java", icon: "" },
    { name: "Python", value: "python", icon: "" },
  ];

  return (
    <div className="pill-group">
      {languages.map((language) => (
        <button
          key={language.value}
          className={`pill ${selectedLanguage === language.value ? "active" : ""}`}
          onClick={() => setSelectedLanguage(language.value)}
        >
          {language.icon} {language.name}
        </button>
      ))}
    </div>
  );
}

export default LanguageSelector;
