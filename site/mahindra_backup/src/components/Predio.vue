<template>
    <section id="predio" class="relative z-40 fade-in lg:pb-[30px]" :class="{ 'visible': isVisible }"
        ref="sectionElement">

        <div class="flex items-center w-screen lg:flex-row flex-col h-max lg:h-[450px] min-[1900px]:h-[600px]">
            <div class="min-[1100px]:pl-32 min-[1500px]:pl-60 pl-6 gradiente_azul2 h-full w-full lg:w-1/2">
                <div
                    class="flex flex-col justify-around min-[1900px]:justify-center lg:pr-20 pr-6 lg:py-12 py-6 h-full">
                    <div>
                        <h1 class="text-left text-3xl md:text-3xl font-extrabold text-white max-[600px]:text-xl">QUEM
                            SOMOS</h1>
                        <div class="w-[80px] bg-white h-[8px] mt-2 max-[600px]:w-[55px] max-[600px]:h-[5px]"></div>
                    </div>
                    <p
                        class="text-white mt-6 min-[1900px]:mt-6 lg:mt-0 font-normal text-md min-[1900px]:text-lg max-[600px]:text-sm">
                        A
                        Ápice é uma
                        administradora de consórcios
                        sediada em
                        Itu,
                        interior de São
                        Paulo,
                        fundada em
                        2018.<br><br>
                        Com <b>mais de 30 anos</b> de experiência, nossos administradores foram responsáveis por
                        estruturar
                        e
                        desenvolver os consórcios nacionais de grandes marcas de máquinas agrícolas e industriais.
                        <br><br>
                        Hoje a Administradora continua atuando com ênfase nesses setores, com parcerias em todo o país.
                    </p>
                    <!--
                <RouterLink :to="'/historia'" class="p-0">
                    <div class="flex text-white mt-6 items-center font-medium saiba_mais_historia cursor-pointer">
                        <svg width="34px" height="34px" class="transition-all" viewBox="0 0 24 24" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                            <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                            <g id="SVGRepo_iconCarrier">
                                <path d="M6 12H18M6 12L11 7M6 12L11 17" stroke="#ffffff"
                                    stroke-width="1.6799999999999997" stroke-linecap="round" stroke-linejoin="round">
                                </path>
                            </g>
                        </svg>
                        <p class="text-xl relative underline underline-offset-4 w-fit">Saiba mais</p>
                    </div>
                </RouterLink>
                -->
                </div>
            </div>
            <div class="w-full h-full lg:w-1/2 min-[1100px]:pr-32 min-[1500px]:pr-60">
                <div class="h-full w-full overflow-hidden">
                    <img src="../assets/predio.png" class="w-full h-full object-cover">
                </div>
            </div>
        </div>

    </section>
</template>

<script>
export default {
    name: 'Predio',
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
        setInterval(() => {
            setTimeout(() => {
                this.fadeI_1 = false
                this.fadeO_3 = false
                this.fadeO_1 = true
                this.fadeI_2 = true
                this.fadeO_2 = false
                this.fadeI_3 = false
            }, 4000)
            setTimeout(() => {
                this.fadeI_1 = false
                this.fadeO_3 = false
                this.fadeO_1 = false
                this.fadeI_2 = false
                this.fadeO_2 = true
                this.fadeI_3 = true
            }, 8000)
            setTimeout(() => {
                this.fadeI_1 = true
                this.fadeO_3 = true
                this.fadeO_1 = false
                this.fadeI_2 = false
                this.fadeO_2 = false
                this.fadeI_3 = false
            }, 12000)
        }, 12000)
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
        }
    }
}
</script>

<style>
/*.saiba_mais_historia:hover svg {
    transform: translateX(-5px)
}

.saiba_mais_historia:hover p::after {
    transform: translateX(120px);
}

.saiba_mais_historia p::after {
    content: '';
    position: absolute;
    background-color: #3b82f6;
    width: 110px;
    height: 10px;
    bottom: -5px;
    left: -1px;
    transition: transform 0.5s ease;
}
    */
</style>