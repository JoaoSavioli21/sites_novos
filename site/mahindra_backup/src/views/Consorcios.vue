<template>
    <section id="Consorcios">
        <DetalhesConsorcio id=0 />
    </section>
</template>

<script>
import DetalhesConsorcio from '@/components/DetalhesConsorcio.vue';

export default {

    name: 'Consorcios',
    components: {
        DetalhesConsorcio
    },
    data() {
        return {
            urlImagem: require("../assets/bg_consorcios.jpg")
        }
    }
}
</script>

<style scoped></style>