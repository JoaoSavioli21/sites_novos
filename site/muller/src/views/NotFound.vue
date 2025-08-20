<template>
    <section id="NotFound">
        <div class="w-screen h-screen bg-slate-50 flex justify-center items-center flex-col">
            <img src="../assets/404.png" alt="" class="w-[300px] h-auto">
            <h1 class="text-3xl">Página não encontrada</h1>
            <RouterLink to="/">
                <p class="text-blue-500 text-2xl">Voltar a página inicial</p>
            </RouterLink>
        </div>
    </section>
</template>

<script>
export default {
    name: 'NotFound'
}
</script>