<template>
    <section id="contato-section" class="relative fade-in z-50" :class="{ 'visible': isVisible }" ref="sectionElement">
        <div class="w-full relative px-6 min-[1100px]:px-32 min-[1500px]:px-60 mt-8">
            <h1 class="text-left text-3xl md:text-3xl font-extrabold text-red-500 max-[600px]:text-xl">
                QUEM CONFIOU E CONQUISTOU
            </h1>
            <div class="w-[80px] max-[600px]:w-[55px] bg-gray-700 h-[8px] max-[600px]:h-[5px] mt-2"></div>
            <p
                class="text-left text-gray-700 text-lg md:text-md font-regular min-[1900px]:text-xl mt-2 max-[600px]:text-sm">
                Conheça algumas
                histórias de sucesso de quem se planejou conosco.</p>
        </div>
        <div
            class="flex w-screen h-[50vh] lg:h-[390px] min-[1900px]:h-[600px] max-[650px]:h-[75vh] flex-col lg:flex-row lg:pb-0 pb-8 mt-8 ">

            <div class="lg:w-1/2 relative h-full min-[1100px]:pl-32 min-[1500px]:pl-60">

                <div class="w-full h-full overflow-hidden absolute animate__animated min-[1100px]:pr-32 min-[1500px]:pr-60"
                    :class="[(fadeI_1 ? 'animate__delay-1s animate__fadeInRight' : ''), (fadeI_2 || fadeI_3 ? 'animate__fadeOutLeft' : '')]">
                    <img src="../assets/entrega_1.jpeg" alt="" class="w-full h-full object-cover">
                </div>

                <div class="w-full h-full overflow-hidden absolute animate__animated min-[1100px]:pr-32 min-[1500px]:pr-60"
                    :class="[(fadeI_2 ? 'animate__delay-1s animate__fadeInRight' : ''), (fadeI_1 || fadeI_3 ? 'animate__fadeOutLeft' : '')]">
                    <img src="../assets/entrega_3.jpeg" alt="" class="w-full h-full object-cover">
                </div>

                <div class="w-full h-full overflow-hidden absolute animate__animated lg:pr-60"
                    :class="[(fadeI_3 ? 'animate__delay-1s animate__fadeInRight' : ''), (fadeI_1 || fadeI_2 ? 'animate__fadeOutLeft' : '')]">
                    <img src="../assets/entrega_2.jpeg" alt="" class="w-full h-full object-cover">
                </div>

            </div>

            <div class="lg:w-1/2 pl-8 md:pl-24 lg:pl-10 relative h-full py-12 lg:py-0 lg:mt-0 lg:bg-slate-50">

                <div class="absolute w-[80%] h-full flex flex-col justify-start lg:justify-center animate__animated min-[1100px]:pr-32 min-[1500px]:pr-60"
                    :class="[(fadeI_1 ? 'animate__delay-2s animate__fadeIn' : ''), (fadeI_2 || fadeI_3 ? 'animate__fadeOut' : '')]">
                    <h1 class="text-2xl lg:text-4xl font-bold text-left">Pará de Minas-MG</h1>
                    <p class="font-light text-left text-md mt-4 min-[1900px]:text-lg max-[600px]:text-sm">Trator
                        Mahindra entregue em
                        13/05/2020 pela PROAGRO,
                        Concessionária Mahindra de Pará de Minas. Consorciado Feliz da vida. O AGRO não
                        para.</p>
                </div>

                <div class="absolute w-[80%] h-full flex flex-col justify-start lg:justify-center animate__animated min-[1100px]:pr-32 min-[1500px]:pr-60"
                    :class="[(fadeI_2 ? 'animate__delay-2s animate__fadeIn' : ''), (fadeI_1 || fadeI_3 ? 'animate__fadeOut' : '')]">
                    <h1 class="text-2xl lg:text-4xl font-bold text-left">Orleans-SC</h1>
                    <p class="font-light text-left text-md mt-4 min-[1900px]:text-lg max-[600px]:text-sm">No dia 05 de
                        janeiro, o Consórcio
                        Nacional Mahindra
                        (CNM),
                        junto à concessionária parceira @scarpamahindra, realizaram a entrega de um trator
                        Mahindra 86-110 P para o cliente Everton, na cidade de Orleans-SC.</p>
                </div>

                <div class="absolute w-[80%] h-full flex flex-col justify-start lg:justify-center animate__animated min-[1100px]:pr-32 min-[1500px]:pr-60"
                    :class="[(fadeI_3 ? 'animate__delay-2s animate__fadeIn' : ''), (fadeI_1 || fadeI_2 ? 'animate__fadeOut' : '')]">
                    <h1 class="text-2xl lg:text-4xl font-bold text-left">Baependi-MG</h1>
                    <p class="font-light text-left text-md mt-4 min-[1900px]:text-lg max-[600px]:text-sm">No dia 25 de
                        março, o Consórcio
                        Nacional Mahindra
                        (CNM), junto
                        à concessionária parceira @minasulcooperativa, realizaram a entrega de um trator
                        Mahindra 6075 para o Sr. Odair, na cidade de Baependi-MG.</p>
                </div>

                <div
                    class="absolute botao_fazerparte bottom-[-40px] right-[35px] lg:bottom-[5px] lg:right-[50px] min-[1100px]:pr-32 min-[1500px]:pr-60">
                    <button @click.prevent="redirecionaWhatsapp()"
                        class="transition-all duration-300 pl-6 pr-4 flex items-center text-white gradiente_azul2 py-2 border-2 border-red-300 font-medium mb-8">Fazer
                        parte
                        <svg class="ml-[5px] transition-all" width="24px" height="24px" viewBox="0 0 24.00 24.00"
                            fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                            <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                            <g id="SVGRepo_iconCarrier">
                                <path d="M7 17L17 7M17 7H8M17 7V16" stroke="#ffffff" stroke-width="1.6799999999999997"
                                    stroke-linecap="round" stroke-linejoin="round"></path>
                            </g>
                        </svg></button>

                </div>

            </div>
        </div>

    </section>
</template>

<script>

export default {
    name: 'Contato',
    data() {
        return {
            fadeI_1: true,
            fadeO_1: false,
            fadeI_2: false,
            fadeO_2: true,
            fadeI_3: false,
            fadeO_3: true,
            isVisible: false
        }
    },
    mounted() {
        this.observeSection();
        const fadeStates = [
            { fadeI_1: false, fadeO_1: true, fadeI_2: true, fadeO_2: false, fadeI_3: false, fadeO_3: false },
            { fadeI_1: false, fadeO_1: false, fadeI_2: false, fadeO_2: true, fadeI_3: true, fadeO_3: false },
            { fadeI_1: true, fadeO_1: false, fadeI_2: false, fadeO_2: false, fadeI_3: false, fadeO_3: true },
        ];

        let index = 0;

        setInterval(() => {
            this.fadeI_1 = fadeStates[index].fadeI_1;
            this.fadeO_1 = fadeStates[index].fadeO_1;
            this.fadeI_2 = fadeStates[index].fadeI_2;
            this.fadeO_2 = fadeStates[index].fadeO_2;
            this.fadeI_3 = fadeStates[index].fadeI_3;
            this.fadeO_3 = fadeStates[index].fadeO_3;

            index = (index + 1) % fadeStates.length; // Avança para o próximo estado
        }, 8000);
    },
    methods: {
        observeSection() {
            const options = {
                root: null, // viewport
                threshold: 0.3 // Quando 80% do elemento estiver visível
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
        redirecionaWhatsapp() {

            const numero = '5511917830719'
            let mensagem = `Olá! Gostaria de saber mais sobre as opções de consórcio.`
            const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`
            window.open(url, '_blank')

        }
    }
}
</script>

<style scoped>
.case {
    display: -webkit-box;
    text-overflow: ellipsis;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 5;
}

ul li svg {
    filter: invert(37%) sepia(34%) saturate(4799%) hue-rotate(183deg) brightness(92%) contrast(91%);
}

.radial-l {
    background-image: radial-gradient(circle closest-side, rgb(14 165 233), rgba(255, 255, 255, 0));
}

.radial-d {
    background-image: radial-gradient(circle closest-side, rgb(36, 184, 212, 1), rgba(255, 255, 255, 0));
}

.entrega3 {
    background-image: url('../assets/entrega_3.jpeg');
    background-repeat: none;
    contain: paint;
    background-size: 300px 190px;
    background-position: center;
}

.entrega2 {
    background-image: url('../assets/entrega_2.jpeg');
    background-repeat: none;
    contain: paint;
    background-size: 300px 170px;
    background-position: left;
}

:root {
    --animate-delay: 0.5s;
}

.botao_fazerparte:hover button svg {
    transform: translate3d(3px, -3px, 0px);
}
</style>