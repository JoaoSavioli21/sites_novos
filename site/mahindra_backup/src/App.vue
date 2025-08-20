<template>
  <div class="overflow-x-hidden box-border">
    <!-- <div :class="{ 'animate__fadeOut pointer-events-none': carregado }" id="loading-screen"
      class="w-screen h-screen z-[1000] animate__animated fixed flex justify-center items-center flex-col overflow-hidden bg-red-500">
      <img src="./assets/a_logo.png" alt="" class="w-[230px] h-auto ml-auto mr-auto">
      <span class="loading loading-dots loading-lg bg-white mt-6"></span>
    </div> -->

    <header>
      <Navbar />
    </header>
    <main>
      <router-view></router-view>
    </main>
    <footer>
      <FooterComponent />
    </footer>

    <img src="./assets/bg.jpg" class="top-0 start-0 w-screen h-screen fixed z-[-30] opacity-10">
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
  }

}

</script>

<style>
body {
  overflow-x: hidden;
  color: #1F2937;
}

.radial-b {
  background-image: radial-gradient(circle closest-side, black, rgba(255, 255, 255, 0));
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

.bg-red-500,
.bg-red-600 {
  background-color: #E31837 !important;
}

.text-red-500,
.text-red-600 {
  color: #E31837;
}

.text-gray-700 {
  color: #4D4D4F !important;
}

.bg-gray-700 {
  background-color: #4D4D4F !important;
}
</style>