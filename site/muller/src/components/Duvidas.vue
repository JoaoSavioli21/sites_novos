<template>
    <section id="duvidas" class="relative z-40 fade-in" :class="{ 'visible': isVisible }" ref="sectionElement">
        <div class="py-12 md:px-16 min-[1100px]:px-32 min-[1500px]:px-60 px-4 w-full gap-y-6 flex flex-col">
            <div class="pb-4">
                <h1 class="text-left text-3xl md:text-3xl font-extrabold text-gray-800 max-[600px]:text-xl">Tire suas
                    dúvidas</h1>
                <div class="w-[80px] bg-yellow-400 h-[8px] mt-2 max-[600px]:w-[55px] h-[5px]"></div>
            </div>
            <div v-for="item in perguntasRespostas" :key="item.codPergunta"
                class="collapse collapse-arrow bg-gray-200 px-2">
                <input type="checkbox" />
                <div class="collapse-title text-lg text-zinc-800 font-medium min-[1900px]:text-xl">{{ item.pergunta }}
                </div>
                <div class="collapse-content text-zinc-800 text-sm">
                    <p class="min-[1900px]:text-lg">{{ item.resposta }}</p>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: "Duvidas",
    data() {
        return {
            isVisible: false,
            perguntasRespostas: []
        };
    },
    created() {
        this.fetchPerguntasRespostas();
    },
    mounted() {
        this.observeSection();
    },
    methods: {
        async fetchPerguntasRespostas() {
            try {
                const response = await fetch('https://restrito.consorcioapice.com.br/apisite/PerguntasRespostas');
                const data = await response.json();
                this.perguntasRespostas = data;
            } catch (error) {
                console.error("Erro ao buscar perguntas e respostas:", error);
            }
        },
        observeSection() {
            const options = {
                root: null, // viewport
                threshold: 0.3 // Quando 30% do elemento estiver visível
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
};
</script>

<style>
.fade-in {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.5s ease-out, transform 0.5s ease-out;
}

.visible {
    animation: visivel 1s;
    animation-fill-mode: forwards;
}

.visible2 {
    animation: visivel 0.6s;
    animation-delay: 0.5s;
    animation-fill-mode: forwards;
}

.visible3 {
    animation: visivel 0.6s;
    animation-delay: 1s;
    animation-fill-mode: forwards;
}

.visible4 {
    animation: visivel 0.6s;
    animation-delay: 1.5s;
    animation-fill-mode: forwards;
}

.visible5 {
    animation: visivel 0.6s;
    animation-delay: 2s;
    animation-fill-mode: forwards;
}

@keyframes visivel {
    100% {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>