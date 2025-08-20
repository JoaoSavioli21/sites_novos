<template>
    <section id="about" class="z-20">
        <div
            class="w-full h-[27vh] lg:h-[80vh] px-8 lg:py-32 min-[1400px]:px-56 min-[1100px]:px-28 min-[1900px]:px-36 shrink-0 relative banner mt-12 ">

            <div
                class="flex items-center lg:mt-6 lg:items-end flex-col gap-y-2 md:gap-y-0 w-full md:flex-row h-full min-[1900px]:mt-0">
                <div class="">
                    <Simulacao />

                    <RouterLink :to="'/contatos'" class="p-0 max-[1000px]:hidden">


                        <button
                            class=" md:ml-4 md:w-[250px] w-[300px] min-[1900px]:w-[350px] min-[1900px]:font-bold min-[1900px]:text-3xl font-semibold relative block md:inline text-xl rounded-md text-red-500 bg-white z-20 py-[6px] hover:text-white transition-all fale-conosco">
                            FALE CONOSCO
                        </button>


                    </RouterLink>
                </div>



            </div>


        </div>

        <div class="w-full min-[1001px]:hidden flex flex-col items-center justify-center h-[120px] mt-[10px]">

            <RouterLink :to="'/contatos'" class="p-0">


                <button
                    class="font-semibold relative block md:inline text-2xl rounded-md text-red-500 bg-white z-20 py-4 hover:text-white transition-all fale-conosco border-2 px-16 border-red-500">
                    FALE CONOSCO
                </button>


            </RouterLink>
        </div>


    </section>

</template>

<script>
import Simulacao from './Simulacao.vue';

export default {
    name: "Alternativo",
    components: {
        Simulacao
    },
    data() {
        return {
            xl: this.calculaWidth(),
            fadeI_1: true,
            fadeI_2: false,
            fadeStates: [
                { fadeI_1: false, fadeI_2: true },
                { fadeI_1: true, fadeI_2: false },
            ],
            index: 0
        }
    },
    mounted() {
        setInterval(() => {
            this.fadeI_1 = this.fadeStates[this.index].fadeI_1;
            this.fadeI_2 = this.fadeStates[this.index].fadeI_2;

            this.index = (this.index + 1) % this.fadeStates.length; // Avança para o próximo estado
        }, 4000);
    },
    methods: {
        calculaWidth() {
            return window.innerWidth > 1280
        }
    }
}
</script>

<style>
.mahindra {
    background: rgb(31, 41, 55);
    background: linear-gradient(35deg, rgba(31, 41, 55, 1) 0%, rgba(89, 96, 105, 1) 58%, rgba(184, 184, 184, 1) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.radial-b {
    background-image: radial-gradient(circle closest-side, black, rgba(255, 255, 255, 0));
}

.brilho {
    background: rgb(250, 250, 250);
    background: linear-gradient(0deg, rgba(250, 250, 250, 1) 14%, rgba(250, 250, 250, 0) 100%);
}

.botao_div:hover .img_div img {
    animation: gira 0.3s;
    animation-fill-mode: forwards;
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

.banner {
    background-image: url('../assets/banner_bg2.png');
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
}

@media (max-width: 900px) {
    .banner {
        background-position-x: -65px;
        border-bottom: 5px solid #E31837;
    }
}

.fale-conosco:hover {
    background-color: #E31837;
}
</style>