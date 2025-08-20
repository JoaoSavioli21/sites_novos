<template>
    <section id="contato-section" class="relative fade-in" :class="{ 'visible': isVisible }" ref="sectionElement">
        <div
            class=" min-[1900px]:top-[280px] w-[84%] max-[600px]:fixed max-[600px]:w-[95%] max-[600px]:top-[280px] max-[600px]:left-[10px] h-[43.5%] max-[600px]:h-[20%] absolute bottom-[80px] gradiente_azul2 rounded-xl mr-auto ml-auto left-0 right-0 z-[0]">
        </div>
        <div class="w-full relative px-6 lg:px-60 mt-8">
            <h1 class="text-left text-3xl md:text-3xl font-extrabold text-gray-800 max-[600px]:text-xl">
                Quem confiou e conquistou
            </h1>
            <div class="w-[80px] max-[600px]:w-[55px] bg-sky-400 h-[8px] max-[600px]:h-[5px] mt-2"></div>
            <p class="text-left text-lg md:text-md font-regular min-[1900px]:text-xl mt-2 max-[600px]:text-sm">
                Conheça algumas
                histórias de sucesso de quem se planejou conosco.</p>
        </div>
        <div class="w-full px-6 lg:px-60 flex justify-between mt-16 z-[100] max-[900px]:overflow-x-auto">
            <div v-for="cliente in clientes" :key="cliente.id"
                class="shadow-lg w-[300px] h-[400px] min-[1900px]:w-[450px] min-[1900px]:h-[550px] relative overflow-hidden card_cliente cursor-pointer rounded-sm">
                <div class="gradiente_preto absolute w-full h-[120%] transition-all duration-300 z-[90]"></div>
                <img :src="cliente.imagem" class="overflow-hidden w-full h-full z-[80] object-cover"
                    :class="{ 'object-left': cliente.id == 2 }">
                <div class="px-6 z-[100] absolute card_texto transition-all duration-300"
                    :class="[{ 'card_texto1': cliente.id == 1 }, { 'card_texto2': cliente.id == 2 || cliente.id == 3 }]">
                    <h1 class="text-3xl text-white font-bold">{{ cliente.cidade }}, <br><span class="text-5xl">{{
                        cliente.uf }}</span></h1>
                    <p class="text-white mt-6 text-sm">{{ cliente.texto }}</p>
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
            clientes: [
                { id: 1, cidade: 'Pará de Minas', uf: 'MG', texto: 'Trator entregue 13/05/2020 pela Concessionária Mahindra de Pará de Minas. Consorciado Feliz da vida. O AGRO não para.', imagem: require("../assets/entrega_1.jpeg") },
                { id: 2, cidade: 'Orleans', uf: 'SC', texto: 'No dia 05 de janeiro, o Consórcio Nacional Mahindra (CNM), junto à concessionária parceira scarpamahindra, realizaram a entrega de um trator Mahindra 86-110 P para o cliente Everton, na cidade de Orleans-SC.', imagem: require("../assets/entrega_2.jpeg") },
                { id: 3, cidade: 'Baependi', uf: 'MG', texto: 'No dia 25 de março, o Consórcio Nacional Mahindra (CNM), junto à concessionária parceira @minasulcooperativa, realizaram a entrega de um trator Mahindra 6075 para o Sr. Odair, na cidade de Baependi-MG.', imagem: require("../assets/entrega_3.jpeg") }
            ],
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

.gradiente_preto {
    background: rgb(0, 0, 0);
    background: linear-gradient(180deg, rgba(0, 0, 0, 0) 35%, rgba(0, 0, 0, 1) 100%);
}

.gradiente_preto {
    transform: translateY(0px);
}

.card_cliente:hover .gradiente_preto {
    transform: translateY(-15%);
}

.card_cliente:hover .card_texto {
    bottom: 20px;
}

.card_texto2 {
    bottom: -40%;
}

.card_texto1 {
    bottom: -25%;
}

@media (min-width: 1900px) {
    .card_texto1 {
        bottom: -11%;
    }

    .card_texto2 {
        bottom: -15%;
    }
}
</style>