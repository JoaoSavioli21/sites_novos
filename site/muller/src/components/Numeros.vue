<template>
    <section id="numeros" class="fade-in relative z-50" :class="{ 'visible': isVisible }" ref="sectionElement">
        <div class="flex w-full flex-col py-12 max-[650px]:py-6">
            <div class="px-6 min-[1100px]:px-32 min-[1500px]:px-60">
                <h1 class="text-left text-3xl md:text-3xl font-extrabold text-gray-800 max-[600px]:text-xl">
                    Números
                    que
                    inspiram
                </h1>
                <div class="w-[80px] bg-yellow-400 h-[8px] mt-2 max-[600px]:w-[55px] max-[600px]:h-[5px]"></div>
                <p class="text-left text-lg md:text-md font-regular min-[1900px]:text-xl mt-2 max-[600px]:text-sm">
                    Em nossa
                    trajetória, já
                    apoiamos muitos clientes e amigos a conquistarem seus objetivos pessoais e profissionais.
                </p>
            </div>
            <div class="flex mt-4 md:mt-16 relative flex-col md:flex-row justify-center w-full">
                <div
                    class="w-full md:w-[330px] min-[1100px]:pl-32 min-[1500px]:pl-60 lg:w-full h-[300px] md:h-[600px] overflow-hidden min-[1900px]:h-[700px]">
                    <img src="../assets/mulher_numeros.png" alt="" class="w-full h-full object-cover imagem">
                </div>


                <div
                    class="md:w-full flex flex-col pl-4 md:pl-8 xl:pl-32 min-[1900px]:pl-52 min-[1900px]:pl-60 lg:justify-around justify-between bg-zinc-50 max-[600px]:pb-10">

                    <div class="mt-8 md:mt-0 flex flex-col fade-in" :class="{ 'visible2': isVisible }">
                        <svg width="45px" height="45px" viewBox="0 0 24 24" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd"
                                d="M16 6C14.3432 6 13 7.34315 13 9C13 10.6569 14.3432 12 16 12C17.6569 12 19 10.6569 19 9C19 7.34315 17.6569 6 16 6ZM11 9C11 6.23858 13.2386 4 16 4C18.7614 4 21 6.23858 21 9C21 10.3193 20.489 11.5193 19.6542 12.4128C21.4951 13.0124 22.9176 14.1993 23.8264 15.5329C24.1374 15.9893 24.0195 16.6114 23.5631 16.9224C23.1068 17.2334 22.4846 17.1155 22.1736 16.6591C21.1979 15.2273 19.4178 14 17 14C13.166 14 11 17.0742 11 19C11 19.5523 10.5523 20 10 20C9.44773 20 9.00001 19.5523 9.00001 19C9.00001 18.308 9.15848 17.57 9.46082 16.8425C9.38379 16.7931 9.3123 16.7323 9.24889 16.6602C8.42804 15.7262 7.15417 15 5.50001 15C3.84585 15 2.57199 15.7262 1.75114 16.6602C1.38655 17.075 0.754692 17.1157 0.339855 16.7511C-0.0749807 16.3865 -0.115709 15.7547 0.248886 15.3398C0.809035 14.7025 1.51784 14.1364 2.35725 13.7207C1.51989 12.9035 1.00001 11.7625 1.00001 10.5C1.00001 8.01472 3.01473 6 5.50001 6C7.98529 6 10 8.01472 10 10.5C10 11.7625 9.48013 12.9035 8.64278 13.7207C9.36518 14.0785 9.99085 14.5476 10.5083 15.0777C11.152 14.2659 11.9886 13.5382 12.9922 12.9945C11.7822 12.0819 11 10.6323 11 9ZM3.00001 10.5C3.00001 9.11929 4.1193 8 5.50001 8C6.88072 8 8.00001 9.11929 8.00001 10.5C8.00001 11.8807 6.88072 13 5.50001 13C4.1193 13 3.00001 11.8807 3.00001 10.5Z"
                                fill="#000000" />
                        </svg>
                        <p class="text-4xl lg:text-5xl font-bold text-zinc-800">6<span class="text-2xl font-medium">
                                mil<span class="text-sky-400">+</span></span>
                        </p>
                        <h2 class="text-xl lg:text-2xl font-normal bg-zinc-800 w-max px-2 text-zinc-50">cotas
                            <b>ativas</b>
                        </h2>

                    </div>

                    <div class="mt-8 md:mt-0 flex flex-col fade-in" :class="{ 'visible3': isVisible }">
                        <svg fill="#000000" width="45px" height="45px" viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg" data-name="Layer 1">
                            <path
                                d="M20.87,17.25l-2.71-4.68A6.9,6.9,0,0,0,19,9.25a7,7,0,0,0-14,0,6.9,6.9,0,0,0,.84,3.32L3.13,17.25A1,1,0,0,0,4,18.75l2.87,0,1.46,2.46a1,1,0,0,0,.18.22,1,1,0,0,0,.69.28h.14a1,1,0,0,0,.73-.49L12,17.9l1.93,3.35a1,1,0,0,0,.73.48h.14a1,1,0,0,0,.7-.28.87.87,0,0,0,.17-.21l1.46-2.46,2.87,0a1,1,0,0,0,.87-.5A1,1,0,0,0,20.87,17.25ZM9.19,18.78,8.3,17.29a1,1,0,0,0-.85-.49l-1.73,0,1.43-2.48a7,7,0,0,0,3.57,1.84ZM12,14.25a5,5,0,1,1,5-5A5,5,0,0,1,12,14.25Zm4.55,2.55a1,1,0,0,0-.85.49l-.89,1.49-1.52-2.65a7.06,7.06,0,0,0,3.56-1.84l1.43,2.48Z" />
                        </svg>
                        <p class="text-4xl lg:text-5xl font-bold text-zinc-800">2<span class="text-2xl font-medium">
                                mil<span class="text-sky-400">+</span></span>
                        </p>
                        <h2 class="text-xl lg:text-2xl font-normal bg-zinc-800 w-max px-2 text-zinc-50">cotas
                            <b>contempladas</b>
                        </h2>

                    </div>

                    <div class="mt-8 md:mt-0 flex flex-col fade-in" :class="{ 'visible4': isVisible }">
                        <svg width="45px" height="45px" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <g id="Layer_2" data-name="Layer 2">
                                <g id="invisible_box" data-name="invisible box">
                                    <rect width="48" height="48" fill="none" />
                                </g>
                                <g id="Layer_7" data-name="Layer 7">
                                    <g>
                                        <path
                                            d="M34.3,20.1h0a6.7,6.7,0,0,1-4.1-1.3,2,2,0,0,0-2.8.6,1.8,1.8,0,0,0,.3,2.6A10.9,10.9,0,0,0,32,23.8V26a2,2,0,0,0,4,0V23.8a6.3,6.3,0,0,0,3-1.3,4.9,4.9,0,0,0,2-4h0c0-3.7-3.4-4.9-6.3-5.5s-3.5-1.3-3.5-1.8.2-.6.5-.9a3.4,3.4,0,0,1,1.8-.4,6.3,6.3,0,0,1,3.3.9,1.8,1.8,0,0,0,2.7-.5,1.9,1.9,0,0,0-.4-2.8A9.1,9.1,0,0,0,36,6.3V4a2,2,0,0,0-4,0V6.2c-3,.5-5,2.5-5,5.2s3.3,4.9,6.5,5.5,3.3,1.3,3.3,1.8S35.7,20.1,34.3,20.1Z" />
                                        <path
                                            d="M42.2,31.7a5.2,5.2,0,0,0-4-1.1l-9.9,1.8a4.5,4.5,0,0,0-1.4-3.3L19.8,22H5a2,2,0,0,0-2,2v9a2,2,0,0,0,2,2H8.3l11.2,9.1,20.4-3.7a5,5,0,0,0,2.3-8.7Zm-3,4.8L20.5,39.9,10,31.2V26h8.2l5.9,5.9a.8.8,0,0,1-1.2,1.2l-3.5-3.5a2,2,0,0,0-2.8,2.8l3.5,3.5a4.5,4.5,0,0,0,3.4,1.4,5.7,5.7,0,0,0,1.8-.3h0l13.6-2.4a1.1,1.1,0,0,1,.8.2.9.9,0,0,1,.3.7A1,1,0,0,1,39.2,36.5Z" />
                                    </g>
                                </g>
                            </g>
                        </svg>
                        <p class="text-4xl lg:text-6xl font-bold">
                            <span class="text-2xl text-zinc-800">R$ </span>600<span class="text-2xl font-medium">
                                milhões<span class="text-sky-400">+</span></span>
                        </p>
                        <h2 class="text-xl lg:text-2xl font-normal bg-zinc-800 w-max px-2 text-zinc-50">em <b>crédito
                                contemplado</b></h2>

                    </div>


                </div>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: "Numeros",
    data() {
        return {
            isVisible: false
        };
    },
    mounted() {
        this.observeSection();
    },
    methods: {
        observeSection() {
            const options = {
                root: null, // viewport
                threshold: 0.4 // Quando 80% do elemento estiver visível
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

<style scoped>
svg {
    filter: brightness(0) saturate(100%) invert(82%) sepia(16%) saturate(6118%) hue-rotate(1deg) brightness(94%) contrast(103%);
}


@media (max-width: 768px) {
    .imagem {
        object-position: 65% 30%;
        /* Ajuste específico para telas menores */
    }
}

b {
    font-weight: 300;
}
</style>