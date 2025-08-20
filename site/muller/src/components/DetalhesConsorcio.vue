<template>
    <div
        class="w-full bg-zinc-800 flex justify-start sm:px-60 px-8 items-end h-[220px] min-[1900px]:h-[240px] border-b-2 border-gray-200">
        <router-link to="/">
            <a class="cursor-pointer filtro-branco">
                <svg xmlns="http://www.w3.org/2000/svg" class="size-[40px] sm:size-[50px]  mb-[59px] sm:mb-[52px]"
                    viewBox="0 0 24 24">
                    <path
                        d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8.009 8.009 0 0 1-8 8z" />
                    <path
                        d="m12.707 8.707-1.414-1.414L6.586 12l4.707 4.707 1.414-1.414L10.414 13H16v-2h-5.586l2.293-2.293z" />
                </svg>
            </a>
        </router-link>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-zinc-50 mb-[50px] ml-4 sm:ml-8 text-center py-2">
            PRODUTOS
        </h1>
    </div>
    <div
        class="imagem-consorcio relative flex justify-center items-center h-[120px] md:h-[300px] lg:h-[430px] w-screen mt-[-3px]">
    </div>
    <!--<div class="w-full lg:w-full px-6 lg:px-48 py-20">
        <h1 class="text-5xl font-semibold">{{ titulo }}</h1>
        <p class="mt-6 text-lg text-zinc-600" v-html="descricao1"></p>
    </div>-->

    <!--<div class="w-full bg-zinc-150 px-6 xl:px-48 flex justify-between flex-col lg:flex-row">
        <div class="w-full lg:w-3/5">
            <h1 class="text-5xl font-semibold">Pensou bem, pensou em Ápice</h1>
            <ul id="vantagens" v-html="descricao2" class="mt-6 text-sm text-gray-700">

            </ul>
        </div>
        <div class="w-full lg:w-[400px] h-[300px] lg:h-[600px] overflow-hidden relative mt-12 lg:mt-0 shadow-lg">
            <img :src="imagem" alt="" class="object-cover w-full h-full absolute object-center z-[10] rounded-md">
            <div class="absolute top-0 left-0 w-full h-full bg-black opacity-20 z-[20] rounded-md"></div>
        </div>
    </div>
    -->
</template>

<script>
export default {
    name: "DetalhesConsorcio",
}
</script>

<style scoped>
.imagem-consorcio {
    background-image: url('../assets/bg_consorcios.png');
    background-size: cover;
    background-position-x: center;
}

.vantagens_card svg {
    margin-top: 60px;
}

.vantagens_card:hover svg {
    margin-top: 10px;
    width: 60px;
    height: auto;
}

.vantagens_card:hover h2 {
    font-size: medium;
}


.vantagens_card:hover .vantagens_card_texto {
    bottom: 30px !important;
}
</style>