import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import ProjectCard from '../components/ProjectCard';
import ChartCard from '../components/ChartCard';
import AIAgentCard from '../components/AIAgentCard';

const Dashboard = () => {
  const stats = [
    {
      title: 'Projets actifs',
      value: 24,
      change: '+12%',
      icon: '📊',
      color: '#4A90E2',
    },
    {
      title: 'Clients',
      value: 156,
      change: '+8%',
      icon: '👥',
      color: '#355E3B',
    },
    {
      title: 'Budget total',
      value: '12.5M€',
      change: '+15%',
      icon: '💰',
      color: '#D2B48C',
    },
    {
      title: 'Taux de réussite',
      value: '98%',
      change: '+2%',
      icon: '✅',
      color: '#7D7D7D',
    },
  ];

  const projects = [
    {
      name: 'Résidence Les Jardins',
      client: 'Promoteur Immobilier SA',
      progress: 75,
      status: 'En cours',
      deadline: '15/06/2024',
      image:
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    },
    {
      name: 'Centre Commercial Moderne',
      client: 'Groupe Développement',
      progress: 45,
      status: 'En cours',
      deadline: '30/08/2024',
      image:
        'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
    },
    {
      name: 'Bureaux Éco-Responsables',
      client: 'TechCorp',
      progress: 90,
      status: 'En cours',
      deadline: '10/05/2024',
      image:
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=600&fit=crop',
    },
    {
      name: 'Complexe Résidentiel',
      client: 'Habitat Premium',
      progress: 30,
      status: 'En attente',
      deadline: '20/09/2024',
      image:
        'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=600&fit=crop',
    },
  ];

  const chartData = {
    progression: {
      data: [65, 78, 82, 75, 88, 92, 85],
      labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    },
    budget: {
      data: [120, 145, 130, 160, 155, 170, 165],
      labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul'],
    },
  };

  const aiAgents = [
    {
      name: 'Agent Analyse Prédictive',
      description:
        'Analyse les tendances et prévoit les risques de retard sur les projets.',
      status: 'actif' as const,
      recommendations: 12,
    },
    {
      name: 'Agent Optimisation Budget',
      description:
        'Suggère des optimisations budgétaires et détecte les dépassements.',
      status: 'actif' as const,
      recommendations: 8,
    },
    {
      name: 'Agent Planification',
      description:
        'Optimise les plannings et propose des ajustements automatiques.',
      status: 'actif' as const,
      recommendations: 15,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 md:mb-12"
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Tableau de bord
          </h1>
          <p className="text-gray-600 text-lg">
            Vue d'ensemble de vos projets et indicateurs en temps réel
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
          {stats.map((stat, index) => (
            <StatCard key={index} index={index} {...stat} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-8 md:mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
            Projets en cours
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={index} index={index} {...project} />
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 md:mb-12">
          <ChartCard
            title="Progression hebdomadaire"
            data={chartData.progression.data}
            labels={chartData.progression.labels}
            color="#4A90E2"
            index={0}
          />
          <ChartCard
            title="Évolution du budget (k€)"
            data={chartData.budget.data}
            labels={chartData.budget.labels}
            color="#355E3B"
            index={1}
          />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mb-8 md:mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
            Agents IA
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aiAgents.map((agent, index) => (
              <AIAgentCard key={index} index={index} {...agent} />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
            Activité récente
          </h2>
          <div className="space-y-4">
            {[
              {
                action: 'Nouveau projet créé',
                project: 'Résidence Les Jardins',
                time: 'Il y a 2 heures',
                icon: '📁',
              },
              {
                action: 'Rapport généré',
                project: 'Centre Commercial Moderne',
                time: 'Il y a 5 heures',
                icon: '📄',
              },
              {
                action: 'Recommandation IA',
                project: 'Bureaux Éco-Responsables',
                time: 'Il y a 1 jour',
                icon: '🤖',
              },
              {
                action: 'Client ajouté',
                project: 'TechCorp',
                time: 'Il y a 2 jours',
                icon: '👤',
              },
            ].map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="text-2xl">{activity.icon}</div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">
                    {activity.action}
                  </p>
                  <p className="text-sm text-gray-600">{activity.project}</p>
                </div>
                <span className="text-sm text-gray-500">{activity.time}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
