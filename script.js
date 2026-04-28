// Зміна стилю шапки при скролі
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.style.padding = '12px 0';
    nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
  } else {
    nav.style.padding = '18px 0';
    nav.style.boxShadow = 'none';
  }
});
// Переключение ролей на странице авторизации
const roleButtons = document.querySelectorAll('.role-btn');

roleButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Убираем класс active у всех кнопок
    roleButtons.forEach(btn => btn.classList.remove('active'));
    // Добавляем класс active нажатой кнопке
    button.classList.add('active');
    
    // Здесь позже можно будет добавить логику изменения формы:
    // if(button.innerText.includes("Преподаватель")) { ... }
  });
});
function handleLogin() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  if (!email || !password) {
    alert('Будь ласка, заповніть всі поля.');
    return;
  }

  alert('Вхід успішний! 🎉');
}
function handleRegister() {
  const firstname = document.getElementById('firstname').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const password2 = document.getElementById('password2').value;

  if (!firstname || !email || !password || !password2) {
    alert('Будь ласка, заповніть всі поля.');
    return;
  }
  if (password.length < 8) {
    alert('Пароль має бути щонайменше 8 символів.');
    return;
  }
  if (password !== password2) {
    alert('Паролі не співпадають.');
    return;
  }
  // Тут буде логіка реєстрації
  alert('Акаунт створено успішно! 🎉 Ласкаво просимо до StudyUp!');
}
document.addEventListener('DOMContentLoaded', () => {

    // === 1. ЛОГИКА ПЕРЕКЛЮЧЕНИЯ ТАБОВ (ВХОД / РЕГИСТРАЦИЯ) ===
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form');
    // === 5. АКОРДЕОН ДЛЯ ПРОГРАМИ КУРСУ ===
    const syllabusButtons = document.querySelectorAll('.syllabus-btn');

    syllabusButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Перемикаємо клас active для кнопки (щоб стрілочка крутилася)
            this.classList.toggle('active');
            
            // Знаходимо контент, який йде одразу після кнопки
            const content = this.nextElementSibling;
            
            // Плавно відкриваємо/закриваємо
            if (content.style.maxHeight) {
                content.style.maxHeight = null; // Закриваємо
            } else {
                content.style.maxHeight = content.scrollHeight + "px"; // Відкриваємо на потрібну висоту
            }
        });
    });

    if (authTabs.length > 0) {
        authTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                authTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                const target = tab.getAttribute('data-target'); 
                
                authForms.forEach(form => {
                    if (form.id.includes(target)) {
                        form.classList.add('active-form');
                    } else {
                        form.classList.remove('active-form');
                    }
                });
            });
        });
    }

    // === 2. ЛОГИКА ПЕРЕКЛЮЧЕНИЯ РОЛЕЙ (ПРЕПОДАВАТЕЛЬ / УЧЕНИК) ===
    const roleButtons = document.querySelectorAll('.role-btn');

    if (roleButtons.length > 0) {
        roleButtons.forEach(button => {
            button.addEventListener('click', () => {
                roleButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            });
        });
    }


    // === 3. ВРЕМЕННАЯ АВТОРИЗАЦИЯ И СОХРАНЕНИЕ ДАННЫХ ===
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    const handleAuthSubmit = (event) => {
        event.preventDefault(); 

        const activeRoleBtn = document.querySelector('.role-btn.active');
        let selectedRole = 'student';
        if (activeRoleBtn && activeRoleBtn.innerText.includes('Викладач')) {
            selectedRole = 'teacher';
        }

        const activeForm = document.querySelector('.auth-form.active-form');
        let firstName = "Користувач";
        let lastName = "";

        // Если мы на форме регистрации, считываем Имя и Фамилию
        if (activeForm && activeForm.id === 'register-form') {
            const textInputs = activeForm.querySelectorAll('input[type="text"]');
            if (textInputs.length >= 2) {
                firstName = textInputs[0].value.trim();
                lastName = textInputs[1].value.trim();
            }
        } else {
            // Если это просто вход, берем имя из памяти (или стандартное)
            firstName = localStorage.getItem('userFirstName') || "Студент";
            lastName = localStorage.getItem('userLastName') || "";
        }

        // Сохраняем данные в локальную память браузера
        localStorage.setItem('userFirstName', firstName);
        localStorage.setItem('userLastName', lastName);
        localStorage.setItem('userRole', selectedRole);

        // Редирект
        if (selectedRole === 'student') {
            window.location.href = 'dashboard.html';
        } else {
            window.location.href = 'teacher-dashboard.html';
        }
    };

    if (loginForm) loginForm.addEventListener('submit', handleAuthSubmit);
    if (registerForm) registerForm.addEventListener('submit', handleAuthSubmit);


    // === 4. ОТОБРАЖЕНИЕ ИМЕНИ В ЛИЧНОМ КАБИНЕТЕ ===
    // Проверяем, находимся ли мы на странице кабинета (по классу body)
    if (document.querySelector('.dashboard-body')) {
        const savedFirstName = localStorage.getItem('userFirstName');
        const savedLastName = localStorage.getItem('userLastName');
        const savedRole = localStorage.getItem('userRole');

        if (savedFirstName) {
            // А. Обновляем главное приветствие
            const greetingEl = document.querySelector('.dashboard-header h2');
            if (greetingEl) {
                if (savedRole === 'teacher') {
                    greetingEl.innerText = `Вітаю, пане/пані ${savedFirstName}! 👨‍🏫`;
                } else {
                    greetingEl.innerText = `Привіт, ${savedFirstName}! 👋`;
                }
            }

            // Б. Обновляем имя в боковом меню
            const sidebarName = document.querySelector('.user-name');
            if (sidebarName) {
                sidebarName.innerText = savedFirstName;
            }

            // В. Делаем инициалы для аватарки (Например: Денис Соколов -> ДС)
            const avatarEl = document.querySelector('.user-avatar');
            if (avatarEl) {
                let initials = savedFirstName.charAt(0).toUpperCase();
                if (savedLastName) {
                    initials += savedLastName.charAt(0).toUpperCase();
                }
                avatarEl.innerText = initials;
            }
        }
    }
});
const allCourses = {
    "python": {
        title: "Python для початківців",
        icon: "💻",
        level: "Початковий",
        price: "Безкоштовно",
        desc: "Опануй Python з нуля...",
        lessons: "28 уроків"
    },
    "UI/UX-дизайн": {
        title: "UI/UX-дизайн у Figma",
        icon: "🎨",
        level: "Середній",
        price: "Безкоштовно",
        desc: "Навчись малювати інтерфейси...",
        lessons: "32 уроки"
    },
    "Digital Маркетинг": {
        title: "Digital Маркетинг",
        icon: "🎨",
        level: "Середній",
        price: "Безкоштовно",
        desc: "SMM, SEO, таргетована реклама ....",
        lessons: "32 уроки"
        },
    "Вища математика": {
        title: "Вища математика",
        icon: "🎨",
        level: "Середній",
        price: "Безкоштовно",
        desc: "Математичний аналіз, лінійна алгебра",
        lessons: "32 уроки"
        },
    "Frontend: HTML, CSS, JS": {
        title: "Frontend: HTML, CSS, JS",
        icon: "🎨",
        level: "Середній",
        price: "Безкоштовно",
        desc: "Створюй сучасні веб-сайти. Зверстай своє",
        lessons: "32 уроки"
        },
    "Англійська для IT": {
        title: "Прокачай технічну лексику",
        icon: "🎨",
        level: "Середній",
        price: "Безкоштовно",
        desc: "Прокачай технічну лексику....",
        lessons: "32 уроки"
        },
    "Data Science та Аналітика": {
        title: "Робота з великими даними. ",
        icon: "🎨",
        level: "Середній",
        price: "Безкоштовно",
        desc: "Основи SQL, Pandas, Matplotlib та побудова моделей.",
        lessons: "32 уроки"
        },
    "3D-моделювання у Blenderdesign": {
        title: "Створення 3D-об'єктів",
        icon: "🎨",
        level: "Середній",
        price: "Безкоштовно",
        desc: "Налаштування освітлення, текстурування та анімація.",
        lessons: "32 уроки"

    }
};
function loadCourseDetails() {
    // 1. Получаем ID из URL (например, 'python')
    const params = new URLSearchParams(window.location.search);
    const courseId = params.get('id');

    // 2. Берем данные из нашего массива
    const data = allCourses[courseId];

    if (data) {
        // 3. Подставляем данные в HTML (используем ID, которые мы создали ранее)
        document.getElementById('course-title').innerText = data.title;
        document.getElementById('course-icon').innerText = data.icon;
        document.getElementById('course-level').innerText = "Рівень: " + data.level;
        document.getElementById('course-price').innerText = data.price;
        document.getElementById('course-short-desc').innerText = data.desc;
        document.getElementById('course-lessons').innerText = "📚 " + data.lessons;
    }
}

// Запускаем, если мы на странице деталей
if (document.getElementById('course-title')) {
    loadCourseDetails();
}
