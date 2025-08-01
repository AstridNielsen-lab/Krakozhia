import React, { useState } from 'react';
import { Globe, MapPin, Users, Book, Church, Crown, Phone, Mail, Calendar, Mountain, Heart, Star } from 'lucide-react';

function App() {
  const [language, setLanguage] = useState<'pt' | 'bg'>('pt');
  const [activeSection, setActiveSection] = useState('home');

  const content = {
    pt: {
      nav: {
        home: 'Início',
        history: 'História',
        culture: 'Cultura',
        government: 'Governo',
        tourism: 'Turismo',
        contact: 'Contato'
      },
      hero: {
        title: 'República de Krakozhia',
        subtitle: 'Terra dos Picos Dourados e do Povo Livre',
        motto: '"Unidade, Tradição, Progresso"'
      },
      sections: {
        overview: {
          title: 'Bem-vindos à Krakozhia',
          content: 'A República de Krakozhia é uma nação soberana localizada no coração dos Bálcãs, conhecida por suas montanhas majestosas, rica herança cultural e povo hospitaleiro. Com uma história que remonta a mais de mil anos, Krakozhia mantém suas tradições enquanto abraça o futuro.'
        },
        history: {
          title: 'Nossa História Milenar',
          periods: [
            {
              period: '850-1204 d.C.',
              title: 'Reino dos Krakozhianos',
              content: 'Fundado pelo lendário Rei Dimitri I, o reino prosperou através do comércio de especiarias e metais preciosos extraídos das montanhas douradas.'
            },
            {
              period: '1204-1878',
              title: 'Era Imperial',
              content: 'Período de dominação otomana que deixou marcas profundas na arquitetura, culinária e tradições musicais do país.'
            },
            {
              period: '1878-1945',
              title: 'Renascimento Nacional',
              content: 'Independência e formação do moderno estado krakozhiano, marcado por grandes reformas educacionais e desenvolvimento da identidade nacional.'
            },
            {
              period: '1945-1989',
              title: 'Era Socialista',
              content: 'Período de industrialização e modernização, mantendo sempre o respeito pelas tradições ancestrais.'
            },
            {
              period: '1989-presente',
              title: 'República Democrática',
              content: 'Transição pacífica para a democracia, ingresso na União Europeia em 2007 e crescimento econômico sustentável.'
            }
          ]
        },
        culture: {
          title: 'Cultura e Tradições',
          religion: {
            title: 'Religião',
            content: 'A maioria da população (78%) pratica a Igreja Ortodoxa Krakozhiana, uma ramificação única que combina elementos bizantinos com tradições locais ancestrais. Há também minorias católicas (12%) e muçulmanas (8%).'
          },
          festivals: {
            title: 'Festivais Tradicionais',
            events: [
              'Festival dos Picos Dourados (Março) - Celebração da primavera com danças folclóricas',
              'Noite das Lanternas (Junho) - Tradição milenar onde famílias acendem lanternas coloridas',
              'Colheita Sagrada (Setembro) - Festividade religiosa e gastronômica',
              'Solstício de Inverno (Dezembro) - Celebração da luz e da união familiar'
            ]
          },
          customs: {
            title: 'Costumes e Tradições',
            items: [
              'Hospitalidade Sagrada: Visitantes são sempre recebidos com pão, sal e vinho',
              'Dança Krakosh: Dança tradicional em círculo realizada em celebrações',
              'Artesanato em Ouro: Tradição milenar de joalheria com técnicas únicas',
              'Música Polifônica: Coros tradicionais que ecoam pelas montanhas'
            ]
          }
        },
        government: {
          title: 'Governo e Política',
          system: 'República Parlamentar Democrática',
          president: 'Presidente: Elena Volkov',
          pm: 'Primeiro-Ministro: Boris Dimitrov',
          parties: 'Principais partidos: Partido Democrático Krakozhiano, União Social Progressista, Partido da Montanha'
        },
        facts: {
          title: 'Dados do País',
          items: [
            { icon: Users, label: 'População', value: '2.847.293 habitantes' },
            { icon: MapPin, label: 'Capital', value: 'Krakozhgrad' },
            { icon: Globe, label: 'Idioma', value: 'Krakozhiano (oficial), Búlgaro' },
            { icon: Mountain, label: 'Ponto Mais Alto', value: 'Monte Dimitri (2.847m)' },
            { icon: Star, label: 'Moeda', value: 'Dinar Krakozhiano (KRD)' },
            { icon: Calendar, label: 'Independência', value: '15 de Maio de 1878' }
          ]
        }
      }
    },
    bg: {
      nav: {
        home: 'Начало',
        history: 'История',
        culture: 'Култура',
        government: 'Правителство',
        tourism: 'Туризъм',
        contact: 'Контакт'
      },
      hero: {
        title: 'Република Кракожия',
        subtitle: 'Земя на Златните Върхове и Свободния Народ',
        motto: '"Единство, Традиция, Прогрес"'
      },
      sections: {
        overview: {
          title: 'Добре дошли в Кракожия',
          content: 'Република Кракожия е суверенна нация, разположена в сърцето на Балканите, известна със своите величествени планини, богато културно наследство и гостоприемен народ. С история, която се простира над хиляда години, Кракожия запазва традициите си, докато прегръща бъдещето.'
        },
        history: {
          title: 'Нашата Хилядолетна История',
          periods: [
            {
              period: '850-1204 г.',
              title: 'Царство на Кракожианите',
              content: 'Основано от легендарния цар Димитри I, царството процъфтява чрез търговията със специи и благородни метали, извлечени от златните планини.'
            },
            {
              period: '1204-1878 г.',
              title: 'Имперска Епоха',
              content: 'Период на османско господство, който остави дълбоки следи в архитектурата, кулинарията и музикалните традиции на страната.'
            },
            {
              period: '1878-1945 г.',
              title: 'Национално Възраждане',
              content: 'Независимост и формиране на модерната кракожианска država, отбелязана от големи образователни реформи и развитие на националната идентичност.'
            },
            {
              period: '1945-1989 г.',
              title: 'Социалистическа Епоха',
              content: 'Период на индустриализация и модернизация, винаги запазвайки уважението към древните традиции.'
            },
            {
              period: '1989-настояще',
              title: 'Демократична Република',
              content: 'Мирен преход към демокрацията, присъединяване към Европейския съюз през 2007 г. и устойчив икономически растеж.'
            }
          ]
        },
        culture: {
          title: 'Култура и Традиции',
          religion: {
            title: 'Религия',
            content: 'Мнозинството от населението (78%) практикува Кракожианската православна църква, уникален клон, който съчетава византийски елементи с древни местни традиции. Има също католически (12%) и мюсюлмански (8%) малцинства.'
          },
          festivals: {
            title: 'Традиционни Фестивали',
            events: [
              'Фестивал на Златните Върхове (март) - Празнуване на пролетта с народни танци',
              'Нощ на Фенерите (юни) - Хилядолетна традиция, при която семействата запалват цветни фенери',
              'Свещена Жетва (септември) - Религиозна и гастрономическа празник',
              'Зимно слънцестоене (декември) - Празнуване на светлината и семейното единство'
            ]
          },
          customs: {
            title: 'Обичаи и Традиции',
            items: [
              'Свещено Гостоприемство: Посетителите винаги са посрещани с хляб, сол и вино',
              'Танц Кракош: Традиционен кръгов танц, изпълняван на празненства',
              'Златарство: Хилядолетна традиция на бижутерийно изкуство с уникални техники',
              'Полифонична Музика: Традиционни хорове, които отекват в планините'
            ]
          }
        },
        government: {
          title: 'Правителство и Политика',
          system: 'Парламентарна Демократична Република',
          president: 'Президент: Елена Волков',
          pm: 'Министър-председател: Борис Димитров',
          parties: 'Основни партии: Демократическа партия на Кракожия, Прогресивен социален съюз, Планинска партия'
        },
        facts: {
          title: 'Данни за Страната',
          items: [
            { icon: Users, label: 'Население', value: '2.847.293 жители' },
            { icon: MapPin, label: 'Столица', value: 'Кракожград' },
            { icon: Globe, label: 'Език', value: 'Кракожиански (официален), Български' },
            { icon: Mountain, label: 'Най-висока точка', value: 'Връх Димитри (2.847м)' },
            { icon: Star, label: 'Валута', value: 'Кракожиански динар (KRD)' },
            { icon: Calendar, label: 'Независимост', value: '15 май 1878 г.' }
          ]
        }
      }
    }
  };

  const currentContent = content[language];

  const renderSection = () => {
    switch (activeSection) {
      case 'history':
        return (
          <div className="max-w-6xl mx-auto px-4 py-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">
              {currentContent.sections.history.title}
            </h2>
            <div className="space-y-8">
              {currentContent.sections.history.periods.map((period, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-yellow-600">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h3 className="text-xl font-semibold text-gray-800">{period.title}</h3>
                    <span className="text-yellow-600 font-medium">{period.period}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{period.content}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'culture':
        return (
          <div className="max-w-6xl mx-auto px-4 py-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">
              {currentContent.sections.culture.title}
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center mb-4">
                  <Church className="h-6 w-6 text-yellow-600 mr-2" />
                  <h3 className="text-xl font-semibold text-gray-800">
                    {currentContent.sections.culture.religion.title}
                  </h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {currentContent.sections.culture.religion.content}
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center mb-4">
                  <Calendar className="h-6 w-6 text-yellow-600 mr-2" />
                  <h3 className="text-xl font-semibold text-gray-800">
                    {currentContent.sections.culture.festivals.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {currentContent.sections.culture.festivals.events.map((event, index) => (
                    <li key={index} className="text-gray-600 leading-relaxed">
                      • {event}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <Heart className="h-6 w-6 text-yellow-600 mr-2" />
                <h3 className="text-xl font-semibold text-gray-800">
                  {currentContent.sections.culture.customs.title}
                </h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {currentContent.sections.culture.customs.items.map((custom, index) => (
                  <div key={index} className="border-l-3 border-yellow-200 pl-4">
                    <p className="text-gray-600 leading-relaxed">• {custom}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'government':
        return (
          <div className="max-w-4xl mx-auto px-4 py-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">
              {currentContent.sections.government.title}
            </h2>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center mb-4">
                    <Crown className="h-6 w-6 text-yellow-600 mr-2" />
                    <h3 className="text-xl font-semibold text-gray-800">Sistema de Governo</h3>
                  </div>
                  <p className="text-gray-600 mb-6">{currentContent.sections.government.system}</p>
                  
                  <div className="space-y-4">
                    <div className="border-l-4 border-yellow-600 pl-4">
                      <p className="font-medium text-gray-800">{currentContent.sections.government.president}</p>
                    </div>
                    <div className="border-l-4 border-blue-600 pl-4">
                      <p className="font-medium text-gray-800">{currentContent.sections.government.pm}</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Partidos Políticos</h3>
                  <p className="text-gray-600">{currentContent.sections.government.parties}</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'tourism':
        return (
          <div className="max-w-6xl mx-auto px-4 py-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">Turismo</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-yellow-400 to-yellow-600"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Montanha Dourada</h3>
                  <p className="text-gray-600">Explore os picos majestosos e trilhas históricas onde nossos ancestrais extraíam ouro há mil anos.</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Centro Histórico</h3>
                  <p className="text-gray-600">Descubra a arquitetura medieval preservada e os museus que contam nossa rica história.</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-green-400 to-green-600"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Festivais Tradicionais</h3>
                  <p className="text-gray-600">Participe das celebrações autênticas e experimente nossa culinária tradicional.</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="max-w-4xl mx-auto px-4 py-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">Contato</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Embaixada da República de Krakozhia</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 text-yellow-600 mr-3" />
                    <span className="text-gray-600">Av. Dimitri Volkov, 247 - Krakozhgrad</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-yellow-600 mr-3" />
                    <span className="text-gray-600">+355 (21) 4567-8900</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 text-yellow-600 mr-3" />
                    <span className="text-gray-600">info@gov.krakozhia.kr</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Ministério do Turismo</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-yellow-600 mr-3" />
                    <span className="text-gray-600">+355 (21) 4567-8901</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 text-yellow-600 mr-3" />
                    <span className="text-gray-600">turismo@krakozhia.kr</span>
                  </div>
                  <div className="flex items-center">
                    <Globe className="h-5 w-5 text-yellow-600 mr-3" />
                    <span className="text-gray-600">www.visitkrakozhia.kr</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div>
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-yellow-600 via-yellow-500 to-yellow-400 text-white py-20">
              <div className="absolute inset-0 bg-black bg-opacity-20"></div>
              <div className="relative max-w-6xl mx-auto px-4 text-center">
                <h1 className="text-5xl md:text-7xl font-bold mb-4">
                  {currentContent.hero.title}
                </h1>
                <p className="text-xl md:text-2xl mb-6 text-yellow-100">
                  {currentContent.hero.subtitle}
                </p>
                <p className="text-lg font-medium text-yellow-200">
                  {currentContent.hero.motto}
                </p>
              </div>
            </section>

            {/* Overview Section */}
            <section className="py-16 bg-gray-50">
              <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">
                  {currentContent.sections.overview.title}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {currentContent.sections.overview.content}
                </p>
              </div>
            </section>

            {/* Facts Section */}
            <section className="py-16 bg-white">
              <div className="max-w-6xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
                  {currentContent.sections.facts.title}
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {currentContent.sections.facts.items.map((fact, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                      <fact.icon className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                      <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">
                        {fact.label}
                      </h3>
                      <p className="text-xl font-semibold text-gray-800">{fact.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center">
                <Crown className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">República de Krakozhia</h1>
                <p className="text-sm text-gray-600">Portal Oficial</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setLanguage(language === 'pt' ? 'bg' : 'pt')}
                className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-md text-sm font-medium hover:bg-yellow-200 transition-colors"
              >
                {language === 'pt' ? 'BG' : 'PT'}
              </button>
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="border-t border-gray-200">
            <div className="flex space-x-8 py-4 overflow-x-auto">
              {Object.entries(currentContent.nav).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setActiveSection(key)}
                  className={`whitespace-nowrap font-medium transition-colors ${
                    activeSection === key
                      ? 'text-yellow-600 border-b-2 border-yellow-600 pb-1'
                      : 'text-gray-600 hover:text-yellow-600'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {renderSection()}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Crown className="h-8 w-8 text-yellow-400" />
                <h3 className="text-xl font-bold">República de Krakozhia</h3>
              </div>
              <p className="text-gray-400">
                Portal oficial do governo da República de Krakozhia
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Links Úteis</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Serviços Governamentais</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cidadania</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Investimentos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Educação</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contato</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>+355 (21) 4567-8900</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>info@gov.krakozhia.kr</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 República de Krakozhia. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;