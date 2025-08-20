<template>
    <section id="ConsorcioIndustrial" class="bg-zinc-50">
        <DetalhesConsorcio titulo="Consórcio de Máquinas Industriais" descricao1="Pensando em comprar sua primeira moto ou trocar a atual? Aposte no
            Consórcio de
            Motos da
            Embracon para realizar o seu sonho! Com o consórcio de motos você não precisa dar um valor de entrada,
            as parcelas são muito acessíveis e o melhor, livres de juros!" descricao2="<li>Consórcio das maiores empresas de máquinas agrícolas do Brasil.</li>
                <li>Os tratores mais confiáveis do mercado.</li>
                <li>Prazos de até 120 meses.</li>" :imagem="urlImagem" id=2 />
        <OpcoesConsorcio />
    </section>
</template>

<script>
import OpcoesConsorcio from '@/components/OpcoesConsorcio.vue';
import DetalhesConsorcio from '@/components/DetalhesConsorcio.vue';

export default {

    name: 'ConsorcioIndustrial',
    components: {
        OpcoesConsorcio,
        DetalhesConsorcio
    },
    data() {
        return {
            urlImagem: require("../assets/bg_consorcio_industrial.jpg")
        }
    }
}
</script>

<style scoped></style>