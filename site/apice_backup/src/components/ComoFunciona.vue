<template>
    <section id="ComoFunciona" class="fade-in relative" :class="{ 'visible': isVisible }" ref="sectionElement">
        <div class="w-full pb-8 lg:pb-28 xl:py-0 px-6 min-[1100px]:px-32 min-[1500px]:px-60 mt-8">
            <h1 class="text-left text-3xl md:text-3xl font-extrabold text-gray-800 max-[600px]:text-xl">Com você em
                todas as etapas
            </h1>
            <div class="w-[80px] bg-sky-500 h-[8px] mt-2 max-[600px]:w-[55px] max-[600px]:h-[5px]"></div>
            <p class="text-lg md:text-md font-regular min-[1900px]:text-xl mt-2 max-[600px]:text-sm">Trabalhamos da
                adesão à
                compra do bem, para que você possa se concentrar no seu negócio.</p>
        </div>
        <div class="pt-10 max-[600px]:pt-2 flex justify-center relative">

            <div
                class="shadow-md px-10 py-20 flex lg:justify-center gap-x-6 gap-y-20 items-center overflow-x-auto relative fundo_como_funciona w-full">

                <div class="flex flex-col min-w-[240px] max-w-[240px] min-[1900px]:max-w-[340px] min-[1900px]:px-6 rounded-3xl relative items-center fade-in z-30 shadow-md growth-0"
                    :class="{ 'visible2': isVisible }">
                    <div class="absolute top-[-36px] bg-white rounded-full w-[62px] text-center py-3 shadow-lg">
                        <span class="text-sky-500 text-4xl text-center font-black">1</span>
                    </div>
                    <div class="w-full bg-sky-500 h-[110px] pt-[35px] pb-2 rounded-t-lg">
                        <h1 class="text-2xl font-bold text-center text-white max-[600px]:text-xl">Escolha do<br>
                            crédito</h1>
                    </div>
                    <div
                        class="bg-white rounded-b-lg text-gray-800 py-4 h-[140px] min-[1900px]:h-[180px] flex items-center">
                        <p class="text-sm min-[1900px]:text-lg font-regular px-6 text-center">Converse com um
                            especialista
                            capacitado para
                            <b>compreender seu momento</b> e apresentar as <b>melhores opções de grupos e planos.</b>
                        </p>
                    </div>
                </div>

                <div class="flex flex-col min-w-[240px] max-w-[240px] min-[1900px]:max-w-[340px] min-[1900px]:px-6 rounded-3xl relative items-center fade-in z-30 shadow-md growth-0"
                    :class="{ 'visible3': isVisible }">
                    <div class="absolute top-[-36px] bg-white rounded-full w-[62px] text-center py-3 shadow-lg">
                        <span class="text-sky-500 text-4xl text-center font-black">2</span>
                    </div>
                    <div class="w-full bg-sky-500 h-[110px] pt-[35px] pb-2 rounded-t-lg">
                        <h1 class="text-2xl font-bold text-center text-white max-[600px]:text-xl">Oferta de
                            <br>lances
                        </h1>
                    </div>
                    <div
                        class="bg-white rounded-b-lg text-gray-800 py-4 h-[140px] min-[1900px]:h-[180px] flex items-center">
                        <p class="text-sm min-[1900px]:text-lg font-regular px-6 text-center">Conte com nosso apoio na
                            <b>análise e oferta de
                                lances</b> para proporcionar as <b>melhores condições de contemplação</b> para sua
                            necessidade.
                        </p>
                    </div>
                </div>

                <div class="flex flex-col min-w-[240px] max-w-[240px] min-[1900px]:max-w-[340px] min-[1900px]:px-6 rounded-3xl relative items-center fade-in z-30 shadow-md growth-0"
                    :class="{ 'visible4': isVisible }">
                    <div class="absolute top-[-36px] bg-white rounded-full w-[62px] text-center py-3 shadow-lg">
                        <span class="text-sky-500 text-4xl text-center font-black">3</span>
                    </div>
                    <div class="w-full bg-sky-500 h-[110px] pt-[35px] pb-2 rounded-t-lg">
                        <h1 class="text-2xl font-bold text-center text-white max-[600px]:text-xl">Análise de<br>
                            crédito</h1>
                    </div>
                    <div
                        class="bg-white rounded-b-lg text-gray-800 py-4 h-[140px] min-[1900px]:h-[180px] flex items-center">
                        <p class="text-sm min-[1900px]:text-lg font-regular px-6 text-center">Conte com nosso suporte
                            para <b>obter a
                                documentação necessária</b> e <b>realizar seu objetivo com rapidez e segurança.</b>
                        </p>
                    </div>
                </div>

                <div class="flex flex-col  min-w-[240px] max-w-[240px] min-[1900px]:max-w-[340px] min-[1900px]:px-6 rounded-3xl relative items-center fade-in z-30 shadow-md growth-0"
                    :class="{ 'visible5': isVisible }">
                    <div class="absolute top-[-36px] bg-white rounded-full w-[62px] text-center py-3 shadow-lg">
                        <span class="text-sky-500 text-4xl text-center font-black">4</span>
                    </div>
                    <div class="w-full bg-sky-500 h-[110px] pt-[35px] pb-2 rounded-t-lg">
                        <h1 class="text-2xl font-bold text-center text-white max-[600px]:text-xl">Escolha <br>do bem
                        </h1>
                    </div>
                    <div
                        class="bg-white rounded-b-lg text-gray-800 py-4 h-[140px] min-[1900px]:h-[180px] flex items-center">
                        <p class="text-sm min-[1900px]:text-lg font-regular px-6 text-center">Conte conosco para buscar
                            as <b>melhores
                                condições na compra de suas máquinas, embarcações, veículos e implementos
                                rodoviários.</b>
                        </p>
                    </div>
                </div>
            </div>


        </div>
    </section>
</template>

<script>
export default {
    name: 'ComoFunciona',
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
.fundo_como_funciona {
    background-image: url('../assets/bg_como_funciona.png');
    background-size: cover;
    background-position: top;
    background-position-x: left;
}
</style>