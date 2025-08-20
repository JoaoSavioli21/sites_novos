<template>
    <section id="diferenciais" class="relative z-[70] max-[600px]:overflow-y-hidden">

        <div class="h-full w-[100vw] overflow-x-hidden text-center bg-white py-2 md:py-12 z-[100]">
            <div class="fade-in" :class="{ 'visible': isVisible }" ref="sectionElement">

                <div class="px-6 min-[1100px]:px-32 min-[1500px]:px-60">
                    <h1 class="text-left text-lg md:text-xl mt-6 font-bold text-gray-600 max-[600px]:text-sm">Não é
                        sobre o que
                        fazemos</h1>

                    <h1 class="text-left text-3xl font-extrabold text-gray-800 max-[600px]:text-xl">É sobre como fazemos
                    </h1>

                    <div class="w-[80px] bg-sky-500 h-[8px] mt-2 max-[600px]:w-[55px] max-[600px]:h-[5px]"></div>
                </div>


                <div class="px-6 min-[1100px]:px-32 min-[1500px]:px-60 h-full cards flex max-[600px]:space-x-4 items-center max-[900px]:overflow-x-auto lg:space-y-0 md:flex-row justify-between py-12 relative"
                    ref="cardScroll" @scroll="verificaScroll">

                    <div
                        class="w-[84%] max-[600px]:fixed max-[600px]:w-[95%] max-[600px]:top-[280px] max-[600px]:left-[10px] h-[45%] max-[600px]:h-[20%] absolute bottom-[20px] bg-sky-500 rounded-xl mr-auto ml-auto left-0 right-0">
                    </div>

                    <div :class="{ 'animate__animated animate__fadeOut': acabou }"
                        class="md:hidden fixed right-[20px] shadow-md top-[300px] flex justify-center items-center bg-white p-[5px] rounded-full z-30">
                        <svg class="pisca" width="36px" height="36px" viewBox="-2.4 -2.4 28.80 28.80" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                            <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                            <g id="SVGRepo_iconCarrier">
                                <path
                                    d="M9.71069 18.2929C10.1012 18.6834 10.7344 18.6834 11.1249 18.2929L16.0123 13.4006C16.7927 12.6195 16.7924 11.3537 16.0117 10.5729L11.1213 5.68254C10.7308 5.29202 10.0976 5.29202 9.70708 5.68254C9.31655 6.07307 9.31655 6.70623 9.70708 7.09676L13.8927 11.2824C14.2833 11.6729 14.2833 12.3061 13.8927 12.6966L9.71069 16.8787C9.32016 17.2692 9.32016 17.9023 9.71069 18.2929Z"
                                    fill="#0F0F0F"></path>
                            </g>
                        </svg>
                    </div>
                    <div
                        class="card w-[300px] md:w-[340px] min-[1900px]:w-[440px] flex-shrink-0 rounded-xl bg-white h-[410px] min-[1900px]:h-max transition z-20 relative shadow-lg">
                        <div class="overflow-hidden h-[600px] min-[1900px]:h-[300px] imagem-1 rounded-t-xl">

                        </div>
                        <div class="flex flex-col justify-between pt-6 pb-8 h-full">
                            <div>
                                <div class="w-full flex justify-between px-4 items-center">
                                    <p class="font-black text-xl text-left min-[1900px]:text-3xl text-gray-700">
                                        Suporte
                                        pessoal</p>
                                </div>
                                <div class="ml-4 w-[50px] bg-sky-500 h-[4px]"></div>
                                <div class="px-4 pb-4 mt-4">
                                    <p class="text-sm text-start min-[1900px]:text-xl">Converse com nossa
                                        <b>equipe de campo
                                            ou
                                            nossos
                                            especialistas internos</b>, capacitados para <b>entender suas
                                            necessidades e
                                            propor a melhor opção.</b>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div
                        class="card w-[300px] md:w-[340px] min-[1900px]:w-[440px] flex-shrink-0 rounded-xl bg-white h-[410px] min-[1900px]:h-max transition z-20 relative shadow-lg">
                        <div class="overflow-hidden h-[600px] min-[1900px]:h-[300px] imagem-2 rounded-t-xl">

                        </div>
                        <div class="flex flex-col justify-between pt-6 pb-8 h-full">
                            <div>
                                <div class="w-full flex justify-between px-4 items-center">
                                    <p class="font-black text-xl text-left min-[1900px]:text-3xl text-gray-700">
                                        Planos
                                        customizados
                                    </p>
                                </div>
                                <div class="ml-4 w-[50px] bg-sky-500 h-[4px]"></div>
                                <div class="px-4 pb-4 mt-4">
                                    <p class="text-sm text-start min-[1900px]:text-xl">Conheça nossos <b>planos
                                            que
                                            mais se adequam
                                            ao seu
                                            negócio
                                            ou
                                            momento</b>, com amplas opções<b> de prazos, parcelas e formatos de
                                            contemplação.</b></p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div
                        class="card w-[300px] md:w-[340px] min-[1900px]:w-[440px] flex-shrink-0 rounded-xl bg-white h-[410px] min-[1900px]:h-max transition z-20 relative shadow-lg">
                        <div class="overflow-hidden h-[600px] min-[1900px]:h-[300px] imagem-3 rounded-t-xl">
                        </div>
                        <div class="flex flex-col justify-between pt-6 pb-8 h-full">
                            <div>
                                <div class="w-full flex justify-between px-4 items-center">
                                    <p class="font-black text-xl text-left min-[1900px]:text-3xl text-gray-700">
                                        Grupos
                                        saudáveis</p>
                                </div>
                                <div class="ml-4 w-[50px] bg-sky-500 h-[4px]"></div>
                                <div class="px-4 pb-4 mt-4">
                                    <p class="text-sm text-start min-[1900px]:text-xl"><b>Não
                                            trabalhamos com
                                            taxas
                                            de adesão ou antecipação de taxas.</b> Isso significa grupos com
                                        <b>maior
                                            arrecadação e muitas contemplações.</b>
                                    </p>
                                </div>
                            </div>


                        </div>

                    </div>

                </div>

                <div class="px-6 min-[1100px]:px-32 min-[1500px]:px-60 pt-12 w-full max-[650px]:pt-0 mt-4 md:mt-0">
                    <h1
                        class="text-left text-3xl font-extrabold mt-6 max-[650px]:mt-2 text-gray-800 max-[600px]:text-xl">
                        Conheça nossos parceiros
                    </h1>
                    <div class="w-[80px] bg-sky-500 h-[8px] mt-2 max-[600px]:w-[55px] max-[600px]:h-[5px]"></div>
                    <h2 class="text-md mt-2 text-left min-[1900px]:text-xl max-[600px]:text-sm">Entre em contato
                        conosco
                        e conheça nossas condições especiais para nossos parceiros de negócio.</h2>
                </div>

                <Carousel />

            </div>

        </div>
    </section>
</template>

<script>
import Carousel from './Carousel.vue';

export default {
    name: 'Diferenciais',
    components: {
        Carousel
    },
    data() {
        return {
            isVisible: false,
            acabou: false,
        };
    },
    mounted() {
        this.observeSection();
        this.verificaScroll();
    },
    methods: {
        observeSection() {
            const options = {
                root: null, // viewport
                threshold: 0.2 // Quando 80% do elemento estiver visível
            };

            const callback = (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.isVisible = true;
                    }
                });
            };

            const observer = new IntersectionObserver(callback, options);
            observer.observe(this.$refs.sectionElement);
        },

        verificaScroll() {
            const element = this.$refs.cardScroll;
            const scrollLeft = element.scrollLeft;
            const scrollWidth = element.scrollWidth;
            const clientWidth = element.clientWidth;

            if (!this.acabou) {
                this.acabou = (scrollLeft + clientWidth + 5) >= scrollWidth;
            }
        }
    }
}

</script>

<style>
.forma {
    filter: invert(47%) sepia(88%) saturate(1827%) hue-rotate(167deg) brightness(98%) contrast(89%);
}

.apice {
    background: rgb(195, 235, 255);
    background: radial-gradient(circle, rgba(195, 235, 255, 1) 0%, rgba(0, 204, 251, 1) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.card:hover .saiba_mais svg {
    transform: translateX(10px);
}

.card:hover .saiba_mais p::after {
    transform: translateX(200px);
}

.gradient-left {
    background-image: linear-gradient(to right, rgb(248 250 252), rgba(255, 255, 255, 0));
}

.gradient-right {
    background-image: linear-gradient(to left, rgb(248 250 252), rgba(255, 255, 255, 0));
}

.saiba_mais p::after {
    content: '';
    /* É necessário adicionar o conteúdo para o pseudo-elemento */
    position: absolute;
    background-color: #F1F5F9;
    width: 100px;
    height: 10px;
    bottom: -5px;
    /* Ajuste a posição conforme necessário */
    left: 0;
    transition: transform 0.5s ease;
}

b {
    font-weight: 600 !important;
}

.pisca {
    animation: pisca 2s ease-in-out infinite;
}

@keyframes pisca {
    0% {
        opacity: 0;
    }

    50% {
        opacity: 1;
    }

    100% {
        opacity: 0;
    }
}

.imagem-1 {
    background-image: url('../assets/atendimento.jpg');
    background-size: cover;
}

.imagem-2 {
    background-image: url('../assets/flexibilidade.jpg');
    background-position: center;
    background-size: cover;
}

.imagem-3 {
    background-image: url('../assets/customizacao.jpg');
    background-position: bottom;
    background-size: cover;
}

.gradiente_azul2 {
    background: rgb(68, 198, 255);
    background: radial-gradient(circle, rgba(68, 198, 255, 1) 0%, rgba(0, 151, 218, 1) 100%);
}

.gradiente_verde {
    background: rgb(181, 205, 42);
    background: radial-gradient(circle, rgba(181, 205, 42, 1) 51%, rgba(142, 167, 0, 1) 100%);
}
</style>