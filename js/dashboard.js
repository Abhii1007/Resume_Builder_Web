$(document).ready(function() {
    // Check if user is logged in
    if (!localStorage.getItem('loggedIn') || localStorage.getItem('loggedIn') !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    // Temporary dummy data for testing CV history delete functionality
    if (!localStorage.getItem('cvHistory')) {
        localStorage.setItem('cvHistory', JSON.stringify([
            { date: new Date().toISOString(), template: 'Template 1' },
            { date: new Date().toISOString(), template: 'Template 2' }
        ]));
    }
    // Translations object
    const translations = {
        en: {
            welcome: "Welcome, {username}! To Your Resume Dashboard",
            description: "Build professional resumes with ease using our intuitive tools and stunning templates.",
            createResume: "Create Resume",
            calculateAts: "Calculate ATS Score",
            myAccount: "My Account",
            login: "Login",
            resumeExamples: "Resume Examples",
            careerBlog: "Career Blog",
            aboutUs: "About Us",
            language: "Language",
            resumeHistory: "Your Resume History",
            templates: "9 Templates",
            templatesDesc: "Professional designs to choose from",
            users: "10,000+ Users",
            usersDesc: "Trusted by professionals worldwide",
            features: "Features:",
            howToCreate: "How to Create Your Resume",
            resumeTemplates: "Resume Templates",
            classicSingle: "Classic Single Template",
            classicSingleDesc: "A timeless design for professionals.",
            modernTwo: "Modern Two Template",
            modernTwoDesc: "Contemporary style with clean lines.",
            creativeSingle: "Creative Single Template",
            creativeSingleDesc: "Stand out with creative elements.",
            classicTwo: "Classic Two Template",
            classicTwoDesc: "A timeless design for professionals.",
            modernSingle: "Modern Single Template",
            modernSingleDesc: "Contemporary style with clean lines.",
            creativeTwo: "Creative Two Template",
            creativeTwoDesc: "Stand out with creative elements.",
            elegantSingle: "Elegant Single Template",
            elegantSingleDesc: "A timeless design for professionals.",
            boldTwo: "Bold Two Template",
            boldTwoDesc: "Contemporary style with clean lines.",
            vibrantSingle: "Vibrant Single Template",
            vibrantSingleDesc: "Stand out with Vibrant elements.",
            resumeExamplesTitle: "Resume Examples",
            teacherExample: "Teacher Resume Example",
            teacherExampleDesc: "Learn from a certified elementary school teacher's resume, showcasing classroom management skills and educational achievements.",
            softwareExample: "Software Engineer Resume Example",
            softwareExampleDesc: "See how a full-stack software engineer structures their resume with technical skills, projects, and achievements.",
            marketingExample: "Marketing Resume Example",
            marketingExampleDesc: "Discover a digital marketing manager's resume showcasing SEO, social media, and campaign optimization skills.",
            viewExample: "View Example",
            moreExamples: "More Resume Examples",
            careerBlogTitle: "Career Blog",
            blog1: "Resume Examples for 2025 & Guides for Any Job",
            blog1Desc: "Discover the latest resume examples and comprehensive guides for 2025. With over 90 examples covering various industries and job roles, this guide will help you create a standout resume.",
            blog2: "15+ Best AI Tools for Job Seekers in 2025",
            blog2Desc: "Explore the top AI tools that can revolutionize your job search in 2025. From resume optimization to interview preparation, these tools leverage artificial intelligence.",
            blog3: "Top 21 Career Influencers to Follow in 2025",
            blog3Desc: "Learn from the best in the industry by following these top career influencers. Their insights on career development, job searching, and professional growth can provide valuable guidance.",
            readMore: "Read More",
            moreBlogs: "More Blogs",
            aboutUsTitle: "About Us",
            aboutUsDesc: "Welcome to Resume Builder, your go-to platform for creating professional resumes effortlessly. Our mission is to empower job seekers with intuitive tools and stunning templates to stand out in the competitive job market. Founded by Abhi Salunkhe, we are dedicated to making resume building accessible and effective for everyone.",
            contactUs: "Contact Us",
            feedback: "Feedback",
            submitFeedback: "Submit Feedback",
            copyright: "Copyright &copy; 2025 Resume Builder. All rights reserved. Made By Abhi Salunkhe",
            step1: "Login to Your Account: Start by logging into your account using your registered email and password. If you don't have an account, click on \"Login\" and then \"Sign Up\" to create one.",
            step2: "Click \"Create Resume\": Once logged in, click the green \"Create Resume\" button on your dashboard to start building your resume.",
            step3: "Fill Out Your Profile Information: Complete your basic profile information including full name, email, phone, address, and optionally upload a professional photo and add your LinkedIn profile.",
            step4: "Add Your Education Details: Enter your educational background including degree, institution, year of completion, and grades. Click \"Add Another Education\" if you have multiple degrees.",
            step5: "Include Work Experience: Add your professional experience by entering job titles, company names, duration of employment, and detailed descriptions of your responsibilities and achievements.",
            step6: "Add Internships, Projects, Activities & Hobbies: Enhance your resume with additional sections: Internships (relevant experiences), Projects (personal/professional with technologies), Activities (extracurriculars, clubs), Hobbies (personal interests).",
            step7: "List Your Skills: Enter your technical and soft skills, separated by commas. This could include programming languages, software tools, communication skills, etc.",
            step8: "Write Your Professional Summary: Craft a compelling professional summary that highlights your key strengths, experience, and career goals. Keep it concise but impactful.",
            step9: "Choose and Customize Your Template: Browse through our 9 professional templates. Use filters to find templates by style (Classic, Modern, Creative), layout (Single or Two Column), and photo preference.",
            step10: "Download Your Resume: Preview your resume, make any final adjustments, and download it as a high-quality PDF. Your resume will also be saved to your history for future reference."
        },
        es: {
            welcome: "Bienvenido a tu Panel de Currículum",
            description: "Crea currículums profesionales con facilidad utilizando nuestras herramientas intuitivas y plantillas impresionantes.",
            createResume: "Crear Currículum",
            calculateAts: "Calcular Puntaje ATS",
            myAccount: "Mi Cuenta",
            login: "Iniciar Sesión",
            resumeExamples: "Ejemplos de Currículum",
            careerBlog: "Blog de Carrera",
            aboutUs: "Sobre Nosotros",
            language: "Idioma",
            resumeHistory: "Tu Historial de Currículum",
            templates: "9 Plantillas",
            templatesDesc: "Diseños profesionales para elegir",
            users: "10,000+ Usuarios",
            usersDesc: "Confiado por profesionales de todo el mundo",
            features: "Características:",
            howToCreate: "Cómo Crear tu Currículum",
            resumeTemplates: "Plantillas de Currículum",
            classicSingle: "Plantilla Clásica Simple",
            classicSingleDesc: "Un diseño atemporal para profesionales.",
            modernTwo: "Plantilla Moderna Dos Columnas",
            modernTwoDesc: "Estilo contemporáneo con líneas limpias.",
            creativeSingle: "Plantilla Creativa Simple",
            creativeSingleDesc: "Destácate con elementos creativos.",
            classicTwo: "Plantilla Clásica Dos Columnas",
            classicTwoDesc: "Un diseño atemporal para profesionales.",
            modernSingle: "Plantilla Moderna Simple",
            modernSingleDesc: "Estilo contemporáneo con líneas limpias.",
            creativeTwo: "Plantilla Creativa Dos Columnas",
            creativeTwoDesc: "Destácate con elementos creativos.",
            elegantSingle: "Plantilla Elegante Simple",
            elegantSingleDesc: "Un diseño atemporal para profesionales.",
            boldTwo: "Plantilla Audaz Dos Columnas",
            boldTwoDesc: "Estilo contemporáneo con líneas limpias.",
            vibrantSingle: "Plantilla Vibrante Simple",
            vibrantSingleDesc: "Destácate con elementos vibrantes.",
            resumeExamplesTitle: "Ejemplos de Currículum",
            teacherExample: "Ejemplo de Currículum de Maestro",
            teacherExampleDesc: "Aprende del currículum de un maestro de escuela primaria certificado, mostrando habilidades de gestión de aula y logros educativos.",
            softwareExample: "Ejemplo de Currículum de Ingeniero de Software",
            softwareExampleDesc: "Ve cómo un ingeniero de software full-stack estructura su currículum con habilidades técnicas, proyectos y logros.",
            marketingExample: "Ejemplo de Currículum de Marketing",
            marketingExampleDesc: "Descubre el currículum de un gerente de marketing digital mostrando habilidades de SEO, redes sociales y optimización de campañas.",
            viewExample: "Ver Ejemplo",
            moreExamples: "Más Ejemplos de Currículum",
            careerBlogTitle: "Blog de Carrera",
            blog1: "Ejemplos de Currículum para 2025 y Guías para Cualquier Trabajo",
            blog1Desc: "Descubre los últimos ejemplos de currículum y guías completas para 2025. Con más de 90 ejemplos cubriendo diversas industrias y roles laborales, esta guía te ayudará a crear un currículum destacado.",
            blog2: "15+ Mejores Herramientas de IA para Buscadores de Empleo en 2025",
            blog2Desc: "Explora las mejores herramientas de IA que pueden revolucionar tu búsqueda de empleo en 2025. Desde optimización de currículum hasta preparación para entrevistas, estas herramientas aprovechan la inteligencia artificial.",
            blog3: "Top 21 Influencers de Carrera a Seguir en 2025",
            blog3Desc: "Aprende de los mejores en la industria siguiendo a estos principales influencers de carrera. Sus conocimientos sobre desarrollo profesional, búsqueda de empleo y crecimiento profesional pueden proporcionar una guía valiosa.",
            readMore: "Leer Más",
            moreBlogs: "Más Blogs",
            aboutUsTitle: "Sobre Nosotros",
            aboutUsDesc: "Bienvenido a Resume Builder, tu plataforma ideal para crear currículums profesionales sin esfuerzo. Nuestra misión es empoderar a los buscadores de empleo con herramientas intuitivas y plantillas impresionantes para destacar en el competitivo mercado laboral. Fundado por Abhi Salunkhe, nos dedicamos a hacer que la construcción de currículums sea accesible y efectiva para todos.",
            contactUs: "Contáctanos",
            feedback: "Comentarios",
            submitFeedback: "Enviar Comentarios",
            copyright: "Copyright &copy; 2025 Resume Builder. Todos los derechos reservados. Hecho por Abhi Salunkhe",
            step1: "Inicia Sesión en tu Cuenta: Comienza iniciando sesión en tu cuenta usando tu correo electrónico y contraseña registrados. Si no tienes una cuenta, haz clic en \"Iniciar Sesión\" y luego en \"Registrarse\" para crear una.",
            step2: "Haz Clic en \"Crear Currículum\": Una vez iniciada la sesión, haz clic en el botón verde \"Crear Currículum\" en tu panel para comenzar a construir tu currículum.",
            step3: "Completa tu Información de Perfil: Completa tu información básica de perfil incluyendo nombre completo, correo electrónico, teléfono, dirección, y opcionalmente sube una foto profesional y agrega tu perfil de LinkedIn.",
            step4: "Agrega tus Detalles Educativos: Ingresa tu formación educativa incluyendo grado, institución, año de finalización y calificaciones. Haz clic en \"Agregar Otra Educación\" si tienes múltiples grados.",
            step5: "Incluye Experiencia Laboral: Agrega tu experiencia profesional ingresando títulos de trabajo, nombres de compañías, duración del empleo, y descripciones detalladas de tus responsabilidades y logros.",
            step6: "Agrega Pasantías, Proyectos, Actividades y Pasatiempos: Mejora tu currículum con secciones adicionales: Pasantías (experiencias relevantes), Proyectos (personales/profesionales con tecnologías), Actividades (extracurriculares, clubes), Pasatiempos (intereses personales).",
            step7: "Lista tus Habilidades: Ingresa tus habilidades técnicas y blandas, separadas por comas. Esto podría incluir lenguajes de programación, herramientas de software, habilidades de comunicación, etc.",
            step8: "Escribe tu Resumen Profesional: Crea un resumen profesional convincente que resalte tus fortalezas clave, experiencia y objetivos de carrera. Manténlo conciso pero impactante.",
            step9: "Elige y Personaliza tu Plantilla: Navega a través de nuestras 9 plantillas profesionales. Usa filtros para encontrar plantillas por estilo (Clásico, Moderno, Creativo), diseño (Una o Dos Columnas), y preferencia de foto.",
            step10: "Descarga tu Currículum: Previsualiza tu currículum, haz cualquier ajuste final, y descárgalo como un PDF de alta calidad. Tu currículum también se guardará en tu historial para referencia futura."
        },
        fr: {
            welcome: "Bienvenue sur votre Tableau de Bord CV",
            description: "Créez des CV professionnels facilement en utilisant nos outils intuitifs et nos magnifiques modèles.",
            createResume: "Créer un CV",
            calculateAts: "Calculer le Score ATS",
            myAccount: "Mon Compte",
            login: "Connexion",
            resumeExamples: "Exemples de CV",
            careerBlog: "Blog Carrière",
            aboutUs: "À Propos de Nous",
            language: "Langue",
            resumeHistory: "Votre Historique de CV",
            templates: "9 Modèles",
            templatesDesc: "Des designs professionnels à choisir",
            users: "10 000+ Utilisateurs",
            usersDesc: "Fait confiance par des professionnels du monde entier",
            features: "Fonctionnalités :",
            howToCreate: "Comment Créer votre CV",
            resumeTemplates: "Modèles de CV",
            classicSingle: "Modèle Classique Simple",
            classicSingleDesc: "Un design intemporel pour les professionnels.",
            modernTwo: "Modèle Moderne Deux Colonnes",
            modernTwoDesc: "Style contemporain avec des lignes épurées.",
            creativeSingle: "Modèle Créatif Simple",
            creativeSingleDesc: "Détachez-vous avec des éléments créatifs.",
            classicTwo: "Modèle Classique Deux Colonnes",
            classicTwoDesc: "Un design intemporel pour les professionnels.",
            modernSingle: "Modèle Moderne Simple",
            modernSingleDesc: "Style contemporain avec des lignes épurées.",
            creativeTwo: "Modèle Créatif Deux Colonnes",
            creativeTwoDesc: "Détachez-vous avec des éléments créatifs.",
            elegantSingle: "Modèle Élégant Simple",
            elegantSingleDesc: "Un design intemporel pour les professionnels.",
            boldTwo: "Modèle Audacieux Deux Colonnes",
            boldTwoDesc: "Style contemporain avec des lignes épurées.",
            vibrantSingle: "Modèle Vibrant Simple",
            vibrantSingleDesc: "Détachez-vous avec des éléments vibrants.",
            resumeExamplesTitle: "Exemples de CV",
            teacherExample: "Exemple de CV d'Enseignant",
            teacherExampleDesc: "Apprenez du CV d'un enseignant d'école primaire certifié, mettant en valeur les compétences de gestion de classe et les réalisations éducatives.",
            softwareExample: "Exemple de CV d'Ingénieur Logiciel",
            softwareExampleDesc: "Voyez comment un ingénieur logiciel full-stack structure son CV avec des compétences techniques, des projets et des réalisations.",
            marketingExample: "Exemple de CV Marketing",
            marketingExampleDesc: "Découvrez le CV d'un responsable marketing digital mettant en valeur les compétences SEO, réseaux sociaux et optimisation de campagnes.",
            viewExample: "Voir l'Exemple",
            moreExamples: "Plus d'Exemples de CV",
            careerBlogTitle: "Blog Carrière",
            blog1: "Exemples de CV pour 2025 et Guides pour Tout Emploi",
            blog1Desc: "Découvrez les derniers exemples de CV et guides complets pour 2025. Avec plus de 90 exemples couvrant diverses industries et rôles professionnels, ce guide vous aidera à créer un CV remarquable.",
            blog2: "15+ Meilleurs Outils IA pour les Chercheurs d'Emploi en 2025",
            blog2Desc: "Explorez les meilleurs outils IA qui peuvent révolutionner votre recherche d'emploi en 2025. De l'optimisation de CV à la préparation d'entretiens, ces outils exploitent l'intelligence artificielle.",
            blog3: "Top 21 Influenceurs Carrière à Suivre en 2025",
            blog3Desc: "Apprenez des meilleurs de l'industrie en suivant ces principaux influenceurs carrière. Leurs insights sur le développement professionnel, la recherche d'emploi et la croissance professionnelle peuvent fournir des conseils précieux.",
            readMore: "Lire Plus",
            moreBlogs: "Plus de Blogs",
            aboutUsTitle: "À Propos de Nous",
            aboutUsDesc: "Bienvenue sur Resume Builder, votre plateforme de choix pour créer des CV professionnels sans effort. Notre mission est d'autonomiser les chercheurs d'emploi avec des outils intuitifs et des modèles magnifiques pour se démarquer sur le marché du travail compétitif. Fondé par Abhi Salunkhe, nous nous engageons à rendre la création de CV accessible et efficace pour tous.",
            contactUs: "Nous Contacter",
            feedback: "Commentaires",
            submitFeedback: "Envoyer les Commentaires",
            copyright: "Copyright &copy; 2025 Resume Builder. Tous droits réservés. Fait par Abhi Salunkhe",
            step1: "Connectez-vous à votre Compte : Commencez par vous connecter à votre compte en utilisant votre email et mot de passe enregistrés. Si vous n'avez pas de compte, cliquez sur \"Connexion\" puis sur \"S'inscrire\" pour en créer un.",
            step2: "Cliquez sur \"Créer un CV\" : Une fois connecté, cliquez sur le bouton vert \"Créer un CV\" sur votre tableau de bord pour commencer à construire votre CV.",
            step3: "Remplissez vos Informations de Profil : Complétez vos informations de profil de base incluant nom complet, email, téléphone, adresse, et optionnellement téléchargez une photo professionnelle et ajoutez votre profil LinkedIn.",
            step4: "Ajoutez vos Détails Éducatifs : Entrez votre parcours éducatif incluant diplôme, institution, année d'obtention et notes. Cliquez sur \"Ajouter une Autre Éducation\" si vous avez plusieurs diplômes.",
            step5: "Incluez l'Expérience Professionnelle : Ajoutez votre expérience professionnelle en entrant les titres de poste, noms d'entreprises, durée d'emploi, et descriptions détaillées de vos responsabilités et réalisations.",
            step6: "Ajoutez Stages, Projets, Activités et Loisirs : Améliorez votre CV avec des sections supplémentaires : Stages (expériences pertinentes), Projets (personnels/professionnels avec technologies), Activités (extracurriculaires, clubs), Loisirs (intérêts personnels).",
            step7: "Listez vos Compétences : Entrez vos compétences techniques et douces, séparées par des virgules. Cela pourrait inclure des langages de programmation, outils logiciels, compétences de communication, etc.",
            step8: "Rédigez votre Résumé Professionnel : Créez un résumé professionnel convaincant qui met en valeur vos forces clés, expérience et objectifs de carrière. Gardez-le concis mais impactant.",
            step9: "Choisissez et Personnalisez votre Modèle : Parcourez nos 9 modèles professionnels. Utilisez des filtres pour trouver des modèles par style (Classique, Moderne, Créatif), mise en page (Une ou Deux Colonnes), et préférence de photo.",
            step10: "Téléchargez votre CV : Prévisualisez votre CV, faites tout ajustement final, et téléchargez-le en PDF haute qualité. Votre CV sera également sauvegardé dans votre historique pour référence future."
        },
        de: {
            welcome: "Willkommen auf Ihrem Lebenslauf-Dashboard",
            description: "Erstellen Sie professionelle Lebensläufe mühelos mit unseren intuitiven Tools und atemberaubenden Vorlagen.",
            createResume: "Lebenslauf Erstellen",
            calculateAts: "ATS-Score Berechnen",
            myAccount: "Mein Konto",
            login: "Anmelden",
            resumeExamples: "Lebenslauf-Beispiele",
            careerBlog: "Karriere-Blog",
            aboutUs: "Über Uns",
            language: "Sprache",
            resumeHistory: "Ihr Lebenslauf-Verlauf",
            templates: "9 Vorlagen",
            templatesDesc: "Professionelle Designs zur Auswahl",
            users: "10.000+ Benutzer",
            usersDesc: "Vertraut von Fachleuten weltweit",
            features: "Funktionen:",
            howToCreate: "Wie Sie Ihren Lebenslauf Erstellen",
            resumeTemplates: "Lebenslauf-Vorlagen",
            classicSingle: "Klassische Einzelvorlage",
            classicSingleDesc: "Ein zeitloses Design für Fachleute.",
            modernTwo: "Moderne Zweispalten-Vorlage",
            modernTwoDesc: "Zeitgenössischer Stil mit klaren Linien.",
            creativeSingle: "Kreative Einzelvorlage",
            creativeSingleDesc: "Stechen Sie mit kreativen Elementen hervor.",
            classicTwo: "Klassische Zweispalten-Vorlage",
            classicTwoDesc: "Ein zeitloses Design für Fachleute.",
            modernSingle: "Moderne Einzelvorlage",
            modernSingleDesc: "Zeitgenössischer Stil mit klaren Linien.",
            creativeTwo: "Kreative Zweispalten-Vorlage",
            creativeTwoDesc: "Stechen Sie mit kreativen Elementen hervor.",
            elegantSingle: "Elegante Einzelvorlage",
            elegantSingleDesc: "Ein zeitloses Design für Fachleute.",
            boldTwo: "Kühne Zweispalten-Vorlage",
            boldTwoDesc: "Zeitgenössischer Stil mit klaren Linien.",
            vibrantSingle: "Lebhafte Einzelvorlage",
            vibrantSingleDesc: "Stechen Sie mit lebhaften Elementen hervor.",
            resumeExamplesTitle: "Lebenslauf-Beispiele",
            teacherExample: "Lehrer-Lebenslauf-Beispiel",
            teacherExampleDesc: "Lernen Sie von einem zertifizierten Grundschullehrer-Lebenslauf, der Klassenführungsfähigkeiten und pädagogische Errungenschaften zeigt.",
            softwareExample: "Software-Ingenieur-Lebenslauf-Beispiel",
            softwareExampleDesc: "Sehen Sie, wie ein Full-Stack-Software-Ingenieur seinen Lebenslauf mit technischen Fähigkeiten, Projekten und Errungenschaften strukturiert.",
            marketingExample: "Marketing-Lebenslauf-Beispiel",
            marketingExampleDesc: "Entdecken Sie den Lebenslauf eines Digital-Marketing-Managers, der SEO, soziale Medien und Kampagnenoptimierungsfähigkeiten zeigt.",
            viewExample: "Beispiel Ansehen",
            moreExamples: "Mehr Lebenslauf-Beispiele",
            careerBlogTitle: "Karriere-Blog",
            blog1: "Lebenslauf-Beispiele für 2025 und Leitfäden für Jede Stelle",
            blog1Desc: "Entdecken Sie die neuesten Lebenslauf-Beispiele und umfassenden Leitfäden für 2025. Mit über 90 Beispielen, die verschiedene Branchen und Berufsrollen abdecken, hilft Ihnen dieser Leitfaden, einen herausragenden Lebenslauf zu erstellen.",
            blog2: "15+ Beste KI-Tools für Stellensuchende in 2025",
            blog2Desc: "Erkunden Sie die besten KI-Tools, die Ihre Stellensuche in 2025 revolutionieren können. Von Lebenslauf-Optimierung bis Interview-Vorbereitung nutzen diese Tools künstliche Intelligenz.",
            blog3: "Top 21 Karriere-Influencer zum Folgen in 2025",
            blog3Desc: "Lernen Sie von den Besten der Branche, indem Sie diesen Top-Karriere-Influencern folgen. Ihre Einblicke in die berufliche Entwicklung, Stellensuche und berufliches Wachstum können wertvolle Anleitung bieten.",
            readMore: "Mehr Lesen",
            moreBlogs: "Mehr Blogs",
            aboutUsTitle: "Über Uns",
            aboutUsDesc: "Willkommen bei Resume Builder, Ihrer Anlaufstelle für die mühelose Erstellung professioneller Lebensläufe. Unsere Mission ist es, Stellensuchende mit intuitiven Tools und atemberaubenden Vorlagen zu stärken, um im wettbewerbsintensiven Arbeitsmarkt hervorzustechen. Gegründet von Abhi Salunkhe, widmen wir uns der Zugänglichkeit und Wirksamkeit der Lebenslauf-Erstellung für alle.",
            contactUs: "Kontaktieren Sie Uns",
            feedback: "Feedback",
            submitFeedback: "Feedback Senden",
            copyright: "Copyright &copy; 2025 Resume Builder. Alle Rechte vorbehalten. Erstellt von Abhi Salunkhe",
            step1: "Melden Sie sich in Ihrem Konto an: Beginnen Sie, indem Sie sich mit Ihrer registrierten E-Mail und Passwort in Ihrem Konto anmelden. Wenn Sie kein Konto haben, klicken Sie auf \"Anmelden\" und dann auf \"Registrieren\", um eines zu erstellen.",
            step2: "Klicken Sie auf \"Lebenslauf Erstellen\": Nach der Anmeldung klicken Sie auf die grüne Schaltfläche \"Lebenslauf Erstellen\" auf Ihrem Dashboard, um mit dem Erstellen Ihres Lebenslaufs zu beginnen.",
            step3: "Füllen Sie Ihre Profilinformationen aus: Vervollständigen Sie Ihre grundlegenden Profilinformationen einschließlich vollständiger Name, E-Mail, Telefon, Adresse und optional laden Sie ein professionelles Foto hoch und fügen Sie Ihr LinkedIn-Profil hinzu.",
            step4: "Fügen Sie Ihre Bildungsdetails hinzu: Geben Sie Ihren Bildungshintergrund ein, einschließlich Abschluss, Institution, Abschlussjahr und Noten. Klicken Sie auf \"Weitere Bildung Hinzufügen\", wenn Sie mehrere Abschlüsse haben.",
            step5: "Fügen Sie Berufserfahrung hinzu: Fügen Sie Ihre berufliche Erfahrung hinzu, indem Sie Jobtitel, Firmennamen, Beschäftigungsdauer und detaillierte Beschreibungen Ihrer Verantwortlichkeiten und Errungenschaften eingeben.",
            step6: "Fügen Sie Praktika, Projekte, Aktivitäten und Hobbys hinzu: Verbessern Sie Ihren Lebenslauf mit zusätzlichen Abschnitten: Praktika (relevante Erfahrungen), Projekte (persönlich/beruflich mit Technologien), Aktivitäten (außerschulisch, Vereine), Hobbys (persönliche Interessen).",
            step7: "Listen Sie Ihre Fähigkeiten auf: Geben Sie Ihre technischen und Soft Skills ein, getrennt durch Kommas. Dies könnte Programmiersprachen, Software-Tools, Kommunikationsfähigkeiten usw. umfassen.",
            step8: "Schreiben Sie Ihre berufliche Zusammenfassung: Erstellen Sie eine überzeugende berufliche Zusammenfassung, die Ihre wichtigsten Stärken, Erfahrungen und Karriereziele hervorhebt. Halten Sie sie prägnant, aber wirkungsvoll.",
            step9: "Wählen und passen Sie Ihre Vorlage an: Durchsuchen Sie unsere 9 professionellen Vorlagen. Verwenden Sie Filter, um Vorlagen nach Stil (Klassisch, Modern, Kreativ), Layout (Einzel- oder Zweispalten) und Foto-Präferenz zu finden.",
            step10: "Laden Sie Ihren Lebenslauf herunter: Vorschau Ihres Lebenslaufs, nehmen Sie letzte Anpassungen vor und laden Sie ihn als hochwertiges PDF herunter. Ihr Lebenslauf wird auch in Ihrem Verlauf für zukünftige Referenz gespeichert."
        },
        zh: {
            welcome: "欢迎来到您的简历仪表板",
            description: "使用我们的直观工具和令人惊叹的模板轻松构建专业简历。",
            createResume: "创建简历",
            calculateAts: "计算ATS分数",
            myAccount: "我的账户",
            login: "登录",
            resumeExamples: "简历示例",
            careerBlog: "职业博客",
            aboutUs: "关于我们",
            language: "语言",
            resumeHistory: "您的简历历史",
            templates: "9个模板",
            templatesDesc: "可供选择的职业设计",
            users: "10,000+ 用户",
            usersDesc: "受到全球专业人士的信任",
            features: "功能：",
            howToCreate: "如何创建您的简历",
            resumeTemplates: "简历模板",
            classicSingle: "经典单列模板",
            classicSingleDesc: "专业人士的永恒设计。",
            modernTwo: "现代双列模板",
            modernTwoDesc: "具有清晰线条的当代风格。",
            creativeSingle: "创意单列模板",
            creativeSingleDesc: "用创意元素脱颖而出。",
            classicTwo: "经典双列模板",
            classicTwoDesc: "专业人士的永恒设计。",
            modernSingle: "现代单列模板",
            modernSingleDesc: "具有清晰线条的当代风格。",
            creativeTwo: "创意双列模板",
            creativeTwoDesc: "用创意元素脱颖而出。",
            elegantSingle: "优雅单列模板",
            elegantSingleDesc: "专业人士的永恒设计。",
            boldTwo: "大胆双列模板",
            boldTwoDesc: "具有清晰线条的当代风格。",
            vibrantSingle: "生动单列模板",
            vibrantSingleDesc: "用生动元素脱颖而出。",
            resumeExamplesTitle: "简历示例",
            teacherExample: "教师简历示例",
            teacherExampleDesc: "从一位认证的小学教师简历中学习，展示课堂管理技能和教育成就。",
            softwareExample: "软件工程师简历示例",
            softwareExampleDesc: "看看全栈软件工程师如何用技术技能、项目和成就来构建简历。",
            marketingExample: "营销简历示例",
            marketingExampleDesc: "发现数字营销经理的简历，展示SEO、社交媒体和活动优化技能。",
            viewExample: "查看示例",
            moreExamples: "更多简历示例",
            careerBlogTitle: "职业博客",
            blog1: "2025年简历示例和任何工作的指南",
            blog1Desc: "发现2025年的最新简历示例和全面指南。涵盖各种行业和职业角色的90多个示例，本指南将帮助您创建一个出色的简历。",
            blog2: "2025年求职者最佳15+ AI工具",
            blog2Desc: "探索可以彻底改变您2025年求职的最佳AI工具。从简历优化到面试准备，这些工具利用人工智能。",
            blog3: "2025年要关注的顶级21位职业影响者",
            blog3Desc: "通过关注这些顶级职业影响者向行业最佳学习。他们对职业发展、求职和专业成长的见解可以提供宝贵的指导。",
            readMore: "阅读更多",
            moreBlogs: "更多博客",
            aboutUsTitle: "关于我们",
            aboutUsDesc: "欢迎来到Resume Builder，您轻松创建专业简历的首选平台。我们的使命是赋权求职者使用直观工具和令人惊叹的模板，在竞争激烈的就业市场中脱颖而出。由Abhi Salunkhe创立，我们致力于使简历构建对所有人来说都易于访问和有效。",
            contactUs: "联系我们",
            feedback: "反馈",
            submitFeedback: "提交反馈",
            copyright: "版权 &copy; 2025 Resume Builder。保留所有权利。由Abhi Salunkhe制作",
            step1: "登录您的账户：首先使用您的注册电子邮件和密码登录您的账户。如果您没有账户，请点击\"登录\"然后\"注册\"创建一个。",
            step2: "点击\"创建简历\"：登录后，点击仪表板上的绿色\"创建简历\"按钮开始构建您的简历。",
            step3: "填写您的个人资料信息：完成您的基本个人资料信息，包括全名、电子邮件、电话、地址，并可选上传专业照片并添加您的LinkedIn个人资料。",
            step4: "添加您的教育详情：输入您的教育背景，包括学位、机构、完成年份和成绩。如果您有多个学位，请点击\"添加另一个教育\"。",
            step5: "包括工作经验：通过输入职位名称、公司名称、就业持续时间以及您的责任和成就的详细描述来添加您的专业经验。",
            step6: "添加实习、项目、活动和爱好：通过附加部分增强您的简历：实习（相关经验）、项目（个人/专业与技术）、活动（课外活动、俱乐部）、爱好（个人兴趣）。",
            step7: "列出您的技能：输入您的技术技能和软技能，用逗号分隔。这可能包括编程语言、软件工具、沟通技能等。",
            step8: "撰写您的专业总结：撰写一个引人注目的专业总结，突出您的关键优势、经验和职业目标。保持简洁但有影响力。",
            step9: "选择并自定义您的模板：浏览我们的9个专业模板。使用过滤器按风格（经典、现代、创意）、布局（单列或双列）和照片偏好查找模板。",
            step10: "下载您的简历：预览您的简历，进行任何最终调整，并以高质量PDF下载。您的简历也将保存到历史记录中以供将来参考。"
        }
    };

    // Function to apply translations
    function applyTranslations(lang) {
        const t = translations[lang];
        if (!t) return;

        // Update main elements
        const username = localStorage.getItem('username') || 'User';
        $('h2').text(t.welcome.replace('{username}', username));
        $('.lead.text-muted').text(t.description);
        $('#createResumeBtn').html(`<i class="fas fa-plus-circle me-2"></i>${t.createResume}`);
        $('#calculateAtsBtn').html(`<i class="fas fa-calculator me-2"></i>${t.calculateAts}`);
        $('#accountLink').text(t.myAccount);
        $('a[href="login.html"]').first().text(t.login);
        $('#resumeExamplesDropdown').text(t.resumeExamples);
        $('#careerBlogDropdown').html(`<i class="fa-solid fa-blog"></i> ${t.careerBlog}`);
        $('a[href="#about"]').text(t.aboutUs);
        $('#languageDropdown').html(`<i class="fas fa-globe"></i> ${t.language}`);

        // Update history section
        $('#historySection h3').text(t.resumeHistory);

        // Update stats cards
        $('.stats-card h5').first().html(`<a href="#temp" style="text-decoration: none;" >${t.templates}</a>`);
        $('.stats-card p').first().text(t.templatesDesc);
        $('.stats-card h5').last().text(t.users);
        $('.stats-card p').last().text(t.usersDesc);



        // Update how to create section
        $('#temp').prev().find('h3').text(t.howToCreate);
        $('.list-group-item strong').eq(0).text(t.step1.split(':')[0] + ':');
        $('.list-group-item').eq(0).contents().filter(function() { return this.nodeType === 3; }).first().replaceWith(t.step1.split(':')[1]);
        $('.list-group-item strong').eq(1).text(t.step2.split(':')[0] + ':');
        $('.list-group-item').eq(1).contents().filter(function() { return this.nodeType === 3; }).first().replaceWith(t.step2.split(':')[1]);
        $('.list-group-item strong').eq(2).text(t.step3.split(':')[0] + ':');
        $('.list-group-item').eq(2).contents().filter(function() { return this.nodeType === 3; }).first().replaceWith(t.step3.split(':')[1]);
        $('.list-group-item strong').eq(3).text(t.step4.split(':')[0] + ':');
        $('.list-group-item').eq(3).contents().filter(function() { return this.nodeType === 3; }).first().replaceWith(t.step4.split(':')[1]);
        $('.list-group-item strong').eq(4).text(t.step5.split(':')[0] + ':');
        $('.list-group-item').eq(4).contents().filter(function() { return this.nodeType === 3; }).first().replaceWith(t.step5.split(':')[1]);
        $('.list-group-item strong').eq(5).text(t.step6.split(':')[0] + ':');
        $('.list-group-item').eq(5).contents().filter(function() { return this.nodeType === 3; }).first().replaceWith(t.step6.split(':')[1]);
        $('.list-group-item strong').eq(6).text(t.step7.split(':')[0] + ':');
        $('.list-group-item').eq(6).contents().filter(function() { return this.nodeType === 3; }).first().replaceWith(t.step7.split(':')[1]);
        $('.list-group-item strong').eq(7).text(t.step8.split(':')[0] + ':');
        $('.list-group-item').eq(7).contents().filter(function() { return this.nodeType === 3; }).first().replaceWith(t.step8.split(':')[1]);
        $('.list-group-item strong').eq(8).text(t.step9.split(':')[0] + ':');
        $('.list-group-item').eq(8).contents().filter(function() { return this.nodeType === 3; }).first().replaceWith(t.step9.split(':')[1]);
        $('.list-group-item strong').eq(9).text(t.step10.split(':')[0] + ':');
        $('.list-group-item').eq(9).contents().filter(function() { return this.nodeType === 3; }).first().replaceWith(t.step10.split(':')[1]);

        // Removed translations for resume templates, resume examples, and career blog sections to allow HTML changes to reflect

        // Update about us section
        $('#about h3').text(t.aboutUsTitle);
        $('#about p').text(t.aboutUsDesc);
        $('.col-md-6 h4').first().text(t.contactUs);
        $('.col-md-6 h4').last().text(t.feedback);
        $('button[type="submit"]').text(t.submitFeedback);
        $('footer p').text(t.copyright);
    }

    // Load saved language on page load
    const savedLang = localStorage.getItem('selectedLanguage') || 'en';
    applyTranslations(savedLang);

    // Language dropdown event handlers
    $('.dropdown-item[data-lang]').on('click', function(e) {
        e.preventDefault();
        const selectedLang = $(this).data('lang');
        localStorage.setItem('selectedLanguage', selectedLang);
        applyTranslations(selectedLang);
    });

    // Calculate and update progress bar based on history
    const history = JSON.parse(localStorage.getItem('resumeHistory')) || [];
    const progress = history.length > 0 ? 100 : 0;
    $('.progress-bar').css('width', progress + '%').attr('aria-valuenow', progress).text(progress + '% Complete');

    // Create Resume button click
    $('#createResumeBtn').on('click', function() {
        window.location.href = 'create-resume.html';
    });

    // Create Cover Letter button click
    $('#createCoverLetterBtn').on('click', function() {
        window.location.href = 'create-cover-letter.html';
    });

    // Create CV button click
    $('#createCvBtn').on('click', function() {
        window.location.href = 'create-cv.html';
    });

    // Calculate ATS Score button click
    $('#calculateAtsBtn').on('click', function() {
        window.location.href = 'ats-score.html';
    });

    // Account dropdown options
    $('#loginOption').on('click', function(e) {
        e.preventDefault();
        window.location.href = 'login.html';
    });

    $('#logoutOption').on('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('loggedIn');
        localStorage.removeItem('username');
        window.location.href = 'login.html';
    });

    // Feedback form submit
    $('form').on('submit', function(e) {
        e.preventDefault();
        const feedbackText = $(this).find('textarea').val();
        if (feedbackText.trim() === '') {
            alert('Please enter your feedback before submitting.');
            return;
        }

        // EmailJS configuration
        const serviceID = 'service_8pal136';
        const templateID = 'template_h4sxn1q';
        const publicKey = 'rOsTtQcawYs_gH_ej';

        const templateParams = {
            name: localStorage.getItem('username') || 'Anonymous User',
            message: feedbackText,
            email: 'abhisalunkhe0709@gmail.com'
        };

        emailjs.send(serviceID, templateID, templateParams, publicKey)
            .then(function(response) {
                alert('Feedback submitted successfully! Thank you.');
                $('form').find('textarea').val('');
            }, function(error) {
                alert('Failed to send feedback. Please try again later.');
                console.error('EmailJS error:', error);
            });
    });

    // Display history
    function displayHistory() {
        const history = JSON.parse(localStorage.getItem('resumeHistory')) || [];
        if (history.length > 0) {
            $('#historySection').show();
            let html = '<ul class="list-group">';
            history.forEach((item, index) => {
                const date = new Date(item.date).toLocaleDateString();
                html += `<li class="list-group-item d-flex justify-content-between align-items-center">
                    Resume created on ${date} using Template ${item.template}
                    <button class="btn btn-danger btn-sm delete-history" data-index="${index}">Delete</button>
                </li>`;
            });
            html += '</ul>';
            $('#historyList').html(html);
        } else {
            $('#historySection').hide();
        }
    }

    // Display cover letter history
    function displayCoverLetterHistory() {
        const history = JSON.parse(localStorage.getItem('coverLetterHistory')) || [];
        if (history.length > 0) {
            $('#coverLetterHistorySection').show();
            let html = '<ul class="list-group">';
            history.forEach((item, index) => {
                const date = new Date(item.date).toLocaleDateString();
                html += `<li class="list-group-item d-flex justify-content-between align-items-center">
                    Cover Letter created on ${date} using Template ${item.template}
                    <button class="btn btn-danger btn-sm delete-cover-letter-history" data-index="${index}">Delete</button>
                </li>`;
            });
            html += '</ul>';
            $('#coverLetterHistoryList').html(html);
        } else {
            $('#coverLetterHistorySection').hide();
        }
    }

    // Display CV history
    function displayCvHistory() {
        const history = JSON.parse(localStorage.getItem('cvHistory')) || [];
        if (history.length > 0) {
            $('#cvHistorySection').show();
            let html = '<ul class="list-group">';
            history.forEach((item, index) => {
                const date = new Date(item.date).toLocaleDateString();
                html += `<li class="list-group-item d-flex justify-content-between align-items-center">
                    CV created on ${date} using Template ${item.template}
                    <button class="btn btn-danger btn-sm delete-cv-history" data-index="${index}">Delete</button>
                </li>`;
            });
            html += '</ul>';
            $('#cvHistoryList').html(html);
        } else {
            $('#cvHistorySection').hide();
        }
    }

    displayHistory();
    displayCoverLetterHistory();
    displayCvHistory();

    // Delete history item
    $(document).on('click', '.delete-history', function() {
        const index = $(this).data('index');
        const history = JSON.parse(localStorage.getItem('resumeHistory')) || [];
        history.splice(index, 1);
        localStorage.setItem('resumeHistory', JSON.stringify(history));
        displayHistory();
    });

    // Delete cover letter history item
    $(document).on('click', '.delete-cover-letter-history', function() {
        const index = $(this).data('index');
        const history = JSON.parse(localStorage.getItem('coverLetterHistory')) || [];
        history.splice(index, 1);
        localStorage.setItem('coverLetterHistory', JSON.stringify(history));
        displayCoverLetterHistory();
    });

    // Delete CV history item
    $(document).on('click', '.delete-cv-history', function() {
        const index = $(this).data('index');
        const history = JSON.parse(localStorage.getItem('cvHistory')) || [];
        history.splice(index, 1);
        localStorage.setItem('cvHistory', JSON.stringify(history));
        displayCvHistory();
    });

    // Theme toggle functionality is now handled globally in app.js

    // Smooth scroll for About Us link
    $('a[href="#about"]').on('click', function(e) {
        e.preventDefault();
        const target = $('#about');
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 70 // Adjust for navbar height
            }, 800);
        }
    });


});
