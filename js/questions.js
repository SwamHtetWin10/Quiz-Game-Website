// Quiz data organised by category → difficulty → questions
const quizData = {

    // ── GENERAL KNOWLEDGE ─────────────────────────────────────────────────
    general: {
        easy: [
            { question: "Which animal is known as the King of the Jungle?", options: ["Lion", "Tiger", "Elephant", "Cheetah"], correct: 0 },
            { question: "How many sides does a square have?", options: ["3", "4", "5", "6"], correct: 1 },
            { question: "What color are bananas when fully ripe?", options: ["Green", "Red", "Yellow", "Purple"], correct: 2 },
            { question: "Which season comes after Summer?", options: ["Spring", "Winter", "Autumn", "Summer"], correct: 2 },
            { question: "What is 10 × 10?", options: ["10", "50", "100", "1000"], correct: 2 },
            { question: "How many hours are in a day?", options: ["12", "20", "24", "48"], correct: 2 },
            { question: "Which ocean borders the east coast of the USA?", options: ["Pacific", "Atlantic", "Indian", "Arctic"], correct: 1 },
            { question: "What is the largest continent?", options: ["Africa", "Europe", "Asia", "North America"], correct: 2 },
            { question: "What do you call a baby dog?", options: ["Kitten", "Cub", "Puppy", "Foal"], correct: 2 },
            { question: "How many planets are in our solar system?", options: ["7", "8", "9", "10"], correct: 1 }
        ],
        medium: [
            { question: "What is the capital city of France?", options: ["London", "Berlin", "Paris", "Madrid"], correct: 2 },
            { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1 },
            { question: "What is the largest ocean on Earth?", options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], correct: 3 },
            { question: "Who painted the Mona Lisa?", options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"], correct: 2 },
            { question: "What is the smallest prime number?", options: ["0", "1", "2", "3"], correct: 2 },
            { question: "Which element has the chemical symbol 'Au'?", options: ["Silver", "Gold", "Aluminum", "Argon"], correct: 1 },
            { question: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], correct: 2 },
            { question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Platinum"], correct: 2 },
            { question: "Which country is home to the Great Barrier Reef?", options: ["New Zealand", "Australia", "Fiji", "Papua New Guinea"], correct: 1 },
            { question: "How many continents are there on Earth?", options: ["5", "6", "7", "8"], correct: 2 }
        ],
        hard: [
            { question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], correct: 2 },
            { question: "Which country has the most natural lakes in the world?", options: ["USA", "Russia", "Canada", "Finland"], correct: 2 },
            { question: "In what year was the Eiffel Tower completed?", options: ["1875", "1889", "1900", "1910"], correct: 1 },
            { question: "Who was the first woman to win a Nobel Prize?", options: ["Florence Nightingale", "Amelia Earhart", "Marie Curie", "Ada Lovelace"], correct: 2 },
            { question: "What is the most spoken language in the world by native speakers?", options: ["English", "Spanish", "Mandarin Chinese", "Hindi"], correct: 2 },
            { question: "Which country invented paper?", options: ["Egypt", "Japan", "China", "India"], correct: 2 },
            { question: "In which year was the United Nations founded?", options: ["1918", "1939", "1945", "1950"], correct: 2 },
            { question: "What is the smallest bone in the human body?", options: ["Radius", "Fibula", "Stapes", "Patella"], correct: 2 },
            { question: "Which element has the atomic number 1?", options: ["Helium", "Carbon", "Hydrogen", "Oxygen"], correct: 2 },
            { question: "What is the approximate speed of sound in air?", options: ["100 m/s", "200 m/s", "343 m/s", "500 m/s"], correct: 2 }
        ]
    },

    // ── SCIENCE ───────────────────────────────────────────────────────────
    science: {
        easy: [
            { question: "What do plants need to make food through photosynthesis?", options: ["Moonlight", "Sunlight", "Fire", "Wind"], correct: 1 },
            { question: "What is the center of an atom called?", options: ["Electron", "Proton", "Nucleus", "Neutron"], correct: 2 },
            { question: "How many legs does an insect have?", options: ["4", "6", "8", "10"], correct: 1 },
            { question: "What state of matter is ice?", options: ["Gas", "Liquid", "Solid", "Plasma"], correct: 2 },
            { question: "Which planet is closest to the Sun?", options: ["Venus", "Earth", "Mercury", "Mars"], correct: 2 },
            { question: "What do tadpoles grow into?", options: ["Fish", "Frogs", "Turtles", "Snakes"], correct: 1 },
            { question: "What natural force pulls objects toward Earth?", options: ["Magnetism", "Friction", "Gravity", "Pressure"], correct: 2 },
            { question: "What is H₂O?", options: ["Salt", "Hydrogen", "Water", "Oxygen"], correct: 2 },
            { question: "Which organ pumps blood around the body?", options: ["Brain", "Liver", "Heart", "Lungs"], correct: 2 },
            { question: "What is the closest star to Earth?", options: ["Proxima Centauri", "Sirius", "The Sun", "Vega"], correct: 2 }
        ],
        medium: [
            { question: "What is the speed of light in vacuum?", options: ["299,792 km/s", "150,000 km/s", "400,000 km/s", "199,792 km/s"], correct: 0 },
            { question: "What is the chemical formula for water?", options: ["CO2", "H2O", "O2", "NaCl"], correct: 1 },
            { question: "Which gas makes up most of Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], correct: 2 },
            { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"], correct: 1 },
            { question: "How many bones are in the adult human body?", options: ["196", "206", "216", "226"], correct: 1 },
            { question: "What is the largest organ in the human body?", options: ["Heart", "Brain", "Liver", "Skin"], correct: 3 },
            { question: "Which particle has a negative charge?", options: ["Proton", "Neutron", "Electron", "Photon"], correct: 2 },
            { question: "What is the boiling point of water at sea level?", options: ["90°C", "100°C", "110°C", "120°C"], correct: 1 },
            { question: "Which blood type is the universal donor?", options: ["A+", "B+", "AB+", "O-"], correct: 3 },
            { question: "What is the most abundant element in the universe?", options: ["Oxygen", "Carbon", "Hydrogen", "Helium"], correct: 2 }
        ],
        hard: [
            { question: "What is the approximate half-life of Carbon-14?", options: ["1,000 years", "5,730 years", "10,000 years", "50,000 years"], correct: 1 },
            { question: "What is Avogadro's number?", options: ["3.14 × 10²³", "6.022 × 10²³", "9.8 × 10²³", "1.6 × 10¹⁹"], correct: 1 },
            { question: "What is the SI unit of electric charge?", options: ["Volt", "Ampere", "Coulomb", "Ohm"], correct: 2 },
            { question: "What is the Krebs cycle also known as?", options: ["Calvin cycle", "Glycolysis", "Citric acid cycle", "Electron transport chain"], correct: 2 },
            { question: "Which type of chemical bond involves the sharing of electron pairs?", options: ["Ionic", "Covalent", "Metallic", "Hydrogen"], correct: 1 },
            { question: "What is the chemical formula for table salt?", options: ["NaOH", "KCl", "NaCl", "CaCl₂"], correct: 2 },
            { question: "What is the approximate speed of sound in water?", options: ["340 m/s", "760 m/s", "1,480 m/s", "3,000 m/s"], correct: 2 },
            { question: "Which organelle contains its own DNA besides the nucleus?", options: ["Ribosome", "Golgi apparatus", "Mitochondria", "Vacuole"], correct: 2 },
            { question: "What does Ohm's Law state?", options: ["V = I/R", "V = IR", "I = VR", "R = VI"], correct: 1 },
            { question: "What is the name of the force carrier particle for electromagnetism?", options: ["Gluon", "Graviton", "Photon", "W boson"], correct: 2 }
        ]
    },

    // ── HISTORY ───────────────────────────────────────────────────────────
    history: {
        easy: [
            { question: "Who built the ancient pyramids of Egypt?", options: ["Romans", "Greeks", "Ancient Egyptians", "Vikings"], correct: 2 },
            { question: "Which country did the USA declare independence from?", options: ["France", "Spain", "Britain", "Portugal"], correct: 2 },
            { question: "Who was the first President of the United States?", options: ["Abraham Lincoln", "Thomas Jefferson", "George Washington", "Benjamin Franklin"], correct: 2 },
            { question: "What great ancient structure was built along China's northern border?", options: ["Colosseum", "Great Wall", "Pyramids", "Parthenon"], correct: 1 },
            { question: "What year did World War I begin?", options: ["1905", "1914", "1918", "1939"], correct: 1 },
            { question: "In which city was the Titanic built?", options: ["London", "Liverpool", "Belfast", "Dublin"], correct: 2 },
            { question: "On which continent is the ancient city of Rome located?", options: ["Africa", "Asia", "Europe", "South America"], correct: 2 },
            { question: "Which explorer sailed to the Americas in 1492?", options: ["Amerigo Vespucci", "Christopher Columbus", "Leif Erikson", "Marco Polo"], correct: 1 },
            { question: "Who was the famous Egyptian queen who ruled in the 1st century BC?", options: ["Nefertiti", "Cleopatra", "Hatshepsut", "Isis"], correct: 1 },
            { question: "In which year did the First World War end?", options: ["1915", "1916", "1917", "1918"], correct: 3 }
        ],
        medium: [
            { question: "Who was the first President of the United States?", options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"], correct: 2 },
            { question: "In which year did the Berlin Wall fall?", options: ["1987", "1988", "1989", "1990"], correct: 2 },
            { question: "Which ancient wonder of the world still stands today?", options: ["Colossus of Rhodes", "Great Pyramid of Giza", "Hanging Gardens", "Lighthouse of Alexandria"], correct: 1 },
            { question: "Who wrote the Declaration of Independence?", options: ["George Washington", "Benjamin Franklin", "Thomas Jefferson", "John Hancock"], correct: 2 },
            { question: "Which empire was ruled by Julius Caesar?", options: ["Greek Empire", "Roman Empire", "Ottoman Empire", "British Empire"], correct: 1 },
            { question: "In which year did Christopher Columbus reach the Americas?", options: ["1490", "1491", "1492", "1493"], correct: 2 },
            { question: "Which war lasted from 1939 to 1945?", options: ["World War I", "World War II", "Cold War", "Korean War"], correct: 1 },
            { question: "Who was the first person to step on the moon?", options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "Michael Collins"], correct: 1 },
            { question: "Which civilization built Machu Picchu?", options: ["Aztec", "Maya", "Inca", "Olmec"], correct: 2 },
            { question: "In which country did the Renaissance begin?", options: ["France", "England", "Italy", "Germany"], correct: 2 }
        ],
        hard: [
            { question: "What was the name of the first artificial satellite launched into space?", options: ["Explorer 1", "Sputnik 1", "Vostok 1", "Luna 1"], correct: 1 },
            { question: "Which empire was the largest in history by land area?", options: ["British Empire", "Roman Empire", "Mongol Empire", "Ottoman Empire"], correct: 2 },
            { question: "In what year did the Russian Revolution occur?", options: ["1905", "1917", "1921", "1939"], correct: 1 },
            { question: "What was the name of the peace treaty that officially ended World War I?", options: ["Treaty of Paris", "Treaty of Versailles", "Treaty of Westphalia", "Armistice of Compiègne"], correct: 1 },
            { question: "Which battle in 1815 ended Napoleon Bonaparte's rule?", options: ["Battle of Trafalgar", "Battle of Austerlitz", "Battle of Waterloo", "Battle of Leipzig"], correct: 2 },
            { question: "In which year did the Ottoman Empire officially dissolve?", options: ["1918", "1920", "1922", "1930"], correct: 2 },
            { question: "In which year did India gain independence from Britain?", options: ["1940", "1945", "1947", "1950"], correct: 2 },
            { question: "Which country was the first to grant women the right to vote nationally?", options: ["USA", "United Kingdom", "New Zealand", "Australia"], correct: 2 },
            { question: "Which ancient civilization is credited with inventing the wheel?", options: ["Egyptians", "Romans", "Sumerians", "Greeks"], correct: 2 },
            { question: "What was the name of the first successful powered airplane flight by the Wright Brothers?", options: ["1900", "1901", "1903", "1905"], correct: 2 }
        ]
    },

    // ── GEOGRAPHY ─────────────────────────────────────────────────────────
    geography: {
        easy: [
            { question: "What is the capital of the USA?", options: ["New York", "Los Angeles", "Washington D.C.", "Chicago"], correct: 2 },
            { question: "On which continent is Brazil located?", options: ["North America", "Africa", "South America", "Asia"], correct: 2 },
            { question: "What is the largest country in the world by land area?", options: ["Canada", "USA", "China", "Russia"], correct: 3 },
            { question: "What is the capital of England?", options: ["Paris", "London", "Berlin", "Madrid"], correct: 1 },
            { question: "What is the tallest mountain in the world?", options: ["K2", "Kilimanjaro", "Mount Everest", "Mont Blanc"], correct: 2 },
            { question: "Which country is known as the Land of the Rising Sun?", options: ["China", "Japan", "South Korea", "Thailand"], correct: 1 },
            { question: "What body of water separates Africa from Europe?", options: ["Atlantic Ocean", "Red Sea", "Mediterranean Sea", "Indian Ocean"], correct: 2 },
            { question: "What is the smallest continent?", options: ["Europe", "Antarctica", "Australia", "South America"], correct: 2 },
            { question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Brisbane"], correct: 2 },
            { question: "On which continent is Egypt located?", options: ["Asia", "Europe", "Africa", "South America"], correct: 2 }
        ],
        medium: [
            { question: "What is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], correct: 1 },
            { question: "Which is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], correct: 1 },
            { question: "Mount Everest is located in which mountain range?", options: ["Alps", "Andes", "Himalayas", "Rockies"], correct: 2 },
            { question: "What is the capital of Japan?", options: ["Kyoto", "Osaka", "Tokyo", "Yokohama"], correct: 2 },
            { question: "Which desert is the largest in the world?", options: ["Sahara", "Arabian", "Gobi", "Antarctica"], correct: 3 },
            { question: "How many time zones does Russia span?", options: ["9", "10", "11", "12"], correct: 2 },
            { question: "What is the deepest point in the ocean?", options: ["Mariana Trench", "Puerto Rico Trench", "Java Trench", "Philippine Trench"], correct: 0 },
            { question: "Which African country has the largest population?", options: ["Egypt", "South Africa", "Nigeria", "Ethiopia"], correct: 2 },
            { question: "What is the largest island in the world?", options: ["Australia", "Greenland", "New Guinea", "Borneo"], correct: 1 },
            { question: "Which US state has the most coastline?", options: ["California", "Florida", "Texas", "Alaska"], correct: 3 }
        ],
        hard: [
            { question: "What is the longest mountain range in the world?", options: ["Himalayas", "Rockies", "Andes", "Alps"], correct: 2 },
            { question: "Which country has the most time zones in the world?", options: ["USA", "Russia", "China", "France"], correct: 3 },
            { question: "Approximately what percentage of Earth's surface is covered by oceans?", options: ["51%", "61%", "71%", "81%"], correct: 2 },
            { question: "Which is the driest non-polar desert on Earth?", options: ["Sahara Desert", "Death Valley", "Atacama Desert", "Arabian Desert"], correct: 2 },
            { question: "Which country has the longest coastline in the world?", options: ["Norway", "Australia", "Canada", "Russia"], correct: 2 },
            { question: "What is the capital of New Zealand?", options: ["Auckland", "Wellington", "Christchurch", "Hamilton"], correct: 1 },
            { question: "What is the name of the deepest lake in the world?", options: ["Caspian Sea", "Lake Superior", "Lake Baikal", "Lake Tanganyika"], correct: 2 },
            { question: "Which river flows through the city of Baghdad?", options: ["Euphrates", "Nile", "Tigris", "Jordan"], correct: 2 },
            { question: "What is the capital of Kazakhstan?", options: ["Almaty", "Astana", "Bishkek", "Tashkent"], correct: 1 },
            { question: "What is the name of the strait that separates Europe from Africa at its narrowest point?", options: ["Strait of Dover", "Strait of Messina", "Strait of Gibraltar", "Bosphorus"], correct: 2 }
        ]
    },

    // ── TECHNOLOGY ────────────────────────────────────────────────────────
    technology: {
        easy: [
            { question: "What does 'PC' stand for?", options: ["Personal Computer", "Public Computer", "Personal Calculator", "Private Computer"], correct: 0 },
            { question: "What device is used to move a cursor on a screen?", options: ["Keyboard", "Mouse", "Monitor", "Speaker"], correct: 1 },
            { question: "What does 'USB' stand for?", options: ["Universal System Bus", "United Serial Block", "Universal Serial Bus", "Ultra Speed Byte"], correct: 2 },
            { question: "What does '.com' stand for in a web address?", options: ["Computer", "Community", "Commercial", "Connect"], correct: 2 },
            { question: "Which key is used to delete text to the left of the cursor?", options: ["Delete", "Enter", "Backspace", "Shift"], correct: 2 },
            { question: "What does 'GPS' stand for?", options: ["General Positioning System", "Global Positioning System", "Geographic Position System", "Global Proximity System"], correct: 1 },
            { question: "What does RAM stand for?", options: ["Read Access Memory", "Random Access Memory", "Read Application Memory", "Remote Access Module"], correct: 1 },
            { question: "How many bits are in a byte?", options: ["4", "6", "8", "16"], correct: 2 },
            { question: "What is used to protect a computer from unauthorized access?", options: ["Mouse", "Firewall", "Monitor", "Cable"], correct: 1 },
            { question: "What does 'URL' stand for?", options: ["Uniform Resource Locator", "Universal Record Link", "Uniform Routing Language", "Universal Resource Layer"], correct: 0 }
        ],
        medium: [
            { question: "Who founded Microsoft?", options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Elon Musk"], correct: 1 },
            { question: "What does 'HTML' stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], correct: 0 },
            { question: "Which company created the iPhone?", options: ["Samsung", "Google", "Apple", "Microsoft"], correct: 2 },
            { question: "What is the name of the first electronic computer?", options: ["ENIAC", "UNIVAC", "IBM PC", "Altair"], correct: 0 },
            { question: "Which programming language is known as the 'language of the web'?", options: ["Python", "Java", "JavaScript", "C++"], correct: 2 },
            { question: "What does 'CPU' stand for?", options: ["Computer Power Unit", "Central Processing Unit", "Central Power Unit", "Computer Processing Unit"], correct: 1 },
            { question: "Which company owns Android?", options: ["Apple", "Microsoft", "Google", "Samsung"], correct: 2 },
            { question: "What is the main function of RAM?", options: ["Permanent storage", "Temporary memory", "Graphics processing", "Network connection"], correct: 1 },
            { question: "In what year was the World Wide Web invented?", options: ["1985", "1989", "1991", "1995"], correct: 1 },
            { question: "What is the most popular search engine?", options: ["Bing", "Yahoo", "Google", "DuckDuckGo"], correct: 2 }
        ],
        hard: [
            { question: "What does TCP/IP stand for?", options: ["Transfer Connection Protocol/Internet Protocol", "Transmission Control Protocol/Internet Protocol", "Total Connection Protocol/IP", "Transmission Communication Protocol/IP"], correct: 1 },
            { question: "What is the time complexity of binary search?", options: ["O(n)", "O(n²)", "O(log n)", "O(1)"], correct: 2 },
            { question: "Which programming language was created by Guido van Rossum?", options: ["Java", "Ruby", "Python", "Perl"], correct: 2 },
            { question: "What does 'SQL' stand for?", options: ["Simple Query Language", "Structured Query Language", "Standard Query Language", "Sequential Query Language"], correct: 1 },
            { question: "In hexadecimal, what does 'FF' equal in decimal?", options: ["100", "128", "200", "255"], correct: 3 },
            { question: "What is the primary purpose of a DNS server?", options: ["Store emails", "Translate domain names to IP addresses", "Manage firewalls", "Host websites"], correct: 1 },
            { question: "What does 'API' stand for?", options: ["Application Process Integration", "Application Programming Interface", "Automated Process Interface", "Application Protocol Integration"], correct: 1 },
            { question: "Which data structure operates on the LIFO (Last In First Out) principle?", options: ["Queue", "Linked List", "Stack", "Tree"], correct: 2 },
            { question: "What is the base of the hexadecimal number system?", options: ["2", "8", "10", "16"], correct: 3 },
            { question: "What is a 'kernel' in an operating system?", options: ["User interface layer", "Core component managing hardware", "Application layer", "File manager"], correct: 1 }
        ]
    }
};
