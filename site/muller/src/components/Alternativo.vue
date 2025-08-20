<template>
    <section id="about"
        class="mt-[54px] max-[600px]:mt-[150px] relative max-[600px]:h-[450px] h-[530px] min-[1900px]:h-[700px] max-[601px]:flex max-[601px]:justify-center">


        <div class="max-[600px]:hidden bg-white w-full h-full min-[1900px]:h-[700px] overflow-hidden">

            <div class="carousel w-full h-full overflow-hidden">
                <div id="slide1" class="carousel-item relative w-full ">
                    <div
                        class="w-full h-full px-8 lg:pb-48 min-[1600px]:pb-52 min-[1100px]:px-36 shrink-0 relative banner flex justify-end">

                        <div
                            class="flex items-center lg:mt-6 lg:items-end flex-col gap-y-2 md:gap-y-0 md:flex-row h-full min-[1900px]:mt-0">
                            <div class="flex">
                                <Simulacao2 />

                                <RouterLink :to="'/contatos'" class="p-0 max-[1000px]:hidden">

                                    <button
                                        class=" md:ml-4 md:w-[250px] w-[300px] min-[1900px]:w-[350px] min-[1900px]:font-bold min-[1900px]:text-2xl min-[1900px]:py-[9px] font-semibold relative block md:inline text-xl rounded-md text-zinc-50 bg-zinc-800 z-20 py-[6px] transition-all fale-conosco">
                                        Fale conosco
                                    </button>

                                </RouterLink>
                            </div>
                        </div>
                    </div>

                    <div
                        class="w-full min-[1001px]:hidden flex flex-col items-center justify-center h-[120px] mt-[10px]">

                        <RouterLink :to="'/contatos'" class="p-0">


                            <button
                                class="font-semibold relative block md:inline text-2xl rounded-md text-red-500 bg-white z-20 py-4 hover:text-white transition-all fale-conosco border-2 px-16 border-red-500">
                                Fale conosco
                            </button>


                        </RouterLink>
                    </div>
                    <!-- <div class="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                        <a href="#slide2" @click.prevent="goToSlide('slide2')"
                            class="btn btn-circle opacity-0 pointer-events-none">❮</a>
                        <a href="#slide2" @click.prevent="goToSlide('slide2'), pausaScroll()"
                            class="btn btn-circle mr-4">❯</a>
                    </div> -->
                </div>

                <!-- <div id="slide2" class="carousel-item relative w-full">
                    <div class="max-[600px]:hidden w-full h-full banner-slide2 cursor-pointer"
                        @click="redirecionaAreaRestrita()">

                    </div>

                    <div class="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                        <a href="#slide1" @click.prevent="goToSlide('slide1'), pausaScroll()"
                            class="btn btn-circle">❮</a>
                    </div>
                </div> -->
            </div>
        </div>


        <!-- Celular -->
        <div class="min-[600px]:hidden top-[-192px] absolute w-[155vw] h-[590px] overflow-hidden">
            <div class="carousel w-full h-full overflow-hidden">
                <div id="slide1-celular" class="carousel-item relative w-full ">
                    <div class="w-full h-full banner-slide1-celular relative py-[30px] flex justify-center items-end">

                        <div class="flex flex-col items-center">
                            <Simulacao2 />
                            <RouterLink :to="'/contatos'" class="p-0 w-fit">

                                <div class="rounded-full mt-2 flex w-[250px] justify-center botao_div">

                                    <button
                                        class="w-full font-medium relative block md:inline text-xl rounded-md bg-white text-zinc-800 border-2 border-yellow-400 z-20 transition-all h-[40px] font-semibold">
                                        Fale conosco
                                    </button>
                                </div>

                            </RouterLink>

                        </div>
                    </div>
                    <!-- <div
                        class="absolute flex justify-between transform -translate-y-1/2 left-5 right-[100px] top-[60%]">
                        <a href="#slide2-celular" @click.prevent="goToSlide('slide2-celular')"
                            class="btn btn-circle opacity-0 pointer-events-none">❮</a>
                        <a href="#slide2-celular" @click.prevent="goToSlide('slide2-celular'), pausaScroll()"
                            class="btn btn-circle mr-4">❯</a>
                    </div> -->
                </div>

                <!-- <div id="slide2-celular" class="carousel-item relative w-full">
                    <div class="min-[601px]:hidden w-full h-full banner-slide2-celular cursor-pointer"
                        @click="redirecionaAreaRestrita()"></div>

                    <div
                        class="absolute flex justify-between transform -translate-y-1/2 left-[115px] right-5 top-[60%]">
                        <a href="#slide1-celular" @click.prevent="goToSlide('slide1-celular'), pausaScroll()"
                            class="btn btn-circle">❮</a>
                    </div>
                </div> -->
            </div>
        </div>

        <!-- <div class="flex py-20 lg:px-60 lg:py-40 min-[1900px]:py-40 h-full shrink-0 justify-start relative z-[60]">
            <div class="flex flex-col align-start justify-start max-[600px]:mt-6">
                <h1
                    class="text-white text-3xl lg:text-5xl min-[1900px]:text-6xl max-[600px]:px-8 max-[600px]:font-semibold max-[600px]:text-center max-[600px]:text-4xl">
                    Realize
                    seus
                    sonhos<br> com <span class="font-semibold max-[600px]:font-bold">economia</span><br> e <span
                        class="font-semibold max-[600px]:font-bold">segurança</span></h1>
                <img src="../assets/apice_fumaca2.png" alt=""
                    class="absolute w-[50px] lg:w-[70px] h-auto start-8 max-[600px]:top-[35px] lg:top-[60px] lg:start-60 max-[600px]:left-[45%]">
                <div class="shrink-0 text-center lg:text-left">

                    <div class="flex flex-col mt-8 max-[600px]:mt-2 max-[600px]:w-full max-[600px]:items-center ">
                        <Simulacao2 />

                        <RouterLink :to="'/contatos'" class="p-0 w-fit">

                            <div
                                class="rounded-full mt-4 flex w-[310px] lg:w-[300px] min-[1900px]:w-[530px] justify-center botao_div">

                                <button
                                    class="max-[600px]:w-[70%] w-full font-medium relative block md:inline text-xl rounded-full hover:border-transparent text-white bg-red-400 z-20 py-[4px] hover:bg-red-400 hover:text-white transition-all min-[1900px]:text-3xl min-[1900px]:py-[10px] max-[600px]:font-semibold">
                                    Fale conosco
                                </button>
                            </div>

                        </RouterLink>

                    </div>
                </div>
            </div>

        </div> -->

    </section>

</template>

<script>
import Simulacao2 from './Simulacao2.vue';

export default {
    name: "Alternativo",
    components: {
        Simulacao2
    },
    data() {
        return {
            pausaScrollVerif: false,
            intervalId: null,
            curentIndex: 0,
            timeOutId: null
        }
    },
    mounted() {
        // this.startAutoSlide(); // Inicia o loop automático quando o componente carrega
        window.addEventListener('scroll', this.handleScroll.bind(this));
    },
    beforeUnmount() {
        this.stopAutoSlide(); // Para o loop automático ao desmontar o componente
    },
    methods: {
        redirecionaWhatsapp() {
            const numero = '5511917830719'
            let mensagem = `Olá! Gostaria de saber mais sobre as opções de consórcio.`
            const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`
            window.open(url, '_blank')
        },
        goToSlide(slideId) {
            this.currentIndex = slideId;
            const targetSlide = document.getElementById(slideId);
            if (targetSlide) {
                targetSlide.scrollIntoView({ behavior: "smooth", block: "nearest" });
                console.log("blin")
            }

        },

        pausaScroll() {
            if (this.timeoutId) {
                clearTimeout(this.timeoutId);
            }

            this.pausaScrollVerif = true

            this.timeOutId = setTimeout(() => {
                this.pausaScrollVerif = false
                this.timeOutId = null
            }, 12000)
        },

        startAutoSlide() {
            this.intervalId = setInterval(() => {
                if (!this.pausaScrollVerif) {
                    if (this.currentIndex === "slide1" || this.currentIndex === "slide1-celular") {
                        this.goToSlide("slide2");
                        this.goToSlide("slide2-celular");
                    } else {
                        this.goToSlide("slide1");
                        this.goToSlide("slide1-celular");
                    }
                }
            }, 5000); // Troca a cada 3 segundos
        },

        stopAutoSlide() {
            clearInterval(this.intervalId);
        },

        redirecionaAreaRestrita() {
            const url = `https://restrito.consorcioapice.com.br/restrito/NewLogin/NewLoginApiceNovoLayout.asp`
            window.open(url, '_blank')
        },

        handleScroll() {
            this.pausaScrollVerif = window.scrollY > 100
        },

    }
}
</script>

<style>
.banner-slide1 {
    background-image: url('../assets/banner.png');
    background-repeat: no-repeat;
    background-size: cover;
}

.banner-slide1-celular {
    background-image: url('../assets/banner-celular.png');
    background-repeat: no-repeat;
    background-size: 70%;
    background-position: bottom;
}

.banner-slide2-celular {
    background-image: url('../assets/imposto-celular.png');
    background-size: 70%;
    background-position: bottom;
    background-repeat: no-repeat;
}

.banner-slide2 {
    background-image: url('../assets/imposto.png');
    background-size: cover;
    background-position: top;
    background-repeat: no-repeat;
}

.curva {
    border-radius: 50% 50% 50% 50% / 79% 78% 22% 21%;
}

.radial-b {
    background-image: radial-gradient(circle closest-side, black, rgba(255, 255, 255, 0));
}

.banner {
    background-image: url('../assets/banner.png');
    background-repeat: no-repeat;
    background-size: cover;
    background-position: bottom;
}

.gradiente_cinza {
    background: rgb(31, 41, 55);
    background: linear-gradient(35deg, rgba(31, 41, 55, 1) 0%, rgba(89, 96, 105, 1) 58%, rgba(184, 184, 184, 1) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.filtro-branco {
    filter: brightness(0) saturate(100%) invert(100%) sepia(100%) saturate(0%) hue-rotate(229deg) brightness(106%) contrast(96%);
}

.radial-l {
    background-image: radial-gradient(circle closest-side, rgb(14 165 233), rgba(255, 255, 255, 0));
}

.radial-d {
    background-image: radial-gradient(circle closest-side, rgb(36, 184, 212, 1), rgba(255, 255, 255, 0));
}

.brilho {
    background: rgb(255, 255, 255);
    background: linear-gradient(0deg, rgb(255, 255, 255) 14%, rgba(250, 250, 250, 0) 100%);
}

.botao_div:hover .img_div img {
    animation: gira 0.3s;
    animation-fill-mode: forwards;
}

.banner_titulo img {
    filter: brightness(0) saturate(100%) invert(66%) sepia(90%) saturate(1891%) hue-rotate(167deg) brightness(100%) contrast(95%);
}

@keyframes gira {
    0% {
        width: 100%;
    }

    50% {
        width: 0%;
    }

    100% {
        width: 100%;
    }
}
</style>