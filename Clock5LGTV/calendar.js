// Multi-language Calendar, Holidays (PL, DE + 16 Bundeslaender, EN US/UK/INTL) & Name Days
// German & US name days derived from open-source MIT-licensed datasets (xnekv03/nameday-api, WadohS/hacs-ephemeride).

const GERMAN_STATES = [
  { code: "ALL", name: "Bundesweit (Standard)" },
  { code: "BW", name: "Baden-Württemberg" },
  { code: "BY", name: "Bayern" },
  { code: "BE", name: "Berlin" },
  { code: "BB", name: "Brandenburg" },
  { code: "HB", name: "Bremen" },
  { code: "HH", name: "Hamburg" },
  { code: "HE", name: "Hessen" },
  { code: "MV", name: "Mecklenburg-Vorpommern" },
  { code: "NI", name: "Niedersachsen" },
  { code: "NW", name: "Nordrhein-Westfalen" },
  { code: "RP", name: "Rheinland-Pfalz" },
  { code: "SL", name: "Saarland" },
  { code: "SN", name: "Sachsen" },
  { code: "ST", name: "Sachsen-Anhalt" },
  { code: "SH", name: "Schleswig-Holstein" },
  { code: "TH", name: "Thüringen" }
];

const EN_REGIONS = [
  { code: "INTL", name: "International" },
  { code: "US", name: "United States (US)" },
  { code: "UK", name: "United Kingdom (UK)" }
];

const LOCALE_STRINGS = {
  pl: {
    locale: "pl-PL",
    months: ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"],
    days: ["Niedziela", "Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota"],
    nameDayLabel: "Imieniny",
    modeBlock: "Tryb: Block Mode (5s co minutę na min. jasności)",
    modeContinuous: "Tryb: Ciągły (z Pixel Shift)",
    modeIndicatorBlock: "Block Mode (5s/min)",
    modeIndicatorCont: "Tryb Ciągły",
    themeLabel: "Motyw",
    themeNames: ["Cyjan", "Złoty", "Neon", "Biel", "Bursztyn"],
    menuTitle: "Język, region i święta",
    menuAuto: "Auto (wg lokalizacji / strefy)",
    menuLangLabel: "Język",
    menuStateLabel: "Land (Niemcy)",
    menuEnRegionLabel: "Region (EN)",
    menuHint: "▲▼ wybór • ◄► zmień • OK zamknij"
  },
  de: {
    locale: "de-DE",
    months: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
    days: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"],
    nameDayLabel: "Namenstage",
    modeBlock: "Modus: Block Mode (5s pro Minute gedimmt)",
    modeContinuous: "Modus: Dauerbetrieb (mit Pixel Shift)",
    modeIndicatorBlock: "Block Mode (5s/min)",
    modeIndicatorCont: "Dauerbetrieb",
    themeLabel: "Farbe",
    themeNames: ["Cyan", "Gold", "Neon", "Weiß", "Bernstein"],
    menuTitle: "Sprache, Region & Feiertage",
    menuAuto: "Auto (Standort / Zeitzone)",
    menuLangLabel: "Sprache",
    menuStateLabel: "Bundesland (DE)",
    menuEnRegionLabel: "Region (EN)",
    menuHint: "▲▼ wählen • ◄► ändern • OK schließen"
  },
  en: {
    locale: "en-US",
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    nameDayLabel: "Name day",
    modeBlock: "Mode: Block Mode (5s/min ultra-dim)",
    modeContinuous: "Mode: Continuous (with Pixel Shift)",
    modeIndicatorBlock: "Block Mode (5s/min)",
    modeIndicatorCont: "Continuous Mode",
    themeLabel: "Theme",
    themeNames: ["Cyan", "Gold", "Neon", "White", "Amber"],
    menuTitle: "Language, Region & Holidays",
    menuAuto: "Auto (location / timezone)",
    menuLangLabel: "Language",
    menuStateLabel: "German State",
    menuEnRegionLabel: "EN Region",
    menuHint: "▲▼ navigate • ◄► change • OK close"
  }
};

const NAME_DAYS_BY_LANG = {
  pl: {"1":{"1":"Mieczysława, Mieszka","2":"Bazylego, Makarego, Izydora","3":"Danuty, Genowefy, Zdzisławy","4":"Anieli, Eugeniusza, Tytusa","5":"Edwarda, Szymona, Hanny","6":"Kacpra, Melchiora, Baltazara","7":"Juliana, Lucjana, Walentego","8":"Seweryna, Juliusza, Teofila","9":"Marceliny, Marcjanny, Juliana","10":"Wilhelma, Dobrosława, Danuty","11":"Matyldy, Honoraty, Feliksa","12":"Arkadiusza, Benedykta, Czesławy","13":"Bogumiła, Weroniki, Hilarego","14":"Feliksa, Niny, Hilarego","15":"Pawła, Arnolda, Izydora","16":"Marcelego, Włodzimierza, Walerego","17":"Antoniego, Rościsława, Jana","18":"Małgorzaty, Piotra, Moniki","19":"Henryka, Mariusza, Marty","20":"Fabiana, Sebastiana","21":"Agnieszki, Jarosława, Marcela","22":"Anastazego, Wincentego","23":"Ildefonsa, Rajmunda, Marii","24":"Felicji, Franciszka, Rafała","25":"Pawła, Miłosza, Tatiany","26":"Tymoteusza, Tytusa, Pauli","27":"Przybysława, Angeliki, Jerzego","28":"Walerego, Radomira, Tomasza","29":"Zdzisława, Franciszka, Konstancji","30":"Macieja, Martyny, Teofila","31":"Jana, Marceli, Ludwiki"},"2":{"1":"Brygidy, Ignacego, Seweryna","2":"Marii, Mirosława, Joanny","3":"Błażeja, Oskara, Stefana","4":"Andrzeja, Weroniki, Joanny","5":"Agaty, Adelajdy, Jakuba","6":"Doroty, Bogdana, Pawła","7":"Ryszarda, Teodora, Romualda","8":"Jana, Piotra, Pauli","9":"Apolonii, Eryka, Cyryla","10":"Elwiry, Jacka, Scholastyki","11":"Lucjana, Olgierda, Grzegorza","12":"Eulalii, Radosława, Modesta","13":"Grzegorza, Katarzyny, Jordana","14":"Walentego, Cyryla, Metodego","15":"Jowity, Faustyna, Zygfryda","16":"Danuty, Julianny, Daniela","17":"Aleksego, Zbigniewa, Łukasza","18":"Szymona, Konstancji, Flawiana","19":"Arnolda, Konrada, Marcelego","20":"Leona, Ludomira, Zenobiusza","21":"Eleonory, Feliksa, Roberta","22":"Marty, Małgorzaty, Piotra","23":"Romany, Damiana, Seweryna","24":"Macieja, Bogusza, Sergiusza","25":"Wiktora, Cezarego, Modesta","26":"Mirosława, Aleksandra, Dionizego","27":"Gabriela, Anastazego, Juliana","28":"Romana, Makarego, Teofila","29":"Lecha, Lutosława"},"3":{"1":"Antoniny, Radosława, Albina","2":"Heleny, Krzysztofa, Henryka","3":"Kunegundy, Tycjana, Maryny","4":"Kazimierza, Łucji, Eugeniusza","5":"Adriana, Fryderyka, Wacława","6":"Róży, Wiktora, Agnieszki","7":"Tomasza, Felicyty, Perpetuy","8":"Beaty, Wincentego, Jana","9":"Franciszki, Dominika, Katarzyny","10":"Cypriana, Marcela, Aleksandra","11":"Konstantego, Benedykta, Rozalii","12":"Bernarda, Grzegorza, Justyna","13":"Bożeny, Krystyny, Patrycji","14":"Leona, Matyldy, Jakuba","15":"Klemensa, Longina, Ludwiki","16":"Izabeli, Hilarego, Oktawiana","17":"Patryka, Zbigniewa, Gertrudy","18":"Cyryla, Edwarda, Boguchwała","19":"Józefa, Bogdana","20":"Klaudii, Eufemii, Maurycego","21":"Benedykta, Lubomira, Mikołaja","22":"Bogusława, Katarzyny, Lealii","23":"Pelagii, Oktawiana, Feliksa","24":"Marka, Gabriela, Seweryna","25":"Marioli, Wieńczysława, Ireneusza","26":"Larysy, Teodora, Emanuela","27":"Lidii, Ernesta, Ruperta","28":"Anieli, Sykstusa, Jana","29":"Wiktora, Eustachego, Stefana","30":"Amelii, Jana, Kwiryna","31":"Beniamina, Balbiny, Kornelii"},"4":{"1":"Grażyny, Zbigniewa, Teodory","2":"Władysława, Franciszka, Urbana","3":"Ryszarda, Pankracego, Jakuba","4":"Benedykta, Izydora, Wacława","5":"Ireny, Wincentego, Katarzyny","6":"Izoldy, Wilhelma, Celestyna","7":"Donata, Rufina, Hermana","8":"Dionizego, Julii, Cezaryny","9":"Marii, Dymitra, Marcelego","10":"Michała, Makarego, Henryka","11":"Filipa, Leona, Jaromira","12":"Juliusza, Ludosława, Zenona","13":"Przemysława, Hermenegildy, Marcina","14":"Bereniki, Waleriana, Justyny","15":"Ludwiny, Anastazji, Bazylego","16":"Bernadety, Benedykta, Cecyliana","17":"Roberta, Jakuba, Stefana","18":"Bogusławy, Apoloniusza, Flawiusza","19":"Adolfa, Leona, Tymona","20":"Czesława, Agnieszki, Teodora","21":"Anzelma, Bartosza, Feliksa","22":"Kai, Leona, Łukasza","23":"Jerzego, Wojciecha","24":"Grzegorza, Aleksandra, Horacego","25":"Marka, Jarosława, Erwina","26":"Marzeny, Klaudiusza, Ryszarda","27":"Zyty, Teofila, Felicji","28":"Walerii, Pawła, Witalisa","29":"Piotra, Roberta, Hugona","30":"Mariana, Jakuba, Katarzyny"},"5":{"1":"Józefa, Jeremiasza, Filipa","2":"Zygmunta, Anatola, Atanazego","3":"Marii, Aleksandra, Antoniny","4":"Moniki, Floriana, Władysława","5":"Ireny, Waldemara, Hilarego","6":"Filipa, Judyty, Jakuba","7":"Gizeli, Ludmiły, Benedykta","8":"Stanisława, Wiktora, Lizy","9":"Bożydara, Grzegorza, Karoliny","10":"Antoniny, Izydora, Symeona","11":"Mamerta, Ignacego, Miry","12":"Pankracego, Dominika, Achillesa","13":"Serwacego, Roberta, Glorii","14":"Bonifacego, Macieja, Dobiesława","15":"Zofii, Nadziei, Izydora","16":"Andrzeja, Szymona, Jędrzeja","17":"Sławomira, Paschalisa, Weroniki","18":"Eryka, Feliksa, Jana","19":"Iwa, Piotra, Celestyna","20":"Bazylego, Bernardyna, Aleksandra","21":"Jana, Wiktora, Kryspina","22":"Heleny, Wiesławy, Rity","23":"Iwony, Dezyderego, Michała","24":"Joanny, Zuzanny, Mileny","25":"Grzegorza, Urbana, Magdaleny","26":"Filipa, Pauliny, Eweliny","27":"Jana, Juliusza, Magdaleny","28":"Augustyna, Wiktora, Emila","29":"Teodozji, Magdaleny, Urszuli","30":"Feliksa, Ferdynanda, Jana","31":"Anieli, Petroneli, Kamili"},"6":{"1":"Jakuba, Justyna, Konrada","2":"Erazma, Marianny, Piotra","3":"Leszka, Klotyldy, Karola","4":"Karoliny, Franciszka, Kwiryna","5":"Bonifacego, Waltera, Walerii","6":"Norberta, Laurentego, Pauliny","7":"Roberta, Wiesława, Sabiny","8":"Medarda, Maksyma, Seweryna","9":"Felicjana, Pelagii, Anny","10":"Bogumiła, Małgorzaty, Diany","11":"Barnaby, Radomiła, Feliksa","12":"Jana, Onufrego, Leona","13":"Antoniego, Lucjana, Tobiasza","14":"Bazylego, Elizy, Walerego","15":"Wita, Jolanty, Modesta","16":"Aliny, Benona, Justyny","17":"Laury, Marcjana, Alberta","18":"Marka, Elżbiety, Pauli","19":"Gerwazego, Protazego, Sylwii","20":"Bogny, Florentyny, Rafała","21":"Alicji, Alojzego, Marty","22":"Pauliny, Tomasza, Jana","23":"Wandy, Zenona, Józefa","24":"Jana, Danuty, Wilhelma","25":"Łucji, Wilhelma, Doroty","26":"Jana, Pawła, Dawida","27":"Władysława, Cyryla, Maryli","28":"Leona, Ireneusza, Pawła","29":"Piotra, Pawła","30":"Emilii, Lucyny, Marcjalisa"},"7":{"1":"Haliny, Mariana, Klarysa","2":"Jagody, Urbana, Marii","3":"Jacka, Anatola, Tomasza","4":"Malwiny, Elżbiety, Teodora","5":"Antoniego, Karoliny, Bartłomieja","6":"Dominiki, Gotfryda, Łucji","7":"Benedykta, Cyryla, Estery","8":"Adriany, Eugeniusza, Elżbiety","9":"Lukrecji, Weroniki, Zenona","10":"Filipa, Amalii, Witalisa","11":"Olgi, Kaliny, Benedykta","12":"Jana, Brunona, Weroniki","13":"Henryka, Kingi, Małgorzaty","14":"Bonawentury, Kamila, Marcelina","15":"Henryka, Włodzimierza, Dawida","16":"Marii, Mariki, Stefana","17":"Aleksego, Anety, Bogdana","18":"Kamila, Szymona, Emilii","19":"Wincentego, Wodzisława, Marcina","20":"Czesława, Hieronima, Małgorzaty","21":"Daniela, Wawrzyńca, Wiktora","22":"Magdaleny, Marii, Bolesława","23":"Bogny, Brygidy, Apolinarego","24":"Kingi, Krystyny, Jakuba","25":"Jakuba, Krzysztofa, Walentyny","26":"Anny, Mirosławy, Grażyny","27":"Julii, Natalii, Aureliusza","28":"Wiktora, Innocentego, Aidy","29":"Marty, Olafa, Beatrycze","30":"Julity, Piotra, Ludmiły","31":"Ignacego, Lubomira, Heleny"},"8":{"1":"Piotra, Alfonsa, Nadziei","2":"Kariny, Gustawa, Euzebiusza","3":"Lidii, Augusta, Nikodema","4":"Dominika, Protazego, Jana","5":"Oswalda, Stanisławy, Marii","6":"Sławy, Jakuba, Oktawiana","7":"Kajetana, Doroty, Sykstusa","8":"Cypriana, Emiliana, Dominika","9":"Romana, Ryszarda, Teresy","10":"Borysa, Wawrzyńca, Blanki","11":"Klary, Zuzanny, Zdzisława","12":"Lecha, Hilarii, Klary","13":"Diany, Hipolita, Poncjana","14":"Alfreda, Euzebiusza, Maksymiliana","15":"Marii, Napoleona, Tarsycjusza","16":"Rocha, Stefana, Joachima","17":"Jacka, Mirona, Anity","18":"Heleny, Ilony, Bronisława","19":"Jana, Bolesława, Juliana","20":"Bernarda, Samuela, Sabiny","21":"Franciszka, Joanny, Kazimiery","22":"Cezarego, Zygfryda, Tymoteusza","23":"Apolinarego, Róży, Filipa","24":"Bartłomieja, Jerzego, Emilii","25":"Ludwika, Luizy, Józefa","26":"Marii, Natalii, Zefiryny","27":"Moniki, Cezarego, Józefa","28":"Augustyna, Patrycji, Aleksandra","29":"Sabiny, Jana, Medarda","30":"Róży, Szczęsnego, Feliksa","31":"Bogdana, Rajmunda, Pauliny"},"9":{"1":"Bronisza, Idziego, Egidiusza","2":"Stefana, Juliana, Wilhelma","3":"Izabeli, Szymona, Grzegorza","4":"Rozalii, Róży, Idy","5":"Doroty, Wawrzyńca, Teodora","6":"Beaty, Eugeniusza, Magnus","7":"Reginy, Melchiora, Ryszarda","8":"Marii, Adrianny, Radosława","9":"Piotra, Sergiusza, Gorgoniusza","10":"Łukasza, Mikołaja, Pulcherii","11":"Jacka, Prota, Dagmary","12":"Gwidona, Radzimira, Marii","13":"Aureliusza, Eugenii, Jana","14":"Bernarda, Roksany, Cypriana","15":"Albina, Nikodema, Marii","16":"Kornela, Cypriana, Edyty","17":"Franciszka, Roberta, Justyna","18":"Ireny, Stefanii, Józefa","19":"Januarego, Konstancji, Teodora","20":"Filipiny, Eustachego, Dionizego","21":"Mateusza, Hipolita, Jonasa","22":"Tomasza, Maurycego, Joachima","23":"Bogusława, Tekli, Linusa","24":"Gerarda, Teodora, Tomiry","25":"Aurelii, Władysława, Kleofasa","26":"Justyny, Cypriana, Kosmy","27":"Damiana, Wincentego, Kosmy","28":"Wacława, Marka, Salomona","29":"Michała, Gabriela, Rafała","30":"Hieronima, Honoriusza, Wery"},"10":{"1":"Danuty, Remigiusza, Teresy","2":"Teofila, Dionizego, Sławomira","3":"Teresy, Heliodora, Jana","4":"Rozalii, Franciszka, Edwina","5":"Igora, Flawii, Justyna","6":"Artura, Brunona, Romana","7":"Marii, Marka, Sergiusza","8":"Pelagii, Brygidy, Marcelego","9":"Arnolda, Dionizego, Jana","10":"Pauliny, Franciszka, Danieli","11":"Aldony, Emila, Brunona","12":"Eustachego, Maksymiliana, Serafina","13":"Edwarda, Teofila, Geralda","14":"Alana, Fortunata, Kaliksta","15":"Teresy, Jadwigi, Seweryna","16":"Gawła, Florentyny, Ambrożego","17":"Ignacego, Wiktora, Mariana","18":"Łukasza, Juliana, Amabilisa","19":"Piotra, Ziemowita, Pawła","20":"Ireny, Jana, Wendelina","21":"Urszuli, Hilarego, Celiny","22":"Korduli, Filipa, Przybysława","23":"Seweryna, Teodora, Jana","24":"Rafała, Marcina, Antoniego","25":"Darii, Wilhelminy, Kryspina","26":"Lucjana, Ewarysta, Damiana","27":"Iwony, Sabiny, Wincentego","28":"Szymona, Tadeusza","29":"Wioletty, Narcyza, Euzebii","30":"Edmunda, Zenobii, Przemysława","31":"Urbana, Saturnina, Krzysztofa"},"11":{"1":"Wszystkich Świętych","2":"Bohdana, Bożydara, Tobiasza","3":"Sylwii, Huberta, Marcina","4":"Karola, Olgierda, Witalisa","5":"Elżbiety, Sławomira, Zachariasza","6":"Feliksa, Leonarda, Ziemowita","7":"Antoniego, Ernesta, Kariny","8":"Seweryna, Gotfryda, Hadriana","9":"Aleksandra, Ludwika, Teodora","10":"Leny, Leona, Ludomira","11":"Marcina, Bartłomieja, Teodora","12":"Renaty, Witolda, Stanisława","13":"Mikołaja, Stanisława, Arkadiusza","14":"Rogera, Serafina, Wawrzyńca","15":"Alberta, Leopolda, Artura","16":"Gertrudy, Edmunda, Marka","17":"Grzegorza, Salomei, Dionizego","18":"Romana, Klaudyny, Karoliny","19":"Elżbiety, Seweryna, Maksyma","20":"Feliksa, Rafała, Edmunda","21":"Janusza, Konrada, Kolumbana","22":"Cecylii, Stefana, Marka","23":"Klemensa, Felicyty, Adeli","24":"Emilii, Flory, Jana","25":"Katarzyny, Erazma, Tycjana","26":"Konrada, Sylwestra, Leonarda","27":"Waleriana, Wirgiliusza, Maksyma","28":"Lesława, Zdzisława, Jakuba","29":"Błażeja, Saturnina, Waltera","30":"Andrzeja, Maury, Konstantego"},"12":{"1":"Natalii, Eligiusza, Blanki","2":"Balbiny, Pauliny, Bibiany","3":"Franciszka, Ksawerego, Hilarego","4":"Barbary, Krystiana, Jana","5":"Saby, Krystyny, Edyty","6":"Mikołaja, Jaremy, Emiliana","7":"Marcina, Ambrożego, Teodora","8":"Marii, Makarego, Wirginii","9":"Wiesława, Leokadii, Walerii","10":"Julii, Daniela, Judyty","11":"Damazego, Waldemara, Artura","12":"Dagmary, Aleksandra, Adelaidy","13":"Łucji, Otylii, Eugeniusza","14":"Alfreda, Izydora, Jana","15":"Niny, Celiny, Waleriana","16":"Albiny, Zdzisławy, Adelajdy","17":"Olimpii, Łazarza, Floriana","18":"Gracjana, Bogusława, Wunibalda","19":"Gabrieli, Dariusza, Urbana","20":"Bogumiły, Dominika, Teofila","21":"Tomasza, Piotra, Anastazego","22":"Zenona, Honoraty, Franciszki","23":"Wiktorii, Sławomiry, Jana","24":"Adama, Ewy","25":"Piotra, Eugenii, Anastazji","26":"Szczepana, Dionizego","27":"Jana, Żanety, Maksyma","28":"Teofili, Godzisława, Antoniego","29":"Tomasza, Dawida, Dominika","30":"Eugeniusza, Sabiny, Rainera","31":"Sylwestra, Melanii, Mariusza"}},
  de: {"1":{"1":"Maria, Wilhelm, Manuela","2":"Makarius, Gregor, Otfried","3":"Genoveva, Odilo, Irma","4":"Angelika, Christiane","5":"Emilia, Johann","6":"Kaspar, Melchior, Balthasar","7":"Reinhold, Valentin","8":"Severin, Erhard, Gudula","9":"Adrian, Julian, Alice","10":"Paul, Leonie","11":"Thomas","12":"Ernst, Tatjana, Xenia","13":"Jutta, Hilarius, Hilmar","14":"Felix, Rainer, Engelmar","15":"Arnold, Romedius, Arno","16":"Marcel, Tilman, Dietwald","17":"Anton, Rosalind, Toni","18":"Ulfried, Margitta, Prisca","19":"Mario, Martha, Pia","20":"Fabian, Sebastian, Ursula","21":"Agnes, Meinrad, Ines","22":"Vinzenz, Dietlinde, Jana","23":"Hartmut, Emerentia, Guido","24":"Vera, Bernd, Franz","25":"Wolfram, Pauli","26":"Timotheus, Titus, Paula","27":"Angela, Alrun, Gerd","28":"Manfred, Karl, Karolina","29":"Gerhard, Josef, Gerd","30":"Martina, Adelgunde","31":"Marcella, Rudbert"},"2":{"1":"Brigitta, Brigitte, Reginald","2":"Bodo, Stephan","3":"Blasius, Ansgar, Oskar","4":"Andreas, Veronika, Jenny","5":"Agatha, Albuin, Agathe","6":"Dorothea, Doris, Paul","7":"Richard, Ronan, Ava","8":"Hieronymus, Elfrieda, Philipp","9":"Apollonia, Anna, Katharina","10":"Scholastika, Bruno","11":"Theodora, Maria, Lourdes","12":"Benedikt, Eulalia","13":"Christina, Adolf, Gisela","14":"Valentin, Cyrill, Method","15":"Georgia, Jovita","16":"Juliana, Liane","17":"Alexis, Benignus","18":"Constanze, Simon, Simone","19":"Irmgard, Hedwig, Irma","20":"Corona, Falko, Jacinta","21":"Peter, Enrica, Gunhild","22":"Isabella, Petri, Pit","23":"Polykarp, Romana, Raffaela","24":"Matthias, Mats, Mattes","25":"Walburga, Edeltraud","26":"Mechthild, Gerlinde, Denis","27":"Gabriel, Markus, Baldur","28":"Roman, Oswald, Detlev","29":"Oswald"},"3":{"1":"Albin, Roger, Leontina","2":"Volker, Agnes, Karl","3":"Kunigunde, Friedrich, Camilla","4":"Kasimir, Edwin, Humbert","5":"Gerda, Olivia, Dietmar","6":"Fridolin, Nicole, Nicola","7":"Reinhard, Felicitas, Perpetua","8":"Gerhard","9":"Franziska, Bruno, Dominik","10":"Emil, Gustav","11":"Rosina, Ulrich, Alram","12":"Beatrix, Almut, Serafina","13":"Judith, Pauline, Leander","14":"Mathilde, Eva, Evelyn","15":"Klemens, Louise","16":"Herbert, Rüdiger","17":"Gertrud, Patrick, Gertraud","18":"Edward, Cyrill, Sibylle","19":"Josef, Josefa, Josefine","20":"Claudia, Wolfram","21":"Christian, Axel, Emilia","22":"Lea, Elmar, Reinhilde","23":"Otto, Rebekka, Toribio","24":"Karin, Elias, Heidelinde","25":"Lucia","26":"Ludger, Manuel, Lara","27":"Augusta, Ernst, Heimo","28":"Guntram, Willy, Ingbert","29":"Helmut, Berthold, Ludolf","30":"Amadeus, Diemut","31":"Cornelia, Benjamin, Ben"},"4":{"1":"Irene, Hugo, Irina","2":"Mirjam, Sandra, Frank","3":"Richard, Lisa, Irene","4":"Isidor, Konrad, Kurt","5":"Crescentia, Vinzenz, Juliane","6":"Sixtus, William","7":"Johann, Baptist, Ralph","8":"Walter, Beate, Rose-Marie","9":"Waltraud, Hugo, Casilda","10":"Engelbert, Ezechiel, Gernot","11":"Stanislaus, Reiner, Hildebrand","12":"Herta, Julius, Zeno","13":"Ida, Martin, Gilda","14":"Ernestine, Elmo, Erna","15":"Anastasia, Damian, Una","16":"Bernadette, Magnus, Joachim","17":"Eberhard, Wanda, Isadora","18":"Werner, Wigbert","19":"Gerold, Emma, Leo","20":"Hildegund, Odetta","21":"Alexandra, Anselm","22":"Alfred, Leonidas, Kaj","23":"Georg, Jörg, Jürgen","24":"Wilfried, Egbert, Marion","25":"Markus, Erwin","26":"Helene, Consuela","27":"Zita, Petrus, Montserrat","28":"Hugo, Ludwig, Pierre","29":"Katja, Hugo, Robert","30":"Pauline, Pius, Silvio"},"5":{"1":"Arnold, Berta, Josef","2":"Boris, Zoë","3":"Philipp, Jakob, Alexander","4":"Florian, Valeria, Guido","5":"Sigrid, Jutta","6":"Gundula, Antonia, Britto","7":"Gisela, Notker, Helga","8":"Ida, Ulrike, Klara","9":"Beat, Caroline, Theresia","10":"Isidor, Damian, Veuster","11":"Joachim, Mamertus","12":"Pankratius, Imelda, Joana","13":"Servatius, Rolanda","14":"Bonifatius, Christian, Corona","15":"Sophie, Sonja, Sophia","16":"Adolf, Johann, Nepomuk","17":"Dietmar, Pascal, Antonella","18":"Erich, Erika, Felix","19":"Ivo, Yvonne, Kuno","20":"Bernhardin, Elfriede, Mira","21":"Hermann, Konstantin, Wiltrud","22":"Julia, Rita, Renate","23":"Renate, Désirée, Alma","24":"Dagmar, Esther","25":"Urban, Beda, Magdalena","26":"Marianne, Philipp","27":"August, Bruno, Randolph","28":"Wilhelm, German","29":"Erwin, Maximin, Irmtraud","30":"Ferdinand, Johanna, Felix","31":"Petra, Mechthild, Helma"},"6":{"1":"Simeon, Silvana, Silka","2":"Armin, Erasmus, Blandina","3":"Karl, Silvia, Hildburg","4":"Christa, Eva, Iona","5":"Bonifatius, Erika, Winfried","6":"Norbert, Kevin, Alice","7":"Robert, Raimund, Anita","8":"Medardus, Chlodwig, Elga","9":"Ephrem, Diana, Annamaria","10":"Diana, Heinrich, Olivia","11":"Paula, Barnabas, Alice","12":"Guido, Leo, Florinda","13":"Bernhard, Anton, Antonius","14":"Hartwig, Meinrad","15":"Veit, Lothar, Bernhard","16":"Benno, Luitgard, Julietta","17":"Adolf, Volker, Alena","18":"Elisabeth, Marina, Ilsa","19":"Juliana, Romuald","20":"Adalbert, Margot, Florentina","21":"Alois, Alban, Aloisia","22":"Eberhard, Rotraud, Thomas","23":"Edeltraud, Marion, Ortrud","24":"Johann, Hans, Hannes","25":"Eleonora, Dorothea, Doris","26":"David, Konstantin, Paul","27":"Hemma, Cyrill, Daniel","28":"Harald, Irenäus, Ekkehard","29":"Peter, Paul, Gero","30":"Otto, Bertram, Ehrentrud"},"7":{"1":"Dietrich, Aaron, Regina","2":"Jakob, Heimsuchg, Wiltrud","3":"Thomas, Ramon, Ramona","4":"Ulrich, Berta, Elisabeth","5":"Albrecht, Letizia, Kira","6":"Marietta, Isaias, Goar","7":"Willibald, Edda, Firmin","8":"Kilian, Amalia, Edgar","9":"Veronika, Hermine, Hannes","10":"Engelbert, Raphael, Knud","11":"Olga, Oliver, Benedikt","12":"Henriette, Felix, Eleonore","13":"Heinrich, Sarah, Kunigunde","14":"Roland, Camillo, Goswin","15":"Bonaventura, Egon, Jakob","16":"Carmen, Irmgard","17":"Gabriella, Charlotte, Alexis","18":"Arnulf, Friedrich, Ulf","19":"Marina, Reto, Bernold","20":"Margaretha, Elias, Margarete","21":"Daniel, Stella, Julia","22":"Magdalena, Marlene, Verena","23":"Birgitta, Birgit, Liborius","24":"Christoph, Luise, Christine","25":"Jakob, Valentina","26":"Anna, Joachim, Gloria","27":"Rudolf, Pantaleon, Natalie","28":"Adele, Innozenz, Ada","29":"Martha, Olaf, Flora","30":"Ingeborg, Petrus, Inga","31":"Ignatius, Joseph"},"8":{"1":"Alfons, Peter, Kenneth","2":"Eusebius, Adriana, Julan","3":"Lydia, August, Nikodemus","4":"Johannes, Rainer, Reinhard","5":"Oswald, Maria, Schnee","6":"Gilbert, Christi","7":"Cajetan, Afra, Albert","8":"Dominik, Cyriak, Elgar","9":"Edith, Roman, Altmann","10":"Laurenz, Lars, Astrid","11":"Klara, Philomena, Susanne","12":"Radegunde, Andreas","13":"Hippolyt, Markus, Cassian","14":"Meinhard","15":"Maria, Miriam, Steven","16":"Stefan, Stephanie, Alfried","17":"Gudrun, Hyazinth, Clara","18":"Helena, Claudia, Helene","19":"Sebald, Johann, Bert","20":"Bernhard, Samuel, Bernd","21":"Pius, Maximilian, Pia","22":"Regina, Maria, Sigfried","23":"Rosa, Isolde, Zachäus","24":"Bartholomäus, Michaela, Isolde","25":"Ludwig, Patricia, Ebba","26":"Patricia, Teresa, Margarita","27":"Monika, Gebhard, Vivian","28":"Augustin, Adelinde, Aline","29":"Johannes, Beatrice, Sabine","30":"Felix, Rebekka, Alma","31":"Raimund, Paulinus, Aidan"},"9":{"1":"Verena, Ruth, Ägidius","2":"Ingrid, René, Franz","3":"Gregor, Silvia, Phoebe","4":"Rosalie, Ida, Iris","5":"Roswitha, Urs, Hermine","6":"Magnus, Beate, Bertram","7":"Regina, Otto, Ralph","8":"Adrian, Otmar","9":"Otmar, Edgar","10":"Diethard, Isabella, Carlo","11":"Helga, Felix, Regula","12":"Marie, Mia, Maja","13":"Notburga, Tobias","14":"Albert, Irmgard, Jens","15":"Dolores, Melitta, Melissa","16":"Edith, Ludmilla, Cornelius","17":"Hildegard, Robert, Ariane","18":"Lambert, Rica, Herlinde","19":"Wilhelmine, Januarius, Thorsten","20":"Hertha, Susanna, Candida","21":"Matthäus, Deborah, Jonas","22":"Mauritius, Gundula, Moritz","23":"Linus, Thekla, Gerhild","24":"Rupert, Gerhard, Virgil","25":"Klaus, Irmfried, Serge","26":"Kosmas, Damian, Cosima","27":"Vinzenz, Dietrich, Hiltrud","28":"Wenzel, Lioba, Giselher","29":"Michael, Gabriel, Raphael","30":"Hieronymus, Victor, Viktor"},"10":{"1":"Theresia, Werner, Andrea","2":"Schutzengel, Bianca, Gideon","3":"Ewald, Udo, Bianca","4":"Edwin, Franz, Aurora","5":"Herwig, Meinolf, Gallina","6":"Bruno, Melanie, Adalbero","7":"Justina, Denise, Jörg","8":"Günther, Laura, Gerda","9":"Sibylle, Sara, Dionys","10":"Viktor, Samuel, Gereon","11":"Alexander, Georg, Bruno","12":"Maximilian, Horst, David","13":"Edward, Koloman, Eduard","14":"Burkhard, Calixtus, Alan","15":"Aurelia, Therese, Franziska","16":"Hedwig, Gallus, Carlo","17":"Rudolf, Adelheid, Marie-Louise","18":"Lukas, Justus, Gwenn","19":"Frieda, Isaak, Paul","20":"Wendelin, Ira, Irina","21":"Ursula, Celina, Holger","22":"Cordula, Salome, Ingbert","23":"Johannes, Severin, Uta","24":"Anton, Alois, Aloisia","25":"Ludwig, Daria, Darja","26":"Amandus, Albin, Anastacia","27":"Sabina, Christa, Stefan","28":"Simon, Thaddäus, Freddy","29":"Ermelinda, Franco, Grete","30":"Dieter, Alfons, Angelo","31":"Wolfgang, Melanie, Quentin"},"11":{"1":"Harald, Benno, Otmar","2":"Angela","3":"Hubert, Martin, Silvia","4":"Karl, Karla, Charles","5":"Emmerich, Zacharias, Hardy","6":"Leonhard, Christine, Nina","7":"Engelbert, Carina, Tina","8":"Willehad, Karina","9":"Theodor, Roland, Gregor","10":"Leo, Andrea, Andreas","11":"Martin, Mennas, Leonie","12":"Christian, Kunibert","13":"Eugen, Stanislaus, Livia","14":"Sidonia, Karl","15":"Leopold, Albert, Leopoldine","16":"Margarita, Otmar, Arthur","17":"Gertrud, Hilda, Florin","18":"Odo, Roman, Alda","19":"Elisabeth, Lisa, Elisa","20":"Edmund, Felix, Korbinian","21":"Amalie, Rufus, Amelia","22":"Cäcilia, Salvator, Rufus","23":"Clemens, Detlef, Columban","24":"Flora, Albert, Chrysogon","25":"Katharina, Kathrin, Jasmin","26":"Konrad, Kurt, Anneliese","27":"Uta, Brunhilde, Albrecht","28":"Jakob, Berta, Albrecht","29":"Friedrich, Friederike, Fritz","30":"Andreas, Andrea, Kerstin"},"12":{"1":"Blanka, Natalie, Eligius","2":"Bibiana, Lucius, Blanka","3":"Jason, Xaver, Franz","4":"Barbara, Johannes","5":"Gerald, Reinhard, Niels","6":"Denise, Niklas, Niko","7":"Ambros, Benedikte, Farah","8":"Edith","9":"Valerie, Liborius, Reinmar","10":"Emma, Loretta, Imma","11":"Arthur, Damasus, Tassilo","12":"Johanna, Hartmann","13":"Lucia, Ottilia, Jodok","14":"Berthold, Johannes","15":"Christiane, Nina, Paola","16":"Adelheid, Heidi, Elke","17":"Lazarus, Jolanda, Viviana","18":"Esperanza, Luise, Gratian","19":"Susanna, Benjamin","20":"Julius, Holger, Eike","21":"Ingmar, Hagar, Ingo","22":"Jutta, Francesca, Francesca-Saveria","23":"Victoria, Johannes","24":"Adam, Eva","25":"Anastasia, Natalia, Emanuel","26":"Stephan, Stephanie, Stefan","27":"Johannes, Fabiola","28":"John","29":"David, Tamara, Jessica","30":"Hermine, Minna, Herma","31":"Melanie, Sylvester, Silvester"}},
  en: {"1":{"1":"Arleen, Arlen, Arlene","2":"Abel, Abelard, Abella","3":"Gaynor, Geneva, Genevieve","4":"Angel, Angela, Angelica","5":"Ladarius, Ladd, Laird","6":"Cheyanne, Cheyenne, Howell","7":"Alda, Aldea, Alden","8":"Alvis, Elvis, Severin","9":"Belinda, Linda, Lindy","10":"Bethany, Darby, Derby","11":"Annora, Chaya, Honey","12":"Alain, Alaina, Alan","13":"Ivette, Veronica, Vonnie","14":"Alair, Felice, Felicia","15":"Deidre, Deirdre, Deja","16":"Aaliyah, Aleah, Aliyah","17":"Anthony, Antoine, Antoinette","18":"Faustina, Faustine, Fraser","19":"Bob, Bobbi, Bobbie","20":"Fabia, Fabian, Fabiola","21":"Agnes, Ethan, Inez","22":"Enoch, Piper, Vicenta","23":"Emerald, Esmeralda, Rachael","24":"Oral, Orel, Tim","25":"Amari, Amir, Amira","26":"Aubrey, Conan, Coner","27":"Buck, Buckley, Floyd","28":"Carlotta, Charleen, Charlene","29":"Gilda, Goldie, Sheldon","30":"Franklin, Franklyn, Freeman","31":"Cyrus, Kira, Kyra"},"2":{"1":"Birgit, Birgitta, Bret","2":"Aleta, Aletha, Alethea","3":"Ansgar, Barclay, Baxter","4":"Byron, Gilbert, Gilberta","5":"Agatha, Chanel, Chanelle","6":"Amanda, Dolly, Dora","7":"Beau, Beaumont, Beverly","8":"Beula, Beulah, Clay","9":"Apollo, Apollonia, Carson","10":"Amber, Amelinda, Colt","11":"Adolfo, Adolph, Adolpha","12":"Abra, Abraham, Abram","13":"Darcie, Darcy, Kia","14":"Lovell, Lowell, Valentin","15":"Georgette, Georgia, Georgina","16":"Cliff, Clifford, Clifton","17":"Jordan, Jordana, Jordanne","18":"Bentley, Blythe, Flavia","19":"Conradine, Conrad, Cortez","20":"Aimee, Alaric, Alarica","21":"Dallin, Doug, Douglas","22":"Bella, Belle, George","23":"Boswell, Gloria, Gloriana","24":"Maddison, Madison, Madisyn","25":"Artema, Artemis, Welden","26":"Levi, Nestor, Savana","27":"Houston, Leander, Leandra","28":"Chance, Chauncey, Linus","29":"Oswald, Roman"},"3":{"1":"Chapman, Dina, Dinah","2":"Absalom, Aksel, Axel","3":"Alasdair, Alastair, Alec","4":"Casimir, Humbert, Humberto","5":"Ciara, Ciera, Cierra","6":"Carlton, Charlton, Colette","7":"Davon, Devan, Deven","8":"Humfrey, Humphrey, Ponty","9":"Keely, Kelda, Kelley","10":"Les, Lesley, Leslie","11":"Alberta, Albertina, Angus","12":"Graig, Grayson, Greg","13":"Rod, Rodd, Roderica","14":"Adalbert, Albert, Alberto","15":"Eloise, Lois, Louella","16":"Bailee, Bailey, Baylee","17":"Paden, Pat, Patrice","18":"Cyril, Cyrilla, Grover","19":"Donahue, Donavan, Donovan","20":"Dillan, Dillion, Dillon","21":"Arvin, Arwin, Bendix","22":"Lea, Leah, Lee","23":"Calhoun, Drake, Paloma","24":"Gabe, Gabriel, Gabriela","25":"Allegra, Chiquita, Teena","26":"Dudley, Geomar, Hunt","27":"Acher, Archibald, Archie","28":"Gwen, Gwenda, Gwendolyn","29":"Berthold, Fletcher, Pearl","30":"Adin, Adon, Adonia","31":"Ames, Amos, Bambi"},"4":{"1":"April, Arden, Argus","2":"Ebba, Eboni, Ebony","3":"Dick, Dickson, Dix","4":"Cedric, Cedrica, Plato","5":"Chandra, Ethelburga, Irene","6":"Celesta, Celeste, Celestina","7":"Armand, Armanda, Armando","8":"Gillian, Jill, Jillian","9":"Cortney, Courtney, Kortney","10":"Caley, Callie, Cayla","11":"Alger, Algernon, Ari","12":"Destin, Destinee, Destiny","13":"Thom, Thomas, Thomasina","14":"Caradoc, Carey, Cary","15":"Kenya, Octavia, Tavia","16":"Kareem, Magnus, Malvin","17":"Harding, Hardy, Holden","18":"Anthea, Ayana, Ayanna","19":"Garey, Garett, Garret","20":"Ramsey, Rosco, Roscoe","21":"Ansel, Ansell, Anselma","22":"Caia, Caissa, Kai","23":"Brayan, Breana, Breanna","24":"Fidel, Fidelia, Marques","25":"Marc, Marcel, Marcella","26":"Clarence, DeMarco, Demarcus","27":"Laverne, Sam, Samantha","28":"Valeria, Valerian, Valerie","29":"Duke, Hewett, Huey","30":"Miles, Milo, Myles"},"5":{"1":"Mae, May, Patience","2":"Bing, Zoe, Zoey","3":"Joletta, Trey, Troy","4":"Mona, Monica, Monika","5":"Jodi, Jodie, Jody","6":"Morna, Mya, Myah","7":"Ahern, Cooper, Dexter","8":"Acacia, Ace, Hal","9":"Casandra, Cassandra, Grizelda","10":"Cormac, Cormick, Gordon","11":"Asa, Ervin, Erwin","12":"Achilla, Achilles, Grady","13":"Imani, Imelda, Imogene","14":"Asher, Ashlee, Ashleigh","15":"Sofia, Sonia, Sonya","16":"Brand, Branden, Brandi","17":"Pascal, Pascha, Pascual","18":"Aric, Eric, Erica","19":"Dumont, Duncan, Dunstan","20":"Bernadette, Bernardina, Bernardine","21":"Adelric, Adiel, Audric","22":"Jolee, Joleen, Jolene","23":"Allard, Desirae, Desire","24":"Chelsea, Chelsey, Chelsie","25":"Madalyn, Madeleine, Madeline","26":"Felipe, Flip, Phil","27":"Broderick, Brodie, Brody","28":"Bevan, Bevis, Emil","29":"Duana, Duane, Duanna","30":"Joan, Joani, Joann","31":"Camila, Camilla, Camille"},"6":{"1":"Brigham, June, Junella","2":"Elma, Elmer, Elmo","3":"Chloe, Clotilda, Keven","4":"Cora, Coral, Coretta","5":"Boniface, Sancho, Santino","6":"Dante, Donte, Delaney","7":"Keenan, Melody, Nidia","8":"Cain, Caine, Calliope","9":"Cole, Coleman, Colman","10":"Daisy, Greta, Gretchen","11":"Barnabas, Barnaby, Barnett","12":"Ahmad, Ahmed, Aisha","13":"Ivey, Ivy, Lara","14":"Basil, Basilia, Jaren","15":"Alice, Alicia, Alisa","16":"Aurel, Aurelia, Aurelio","17":"Alcine, Botolf, Harvey","18":"Effie, Efrain, Eph","19":"Carisa, Carissa, Jarvis","20":"Earl, Earline, Errol","21":"Summer, Willard, Winton","22":"Alban, Albin, Albion","23":"Audra, Audrey, Dashawn","24":"Hans, Giovanna, Giovanni","25":"Bill, Billie, Billy","26":"Arley, Harlan, Harlene","27":"Lacey, Laci, Lacie","28":"Dara, Darla, Darleen","29":"Emma, Emmett, Heaven","30":"Jaheim, Leanna, Leanne"},"7":{"1":"Aaron, Aron, Arron","2":"Othello, Otis, Otto","3":"Anatol, Anatola, Lindsay","4":"America, Calvert, Calverta","5":"Grace, Gracie, Graciela","6":"Godiva, Isaiah, Isaias","7":"Ralph, Randall, Randolph","8":"Aquila, Aquilina, Easton","9":"Averil, Avery, Junior","10":"Emanuel, Emmanuel, Gage","11":"Alivia, Helga, Livia","12":"Bud, Buddy, Jason","13":"Ezra, Joel, Joelle","14":"Alton, Camden, Cameron","15":"Baldwin, Don, Donald","16":"Carmel, Carmela, Carmelo","17":"Codey, Codie, Cody","18":"Fred, Freda, Freddie","19":"Arcenia, Arcenio, Arsenia","20":"Edna, Edwin, Edwina","21":"Alma, Erna, Ernest","22":"Amaya, Magda, Magdalen","23":"Roma, Roman, Romaine","24":"Amalia, Amelia, Boris","25":"Coby, Colby, Diego","26":"Ana, Anika, Anissa","27":"Joy, Joyce, Lila","28":"Lysander, Lysandra, Sampson","29":"Bea, Beatrice, Beatriz","30":"Casey, Enrica, Enrique","31":"Reed, Reid, Ignacio"},"8":{"1":"Charissa, Charity, Chasity","2":"Alf, Alfie, Alfonsina","3":"Lida, Liddy, Lidia","4":"Barack, Barak, Domenic","5":"Aphra, Areta, Aretha","6":"Adriel, Araceli, Falco","7":"Claude, Claudette, Claudia","8":"Dustin, Dusty, Merrill","9":"Felim, Ledell, Phelan","10":"Herb, Herbert, Herbie","11":"Laila, Layla, Leila","12":"Clair, Claire, Clara","13":"Rad, Radella, Radford","14":"Anahi, Athena, Tamara","15":"Madonna, Malia, Mara","16":"Craig, Kraig, Roch","17":"Hyacinth, Jachinth, Jacinda","18":"Aileen, Eileen, Elaina","19":"Sade, Sadie, Salina","20":"Barnard, Bernard, Bernardo","21":"Gianna, Jane, Janelle","22":"Hayden, Hazel, Heath","23":"Eugene, Eugenia, Geena","24":"Baird, Bard, Bart","25":"Dorcas, Lanard, Lennie","26":"Percival, Percy, Travis","27":"Caesar, Cesar, King","28":"Agustin, August, Augusta","29":"Candace, Candice, Poppy","30":"Raisa, Rhoda, Rosa","31":"Aden, Aidan, Aiden"},"9":{"1":"Debbie, Deborah, Debra","2":"Brock, Brook, Brooke","3":"Page, Paige, Phebe","4":"Becky, Erin, Erina","5":"Bert, Bertha, Bertie","6":"Bartram, Bertram, Nasir","7":"Raegan, Raina, Rana","8":"Adria, Adrian, Adriana","9":"Jada, Jade, Jadee","10":"Anabel, Annabel, Annabella","11":"Patriot Day","12":"Aloise, Aloysia, Guido","13":"Arlando, Milton, Orlando","14":"Keisha, Lakeisha, Latasha","15":"Delora, Delores, Dolores","16":"Cornelia, Cornelius, Cornell","17":"Ariadne, Ariana, Arianna","18":"Clint, Clinton, Corbin","19":"Monroe, Morgan, Morgann","20":"Eustace, Eustacia, Hailee","21":"Maira, Maura, Maureen","22":"Druce, Drucilla, Maurice","23":"Autumn, Linnette, Linnet","24":"Eartha, Ertha, Herta","25":"Barrie, Barry, Braxton","26":"Newton, Renata, Renault","27":"Cosima, Cosimo, Cosmo","28":"Baruch, Preston, Prior","29":"Carmichael, Mia, Micaela","30":"Jerome, Jeronima, Gerome"},"10":{"1":"Carter, Rea, Remington","2":"Ackerley, Ackley, Adair","3":"Erskine, Esmond, India","4":"Damara, Damaris, Berenice","5":"Chester, Cheston, Chet","6":"Bron, Bronson, Brown","7":"Minerva, Miranda, Sargent","8":"Demetrius, Demetria, Demetrio","9":"Denice, Denis, Denise","10":"Dan, Dana, Dane","11":"Canice, Kambelyn, Ken","12":"Christopher, Cristopher, Kester","13":"Eddie, Eddy, Eduardo","14":"Calista, Dwight, Fortino","15":"Essence, Terence, Teresa","16":"Avice, Avis, Gerar","17":"Brad, Braden, Bradford","18":"Blaine, Blair, Blane","19":"Cleo, Cleon, Cleopatra","20":"Acca, Accalia, Deon","21":"Celina, Celine, Nobel","22":"Cordelia, Cordell, Cordella","23":"Fifi, Josefina, Josepha","24":"Denver, Rafael, Rafaela","25":"Denzel, Crispin, Crispina","26":"Madden, Maddock, Maddox","27":"Cale, Caleb, Feodor","28":"Dayanara, Eunice, Jonah","29":"Garrison, Cyrano, Cyrena","30":"Arilda, Xena, Xenia","31":"Cruz, Flint, Flynn"},"11":{"1":"Amabel, Hall, Halsted","2":"Boone, Mort, Morton","3":"Hobart, Hubert, Huberta","4":"Amory, Cara, Carl","5":"Perdita, Tiara, Tiera","6":"Mac, Mack, Mackenzie","7":"Engelbert, Graham, Hollis","8":"Geoff, Geoffrey, Jeff","9":"Orestes, Sullivan, Vaughan","10":"Flora, Florence, Florian","11":"Chandler, Dallas, Jalen","12":"Colan, Colin, Colleen","13":"Brice, Bruce, Bryce","14":"Aphrodite, Chrystal, Cristal","15":"Leopold, Leopolda, Leopoldo","16":"Chase, Chasen, Gertrude","17":"Annalisa, Annelisa, Annelise","18":"Odelia, Odell, Odo","19":"Bessie, Beth, Betsy","20":"Edmond, Edmonda, Edmund","21":"Cade, Cadell, Cadence","22":"Abbey, Abbie, Abby","23":"Clem, Clemence, Clement","24":"Zachariah, Zachary, Zachery","25":"Caitlin, Caitlyn, Carina","26":"Mallory, Rashad, Rashawn","27":"Fergus, Farrel, Farrell","28":"Nola, Nolan, Nolana","29":"Dahlia, Dalia, Daphne","30":"Anderson, Andra, Andre"},"12":{"1":"Bianca, Blanca, Blanche","2":"Tayler, Taylor, Todd","3":"Javier, Malcolm, Malcom","4":"Ada, Adah, Adina","5":"Pandora, Sabas, Savas","6":"Claus, Ira, Nicholas","7":"Ambrose, Ambrosine, Jasmin","8":"Rohan, Spence, Spencer","9":"Delfina, Delfino, Delphina","10":"Emely, Emilee, Emilia","11":"Art, Arthur, Arthurine","12":"Finley, Finn Fiona, Guadalupe","13":"Cinderella, Cindy, Cynth","14":"Boyd, Boyden, Byrd","15":"Adlai, Adler, Carney","16":"Addie, Addy, Adela","17":"Eleazar, Lazar, Lazaro","18":"Griffin, Griffith, Ruff","19":"Daria, Darian, Darien","20":"Ammon, Roxana, Roxanne","21":"Estella, Estelle, Ester","22":"Asta, Astrid, Trista","23":"Hart, Hartman, Latoya","24":"Adan, Adana, Adam","25":"Anastasia, Noel, Noelle","26":"Esteban, Estefania, Estefany","27":"Adwin, Alvern, Alverna","28":"Aspen, Caspar, Gaspar","29":"Dave, David, Davida","30":"Ainsley, Kelsa, Kelsey","31":"Malone, Melania, Melanie"}}
};

function getEasterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function sameDate(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function addDays(date, days) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() + days);
  return d;
}

function nthWeekdayOfMonth(year, month1, weekday0, nth) {
  if (nth > 0) {
    const first = new Date(year, month1 - 1, 1);
    const diff = (weekday0 - first.getDay() + 7) % 7;
    return 1 + diff + (nth - 1) * 7;
  }
  const last = new Date(year, month1, 0);
  const diff = (last.getDay() - weekday0 + 7) % 7;
  return last.getDate() - diff;
}

function getBussUndBettag(year) {
  const nov22 = new Date(year, 10, 22);
  const diff = (nov22.getDay() - 3 + 7) % 7;
  return addDays(nov22, -diff);
}

function getHolidayPL(year, month, day) {
  const fixed = {
    "1-1": "Nowy Rok",
    "1-6": "Trzech Króli",
    "2-2": "Matki Boskiej Gromnicznej",
    "2-14": "Walentynki",
    "5-1": "Święto Pracy",
    "5-2": "Dzień Flagi RP",
    "5-3": "Święto Konstytucji 3 Maja",
    "5-26": "Dzień Matki",
    "6-1": "Dzień Dziecka",
    "6-23": "Dzień Ojca",
    "8-15": "Wniebowzięcie NMP • Święto Wojska Polskiego",
    "11-1": "Wszystkich Świętych",
    "11-2": "Dzień Zaduszny",
    "11-11": "Święto Niepodległości",
    "12-6": "Mikołajki",
    "12-24": "Wigilia Bożego Narodzenia",
    "12-25": "Boże Narodzenie",
    "12-26": "Św. Szczepana (II dzień Świąt)",
    "12-31": "Sylwester"
  };
  const key = `${month}-${day}`;
  if (fixed[key]) return fixed[key];

  const easter = getEasterSunday(year);
  const today = new Date(year, month - 1, day);
  if (sameDate(today, addDays(easter, -52))) return "Tłusty Czwartek";
  if (sameDate(today, addDays(easter, -46))) return "Środa Popielcowa";
  if (sameDate(today, addDays(easter, -7))) return "Niedziela Palmowa";
  if (sameDate(today, addDays(easter, -2))) return "Wielki Piątek";
  if (sameDate(today, addDays(easter, -1))) return "Wielka Sobota";
  if (sameDate(today, easter)) return "Wielkanoc";
  if (sameDate(today, addDays(easter, 1))) return "Poniedziałek Wielkanocny";
  if (sameDate(today, addDays(easter, 49))) return "Zielone Świątki";
  if (sameDate(today, addDays(easter, 60))) return "Boże Ciało";
  return null;
}

function getHolidayDE(year, month, day, stateCode) {
  const s = (stateCode || "ALL").toUpperCase();
  const key = `${month}-${day}`;
  const today = new Date(year, month - 1, day);
  const easter = getEasterSunday(year);

  if (key === "1-1") return "Neujahr";
  if (sameDate(today, addDays(easter, -2))) return "Karfreitag";
  if (sameDate(today, addDays(easter, 1))) return "Ostermontag";
  if (key === "5-1") return "Tag der Arbeit";
  if (sameDate(today, addDays(easter, 39))) return "Christi Himmelfahrt";
  if (sameDate(today, addDays(easter, 50))) return "Pfingstmontag";
  if (key === "10-3") return "Tag der Deutschen Einheit";
  if (key === "12-25") return "1. Weihnachtstag";
  if (key === "12-26") return "2. Weihnachtstag";

  if (key === "1-6" && ["BW", "BY", "ST"].includes(s)) return "Heilige Drei Könige";
  if (key === "3-8" && ["BE", "MV"].includes(s)) return "Internationaler Frauentag";
  if (sameDate(today, easter) && s === "BB") return "Ostersonntag";
  if (sameDate(today, addDays(easter, 49)) && s === "BB") return "Pfingstsonntag";
  if (sameDate(today, addDays(easter, 60)) && ["BW", "BY", "HE", "NW", "RP", "SL"].includes(s)) return "Fronleichnam";
  if (key === "8-15" && ["SL", "BY"].includes(s)) return s === "BY" ? "Mariä Himmelfahrt (regional BY)" : "Mariä Himmelfahrt";
  if (key === "9-20" && s === "TH") return "Weltkindertag";
  if (key === "10-31" && ["BB", "HB", "HH", "MV", "NI", "SN", "ST", "SH", "TH"].includes(s)) return "Reformationstag";
  if (key === "11-1" && ["BW", "BY", "NW", "RP", "SL"].includes(s)) return "Allerheiligen";
  if (s === "SN" && sameDate(today, getBussUndBettag(year))) return "Buß- und Bettag";

  if (key === "2-14") return "Valentinstag";
  if (month === 5 && day === nthWeekdayOfMonth(year, 5, 0, 2)) return "Muttertag";
  if (key === "12-6") return "Nikolaus";
  if (key === "12-24") return "Heiligabend";
  if (key === "12-31") return "Silvester";
  return null;
}

function getHolidayEN(year, month, day, enRegion) {
  const r = (enRegion || "INTL").toUpperCase();
  const key = `${month}-${day}`;
  const today = new Date(year, month - 1, day);
  const easter = getEasterSunday(year);

  if (key === "1-1") return "New Year's Day";
  if (key === "12-25") return "Christmas Day";
  if (key === "12-24") return "Christmas Eve";
  if (key === "12-31") return "New Year's Eve";

  if (r === "US") {
    if (month === 1 && day === nthWeekdayOfMonth(year, 1, 1, 3)) return "Martin Luther King Jr. Day";
    if (month === 2 && day === nthWeekdayOfMonth(year, 2, 1, 3)) return "Presidents' Day";
    if (month === 5 && day === nthWeekdayOfMonth(year, 5, 1, -1)) return "Memorial Day";
    if (key === "6-19") return "Juneteenth";
    if (key === "7-4") return "Independence Day";
    if (month === 9 && day === nthWeekdayOfMonth(year, 9, 1, 1)) return "Labor Day";
    if (month === 10 && day === nthWeekdayOfMonth(year, 10, 1, 2)) return "Columbus Day";
    if (key === "11-11") return "Veterans Day";
    if (month === 11 && day === nthWeekdayOfMonth(year, 11, 4, 4)) return "Thanksgiving Day";
    if (month === 5 && day === nthWeekdayOfMonth(year, 5, 0, 2)) return "Mother's Day";
    if (month === 6 && day === nthWeekdayOfMonth(year, 6, 0, 3)) return "Father's Day";
  } else if (r === "UK") {
    if (sameDate(today, addDays(easter, -2))) return "Good Friday";
    if (sameDate(today, addDays(easter, 1))) return "Easter Monday";
    if (month === 5 && day === nthWeekdayOfMonth(year, 5, 1, 1)) return "Early May Bank Holiday";
    if (month === 5 && day === nthWeekdayOfMonth(year, 5, 1, -1)) return "Spring Bank Holiday";
    if (month === 8 && day === nthWeekdayOfMonth(year, 8, 1, -1)) return "Summer Bank Holiday";
    if (key === "12-26") return "Boxing Day";
  } else {
    if (sameDate(today, addDays(easter, -2))) return "Good Friday";
    if (sameDate(today, easter)) return "Easter Sunday";
    if (sameDate(today, addDays(easter, 1))) return "Easter Monday";
    if (key === "4-22") return "Earth Day";
    if (key === "5-1") return "International Workers' Day";
    if (month === 5 && day === nthWeekdayOfMonth(year, 5, 0, 2)) return "Mother's Day";
    if (key === "12-26") return "Boxing Day";
  }

  if (key === "2-14") return "Valentine's Day";
  if (key === "3-17") return "St. Patrick's Day";
  if (key === "10-31") return "Halloween";
  return null;
}

function getHoliday(year, month, day, lang, subRegion) {
  if (lang === "de") return getHolidayDE(year, month, day, subRegion);
  if (lang === "en") return getHolidayEN(year, month, day, subRegion);
  return getHolidayPL(year, month, day);
}

function getNameDays(month, day, lang) {
  const map = NAME_DAYS_BY_LANG[lang] || NAME_DAYS_BY_LANG.pl;
  if (map[month] && map[month][day]) return map[month][day];
  return "";
}

function mapGermanStateFromName(regionName, regionCode) {
  const rc = (regionCode || "").toUpperCase().replace("DE-", "");
  const validCodes = GERMAN_STATES.map((s) => s.code);
  if (validCodes.includes(rc) && rc !== "ALL") return rc;
  const rn = (regionName || "").toLowerCase();
  if (rn.includes("baden")) return "BW";
  if (rn.includes("bayern") || rn.includes("bavaria")) return "BY";
  if (rn.includes("berlin")) return "BE";
  if (rn.includes("brandenburg")) return "BB";
  if (rn.includes("bremen")) return "HB";
  if (rn.includes("hamburg")) return "HH";
  if (rn.includes("hessen") || rn.includes("hesse")) return "HE";
  if (rn.includes("mecklenburg")) return "MV";
  if (rn.includes("niedersachsen") || rn.includes("lower saxony")) return "NI";
  if (rn.includes("nordrhein") || rn.includes("north rhine") || rn.includes("nrw")) return "NW";
  if (rn.includes("rheinland") || rn.includes("rhineland")) return "RP";
  if (rn.includes("saarland")) return "SL";
  if (rn.includes("sachsen-anhalt") || rn.includes("saxony-anhalt")) return "ST";
  if (rn.includes("sachsen") || rn.includes("saxony")) return "SN";
  if (rn.includes("schleswig")) return "SH";
  if (rn.includes("thüringen") || rn.includes("thueringen") || rn.includes("thuringia")) return "TH";
  return "ALL";
}

function detectRegionOffline() {
  let tz = "";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
  const navLang = (navigator.language || "").toLowerCase();
  if (tz.includes("Warsaw") || navLang.startsWith("pl")) return { lang: "pl", germanState: "ALL", enRegion: "INTL" };
  if (tz.includes("Berlin") || tz.includes("Busingen") || navLang.startsWith("de")) return { lang: "de", germanState: "ALL", enRegion: "INTL" };
  if (tz.includes("London") || navLang === "en-gb") return { lang: "en", germanState: "ALL", enRegion: "UK" };
  if (tz.startsWith("America/") || navLang === "en-us") return { lang: "en", germanState: "ALL", enRegion: "US" };
  return { lang: "en", germanState: "ALL", enRegion: "INTL" };
}
