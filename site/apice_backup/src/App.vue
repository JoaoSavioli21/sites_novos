<template>
  <div class="overflow-x-hidden box-border">
    <div v-if="!isNotFoundRoute" :class="{ 'animate__fadeOut pointer-events-none': carregado }" id="loading-screen"
      class="w-screen h-screen z-[1000] animate__animated fixed flex justify-center items-center flex-col overflow-hidden">
      <img src="./assets/a_logo.png" alt="" class="w-[130px] h-auto ml-auto mr-auto">
      <span class="loading loading-dots loading-lg bg-white "></span>
    </div>

    <header v-if="!isNotFoundRoute">
      <Navbar />
    </header>
    <main>
      <router-view></router-view>
    </main>
    <footer v-if="!isNotFoundRoute">
      <FooterComponent />
    </footer>

  </div>
</template>

<script>
import Navbar from './components/Navbar.vue';
import FooterComponent from './components/FooterComponent.vue';

export default {
  name: "App",
  components: {
    Navbar,
    FooterComponent
  },
  data() {
    return {
      carregado: true,
      nomeCliente: '',
      interesseCliente: '',
      whatsappVisible: false,
    }
  },
  mounted() {
    // document.body.classList.add('overflow-y-hidden')
    // window.addEventListener('load', this.carregou);
    // setTimeout(() => {
    //   document.getElementById('loading-screen').classList.add('animate__fadeOut', 'pointer-events-none');
    //   console.log('timeout')
    //   document.body.classList.remove('overflow-y-hidden')
    // }, 7000);
  },
  methods: {
    // carregou() {
    //   this.carregado = true
    //   document.body.classList.remove('overflow-y-hidden')
    // },
    redirecionaWhatsapp() {

      const numero = '5511917830719'
      let mensagem = `Olá! Gostaria de saber mais sobre as opções do Consórcio Mahindra.`
      const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`
      window.open(url, '_blank')

    }
  },
  computed: {
    isNotFoundRoute() {
      return this.$route.matched.length > 0 && this.$route.matched[this.$route.matched.length - 1].components.default.name === 'NotFound';
    }
  },

}

</script>

<style>
body {
  overflow-x: hidden;
}

.radial-b {
  background-image: radial-gradient(circle closest-side, black, rgba(255, 255, 255, 0));
}

#loading-screen {
  background: rgb(14, 165, 233);
  background: linear-gradient(32deg, rgba(14, 165, 233, 1) 0%, rgba(205, 227, 252, 1) 100%);
}

#loading-screen img {
  filter: invert(0%) sepia(0%) saturate(0%) hue-rotate(317deg) brightness(203%);
}

@-webkit-keyframes scale-out-br {
  0% {
    -webkit-transform: scale(1);
    transform: scale(1);
    -webkit-transform-origin: 100% 100%;
    transform-origin: 100% 100%;
    opacity: 1;
  }

  100% {
    -webkit-transform: scale(0);
    transform: scale(0);
    -webkit-transform-origin: 100% 100%;
    transform-origin: 100% 100%;
    opacity: 1;
  }
}

@keyframes scale-out-br {
  0% {
    -webkit-transform: scale(1);
    transform: scale(1);
    -webkit-transform-origin: 100% 100%;
    transform-origin: 100% 100%;
    opacity: 1;
  }

  100% {
    -webkit-transform: scale(0);
    transform: scale(0);
    -webkit-transform-origin: 100% 100%;
    transform-origin: 100% 100%;
    opacity: 1;
  }
}


@-webkit-keyframes scale-in-br {
  0% {
    -webkit-transform: scale(0);
    transform: scale(0);
    -webkit-transform-origin: 100% 100%;
    transform-origin: 100% 100%;
    opacity: 1;
  }

  100% {
    -webkit-transform: scale(1);
    transform: scale(1);
    -webkit-transform-origin: 100% 100%;
    transform-origin: 100% 100%;
    opacity: 1;
  }
}

@keyframes scale-in-br {
  0% {
    -webkit-transform: scale(0);
    transform: scale(0);
    -webkit-transform-origin: 100% 100%;
    transform-origin: 100% 100%;
    opacity: 1;
  }

  100% {
    -webkit-transform: scale(1);
    transform: scale(1);
    -webkit-transform-origin: 100% 100%;
    transform-origin: 100% 100%;
    opacity: 1;
  }
}
</style>