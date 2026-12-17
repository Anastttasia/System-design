import React, { useState } from 'react';
import { UiNavbar, UiCard, UiAccordion, UiInput } from 'net-ui-1';
import styles from './App.module.css';

type UiNavbarItem = React.ComponentProps<typeof UiNavbar>['items'][number];
type UiAccordionItem = React.ComponentProps<typeof UiAccordion>['items'][number];


const NAV_ITEMS: UiNavbarItem[] = [
  { id: 'features', label: 'Преимущества', href: '#features', active: true },
  { id: 'pricing', label: 'Тарифы', href: '#pricing' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
  { id: 'contact', label: 'Заявка', href: '#contact' },
];

const FEATURES = [
  {
    id: 'speed',
    badge: 'Производительность',
    title: 'Мгновенный запуск',
    description: 'Готовая облачная инфраструктура развёртывается за 5 минут без сложной настройки серверов.',
  },
  {
    id: 'analytics',
    badge: 'Аналитика',
    title: 'Отчёты в реальном времени',
    description: 'Отслеживайте конверсию, нагрузку и ключевые метрики продукта на едином дашборде.',
  },
  {
    id: 'security',
    badge: 'Безопасность',
    title: 'Защита данных 24/7',
    description: 'Ежедневное резервное копирование, шифрование трафика и контроль прав доступа для команды.',
  },
];

const FAQ_ITEMS: UiAccordionItem[] = [
  {
    id: '1',
    question: 'Есть ли бесплатный тестовый период?',
    answer: 'Да, все новые команды получают 14 дней бесплатного доступа ко всем функциям тарифа Pro.',
  },
  {
    id: '2',
    question: 'Можно ли сменить тариф в любой момент?',
    answer: 'Да, перейти на другой тариф или отменить подписку можно в настройках личного кабинета в один клик.',
  },
  {
    id: '3',
    question: 'Как подключить команду к проекту?',
    answer: 'Отправьте приглашение по email из панели администратора — коллеги получат доступ сразу после регистрации.',
  },
];

export function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.includes('@')) {
      setEmailError('Введите корректный email');
      return;
    }

    setEmailError('');
    setIsSubmitted(true);
    setName('');
    setEmail('');
  };

  return (
    <div className={styles.page}>
      <UiNavbar
        logo="Vladikina Anastasiia"
        items={NAV_ITEMS}
        sticky
        actions={
          <a href="#contact" className={styles.primaryBtn}>
            Начать бесплатно
          </a>
        }
      />

      <main>
        {/* Hero-секция */}
        <section className={styles.hero}>
          <div className={styles.container}>
            <span className={styles.heroBadge}>Платформа для роста бизнеса</span>
            <h1 className={styles.heroTitle}>Управляйте проектами и аналитикой в одном окне</h1>
            <p className={styles.heroSubtitle}>
              Автоматизируйте рутинные задачи команды, контролируйте метрики и запускайте релизы быстрее.
            </p>
            <div className={styles.heroActions}>
              <a href="#contact" className={styles.primaryBtn}>
                Попробовать 14 дней бесплатно
              </a>
              <a href="#pricing" className={styles.secondaryBtn}>
                Смотреть тарифы
              </a>
            </div>
          </div>
        </section>

        {/* Преимущества */}
        <section id="features" className={styles.section}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Почему выбирают нас</h2>
            <div className={styles.grid}>
              {FEATURES.map((item) => (
                <UiCard
                  key={item.id}
                  badge={item.badge}
                  title={item.title}
                  description={item.description}
                  variant="outlined"
                  hoverable
                />
              ))}
            </div>
          </div>
        </section>

        {/* Тарифы */}
        <section id="pricing" className={`${styles.section} ${styles.sectionAlt}`}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Простые и прозрачные тарифы</h2>
            <div className={styles.grid}>
              <UiCard
                title="Старт"
                description="Для небольших команд и проверки гипотез на старте проекта."
                variant="outlined"
                footer={
                  <>
                    <strong className={styles.price}>0 ₽ / мес</strong>
                    <a href="#contact" className={styles.secondaryBtn}>
                      Выбрать
                    </a>
                  </>
                }
              >
                <ul className={styles.planList}>
                  <li>До 3 участников</li>
                  <li>2 активных проекта</li>
                  <li>Базовая аналитика</li>
                </ul>
              </UiCard>

              <UiCard
                badge="Популярный"
                title="Команда Pro"
                description="Для растущих компаний с повышенными требованиями к скорости и поддержке."
                variant="elevated"
                hoverable
                footer={
                  <>
                    <strong className={styles.price}>2 990 ₽ / мес</strong>
                    <a href="#contact" className={styles.primaryBtn}>
                      Выбрать
                    </a>
                  </>
                }
              >
                <ul className={styles.planList}>
                  <li>Неограниченно участников</li>
                  <li>Любое число проектов</li>
                  <li>Приоритетная поддержка 24/7</li>
                </ul>
              </UiCard>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className={styles.section}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Частые вопросы</h2>
            <div className={styles.centeredBlock}>
              <UiAccordion items={FAQ_ITEMS} defaultOpenIds={['1']} />
            </div>
          </div>
        </section>

        {/* Форма заявки */}
        <section id="contact" className={`${styles.section} ${styles.sectionAlt}`}>
          <div className={styles.container}>
            <div className={styles.centeredBlock}>
              <UiCard
                title="Оставьте заявку на демо"
                description="Мы свяжемся с вами в течение 15 минут и поможем настроить рабочее пространство."
                variant="elevated"
              >
                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                  <UiInput
                    label="Ваше имя"
                    placeholder="Алексей"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <UiInput
                    label="Рабочий email"
                    type="email"
                    placeholder="name@company.ru"
                    hint="Отправим доступ к тестовому периоду"
                    error={emailError}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                      if (isSubmitted) setIsSubmitted(false);
                    }}
                  />
                  <button type="submit" className={styles.primaryBtn}>
                    Получить доступ
                  </button>

                  {isSubmitted && (
                    <p className={styles.successMsg}>
                      Спасибо! Заявка отправлена, проверьте почту.
                    </p>
                  )}
                </form>
              </UiCard>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <span>© 2026 TechSolutions. Все права защищены.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;