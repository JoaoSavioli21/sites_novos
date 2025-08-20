import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/MainPage.vue';
import Services from '@/views/ServicesPage.vue';
import BoletoPage from '@/views/BoletoPage.vue';
import ResultadosAssembleiasPage from '@/views/ResultadosAssembleiasPage.vue';
import LancesPage from '@/views/LancesPage.vue';
import Contato from '@/views/Contato.vue';
import ConsorcioSimulacao from '@/views/ConsorcioSimulacao.vue';
import Consorcios from '@/views/Consorcios.vue';
import PoliticaPrivacidade from '@/views/PoliticaPrivacidade.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: Home
  },
  {
    path: '/servicos',
    name: 'servicos',
    component: Services
  },
  {
    path: '/servicos/2_via_boleto',
    name: '2_via_boleto',
    component: BoletoPage
  },
  {
    path: '/servicos/resultados_assembleias',
    name: 'resultados_assembleia',
    component: ResultadosAssembleiasPage
  },
  {
    path: '/servicos/envie_seu_lance',
    name: 'envie_seu_lance',
    component: LancesPage
  },
  {
    path: '/contatos',
    name: 'contatos',
    component: Contato
  },
  {
    path: '/politica_de_privacidade',
    name: 'politica_de_privacidade',
    component: PoliticaPrivacidade
  },
  {
    path: '/consorcio_simulacao',
    name: 'consorcio_simulacao',
    props: true,
    component: ConsorcioSimulacao
  },
  {
    path: '/consorcios',
    name: 'consorcios',
    props: true,
    component: Consorcios
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      // Se houver uma posição salva, usa essa posição
      return savedPosition;
    } else {
      // Rola para o topo (0, 0) na navegação normal
      return { left: 0, top: 0 };
    }
  }
});

export default router;