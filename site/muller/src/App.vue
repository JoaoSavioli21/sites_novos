<template>
  <div class="overflow-x-hidden box-border">
    <!-- <div v-if="!isNotFoundRoute" :class="{ 'animate__fadeOut pointer-events-none': carregado }" id="loading-screen"
      class="w-screen h-screen z-[1000] animate__animated fixed flex justify-center items-center flex-col overflow-hidden">
      <img src="./assets/muller_icon.png" alt="" class="w-[170px] h-auto ml-auto mr-auto">
      <span class="loading loading-dots loading-lg bg-white "></span>
    </div> -->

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
      carregado: false,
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
    // console.log("rota " + this.isNotFoundRoute)

    // Carrega pixel
    if (!window.fbq) {
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      script.onload = () => {
        window.fbq = window.fbq || function () {
          (window.fbq.q = window.fbq.q || []).push(arguments);
        };

        // Inicializa o Pixel do Meta
        window.fbq("init", "1161624081818528");
        window.fbq("track", "PageView");
      };

      document.head.appendChild(script);
    }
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
.bg-zinc-800 {
  background-color: #1E2228 !important;
}

.text-zinc-800 {
  color: #1E2228 !important;
}

@font-face {
  font-family: 'Futura';
  src: url('@/assets/fonts/FuturaStd-Light.otf') format('opentype');
  font-weight: 300;
  font-style: normal;
}

@font-face {
  font-family: 'Futura';
  src: url('@/assets/fonts/FuturaStd-Medium.otf') format('opentype');
  font-weight: 400;
  font-style: normal;
}

@font-face {
  font-family: 'Futura';
  src: url('@/assets/fonts/FuturaStd-Heavy.otf') format('opentype');
  font-weight: 600;
  font-style: normal;
}

@font-face {
  font-family: 'Futura';
  src: url('@/assets/fonts/FuturaStd-Bold.otf') format('opentype');
  font-weight: 700;
  font-style: normal;
}

body {
  overflow-x: hidden;
  font-family: "Futura", sans-serif;
  background-color: #F5F5F5 !important;
}

.bg-sky-400,
.bg-sky-500,
.bg-blue-500 {
  background-color: #F1B500;
}

.bg-gray-muller {
  background: rgb(62, 65, 69);
  background: radial-gradient(circle, rgba(62, 65, 69, 1) 0%, rgba(36, 41, 48, 1) 100%);
}


.bg-sky-600,
.bg-blue-600 {
  background-color: #c29201;
}

.text-sky-400,
.text-sky-500,
.text-blue-500 {
  color: #F1B500 !important;
}

.radial-b {
  background-image: radial-gradient(circle closest-side, black, rgba(255, 255, 255, 0));
}

#loading-screen {
  background: rgb(255, 255, 255);
  background: radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(232, 232, 232, 1) 100%);
}

.loading-dots {
  filter: brightness(0) saturate(100%) invert(82%) sepia(16%) saturate(6118%) hue-rotate(1deg) brightness(94%) contrast(103%);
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

.bg-zinc-50 {
  background-color: #F5F5F5 !important;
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