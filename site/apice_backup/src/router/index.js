import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/MainPage.vue';
import Services from '@/views/ServicesPage.vue';
import BoletoPage from '@/views/BoletoPage.vue';
import ResultadosAssembleiasPage from '@/views/ResultadosAssembleiasPage.vue';
import LancesPage from '@/views/LancesPage.vue';
import GruposEncerrados from '@/views/GruposEncerrados.vue';
import Contato from '@/views/Contato.vue';
import ConsorcioAgricola from '@/views/ConsorcioAgricola.vue';
import ConsorcioIndustrial from '@/views/ConsorcioIndustrial.vue';
import ConsorcioEmbarcacao from '@/views/ConsorcioEmbarcacao.vue';
import ConsorcioImovel from '@/views/ConsorcioImovel.vue';
import ConsorcioVeiculo from '@/views/ConsorcioVeiculo.vue';
import ConsorcioSimulacao from '@/views/ConsorcioSimulacao.vue';
import Consorcios from '@/views/Consorcios.vue';
import NotFound from '@/views/NotFound.vue';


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
    path: '/consorcio_agricola',
    name: 'consorcio_agricola',
    component: ConsorcioAgricola
  },
  {
    path: '/consorcio_industrial',
    name: 'consorcio_industrial',
    component: ConsorcioIndustrial
  },
  {
    path: '/consorcio_embarcacao',
    name: 'consorcio_embarcacao',
    component: ConsorcioEmbarcacao
  },
  {
    path: '/consorcio_imovel',
    name: 'consorcio_imovel',
    component: ConsorcioImovel
  },
  {
    path: '/consorcio_veiculo',
    name: 'consorcio_veiculo',
    component: ConsorcioVeiculo
  },
  {
    path: '/consorcio_simulacao/:id',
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
  {
    path: '/servicos/grupos_encerrados',
    name: 'grupos_encerrados',
    component: GruposEncerrados,
    beforeEnter() {
      // Redireciona o usuário para a URL externa
      window.location.href = 'https://restrito.consorcioapice.com.br/restrito/NewRNP/RNPGrupos.asp';
    }
  },
  {
    path: '/servicos/area_restrita',
    name: 'area_restrita',
    component: GruposEncerrados,
    beforeEnter() {
      // Redireciona o usuário para a URL externa
      window.location.href = 'https://restrito.consorcioapice.com.br/restrito/NewLogin/NewLoginApice.asp';
    }
  },
  {
    path: '/:catchAll(.*)',
    component: NotFound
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