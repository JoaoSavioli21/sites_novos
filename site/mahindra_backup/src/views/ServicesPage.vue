<template>
    <section id="servicos">
        <div
            class="w-full bg-white flex justify-start px-4 sm:px-60 px-8 items-end h-[210px] min-[1900px]:h-[250px] border-b-2 border-gray-200">
            <router-link to="/">
                <a class="cursor-pointer ">
                    <svg xmlns="http://www.w3.org/2000/svg" class="size-[40px] sm:size-[50px]  mb-[59px] sm:mb-[52px]"
                        viewBox="0 0 24 24">
                        <path
                            d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8.009 8.009 0 0 1-8 8z" />
                        <path
                            d="m12.707 8.707-1.414-1.414L6.586 12l4.707 4.707 1.414-1.414L10.414 13H16v-2h-5.586l2.293-2.293z" />
                    </svg>
                </a>
            </router-link>
            <h1
                class="text-3xl sm:text-4xl font-extrabold gradiente_cinza text-gray-700 mb-[50px] ml-4 sm:ml-8 text-center py-2">
                SERVIÇOS
            </h1>
        </div>
        <div class="pb-24 pt-12 px-2 lg:px-48 h-fit">
            <div class="w-full justify-center h-fit flex flex-col-reverse lg:flex-row rounded-md p-8">
                <div
                    class="w-full sm:w-[1000px] min-[1900px]:w-[70%] flex sm:justify-center sm:gap-x-0 flex-wrap justify-center gap-x-4">
                    <div class="sm:ml-12 servico-box w-[240px] h-[260px] rounded-md bg-white shadow-md flex flex-col p-4 mt-4 mb-4"
                        v-for="servico in services" :key="servico.id">
                        <div class="h-1/4" v-html="servico.svg"></div>
                        <div class="h-3/4 flex flex-col justify-around">
                            <h2 class="font-bold text-red-500">{{ servico.title }}</h2>
                            <p class="text-sm text-slate-500">{{ servico.text }}</p>

                            <template
                                v-if="servico.title === 'Grupos encerrados' || servico.id === 5 || servico.id === 6">
                                <a :href="servico.route" target="_blank">
                                    <button
                                        class="transition-all duration-300 gradiente_azul2 text-white rounded-lg py-0 h-[2rem] w-[100px] hover:bg-red-400 font-bold">
                                        Acessar
                                    </button>
                                </a>
                            </template>

                            <template v-else>
                                <router-link :to="servico.route">
                                    <button
                                        class="transition-all duration-300 gradiente_azul2 text-white rounded-lg py-0 h-[2rem] w-[100px] hover:bg-red-400 font-bold">
                                        Acessar
                                    </button>
                                </router-link>
                            </template>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: "ServicesPage",
    data() {
        return {
            services: [
                {
                    id: 1, title: '2ª via do boleto', text: 'Obter a 2ª via do boleto do pagamento da cota.', route: '/servicos/2_via_boleto', svg: `<svg width="50px" height="50px" viewBox="-0.5 0 25 25" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M1.99023 8.56V16.56C1.99023 17.6209 2.41166 18.6383 3.1618 19.3884C3.91195 20.1386 4.92937 20.56 5.99023 20.56H17.9902C19.0511 20.56 20.0685 20.1386 20.8187 19.3884C21.5688 18.6383 21.9902 17.6209 21.9902 16.56V8.56C21.9902 7.49913 21.5688 6.48171 20.8187 5.73157C20.0685 4.98142 19.0511 4.56 17.9902 4.56H5.99023C4.92937 4.56 3.91195 4.98142 3.1618 5.73157C2.41166 6.48171 1.99023 7.49913 1.99023 8.56Z"
                                stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M5.99023 8.56V16.56" stroke="#000000" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M8.99023 12.56V16.56" stroke="#000000" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M8.99023 8.56V9.56" stroke="#000000" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M14.9902 8.56V16.56" stroke="#000000" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M12 16.5V16.56" stroke="#000000" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M12 8.56V13.56" stroke="#000000" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M17.9902 13.56V16.56" stroke="#000000" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M17.9902 8.56V10.56" stroke="#000000" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg>`},
                {
                    id: 2, title: 'Resultados de assembleias', text: 'Consulte o resultado da assembleia do seu grupo.', route: '/servicos/resultados_assembleias', svg: `<svg fill="#000000" height="50px" width="50px" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" 
	 viewBox="0 0 419.719 419.719" xml:space="preserve">
<path d="M145.027,149.652c10.718,6.367,22.734,9.551,34.752,9.551c12.017,0,24.034-3.184,34.752-9.551
	c25.498-15.148,39.326-45.114,37.938-82.214c-0.957-25.582-13.389-43.639-30.135-54.657c-0.58-0.469-1.216-0.876-1.901-1.209
	c-8.487-5.219-17.975-8.7-27.584-10.503c-2.151-0.404-7.072-0.972-11.989-1.057c-4.78-0.083-9.567,0.309-11.171,0.552
	c-30.694,4.65-61.084,26.292-62.601,66.875C105.701,104.538,119.529,134.504,145.027,149.652z M127.074,68.186
	c1.202-32.141,27.276-47.505,52.704-48.53c8.381,0.338,16.833,2.234,24.44,5.774c-7.743,20.194-27.958,28.666-45.52,29.748
	c-5.513,0.339-9.706,5.083-9.367,10.595c0.341,5.513,5.102,9.706,10.596,9.366c27.731-1.707,50.177-15.996,60.786-37.65
	c6.818,7.646,11.288,17.827,11.77,30.696c1.105,29.554-9.161,52.98-28.167,64.271c-15.136,8.992-33.94,8.991-49.074,0
	C136.235,121.166,125.968,97.74,127.074,68.186z M167.723,200.666c-30.837,4.088-52.085,21.795-56.837,47.452L89.508,363.428h67.895
	c5.522,0,10,4.477,10,10c0,5.523-4.478,10-10,10H77.486c-2.971,0-5.788-1.218-7.688-3.503c-1.899-2.284-2.686-5.192-2.145-8.113
	L91.22,244.579c6.313-34.08,34.62-58.483,73.875-63.687c19.159-2.541,39.04-0.003,55.979,7.145
	c18.922,7.985,33.178,21.087,41.227,37.889c2.386,4.981,0.282,10.953-4.698,13.339c-4.981,2.387-10.953,0.282-13.339-4.698
	C230.648,206.143,195.037,197.045,167.723,200.666z M184.528,256.792c-0.001-5.523,4.477-10,9.999-10.001l19.506-0.002
	c5.522,0,10,4.476,10.001,9.999c0.001,5.523-4.477,10-9.999,10.001l-19.506,0.002C189.006,266.792,184.529,262.315,184.528,256.792z
	 M327.802,302.438l-26.724,0.052l-8.169-25.3l-0.006-0.019c-0.008-0.025-0.016-0.05-0.024-0.075
	c-2.409-7.483-8.312-13.382-15.788-15.78c-6.213-1.994-12.826-1.45-18.628,1.532c-5.804,2.983-10.097,8.046-12.084,14.241
	l-8.199,25.401l-25.376-0.05c-8.364-0.463-16.25,3.276-21.168,10.066c-3.831,5.288-5.374,11.751-4.344,18.199
	c1.029,6.448,4.509,12.11,9.802,15.944l21.632,15.655c0,0-8.529,26.154-8.605,26.544c-1.932,7.111-0.54,14.796,3.814,20.777
	c3.836,5.269,9.494,8.729,15.935,9.741c6.434,1.013,12.886-0.541,18.161-4.382l21.597-15.754l20.453,14.918
	c4.45,3.656,9.896,5.57,15.46,5.57c2.539,0,5.104-0.399,7.61-1.213c6.208-2.018,11.259-6.333,14.222-12.151
	c2.965-5.82,3.484-12.444,1.459-18.666l-8.304-25.385l21.637-15.655c0.31-0.224,0.604-0.465,0.883-0.72
	c5.771-4.616,9.187-11.666,9.187-19.079C352.234,313.39,341.283,302.438,327.802,302.438z M330.4,330.43
	c-0.229,0.166-0.449,0.341-0.661,0.525l-26.846,19.424c-3.521,2.548-4.993,7.079-3.643,11.211l10.567,32.305
	c0.494,1.519,0.046,2.772-0.267,3.384c-0.312,0.612-1.063,1.714-2.581,2.208c-1.479,0.481-3.072,0.164-4.261-0.846
	c-0.188-0.16-0.382-0.312-0.581-0.458l-26.608-19.408c-1.756-1.281-3.824-1.921-5.893-1.921s-4.138,0.64-5.894,1.921l-27.483,20.048
	c-1.278,0.932-2.599,0.895-3.273,0.788c-0.673-0.106-1.94-0.475-2.873-1.756c-0.839-1.152-1.066-2.595-0.624-3.959
	c0.091-0.28,0.168-0.563,0.233-0.848l10.29-31.458c1.351-4.131-0.121-8.662-3.643-11.21l-27.537-19.929
	c-1.298-0.94-1.673-2.219-1.782-2.899c-0.108-0.679-0.149-2.013,0.792-3.312c0.908-1.254,2.379-1.935,3.933-1.825
	c0.231,0.017,0.463-0.013,0.695-0.013l32.975,0.026c0.007,0,0.013,0,0.02,0c4.339,0,8.184-2.76,9.517-6.89l10.446-32.342
	c0.485-1.516,1.579-2.257,2.188-2.569c0.608-0.313,1.857-0.759,3.374-0.273c1.365,0.438,2.403,1.474,2.854,2.841
	c0.009,0.028,0.021,0.07,0.029,0.095l10.424,32.248c1.334,4.13,5.178,6.89,9.517,6.89c0.006,0,0.014,0,0.02,0l33.999-0.028
	c2.433,0,4.412,1.999,4.412,4.432C332.234,328.259,331.565,329.583,330.4,330.43z"/>
</svg>`},
                {
                    id: 3, title: 'Grupos encerrados', text: 'Consulte valores disponíveis em grupos encerrados.', route: 'https://restrito.consorcioapice.com.br/restrito/NewRNP/RNPGruposNewLayout.asp', svg: `<svg width="50px" height="50px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M16 6C14.3432 6 13 7.34315 13 9C13 10.6569 14.3432 12 16 12C17.6569 12 19 10.6569 19 9C19 7.34315 17.6569 6 16 6ZM11 9C11 6.23858 13.2386 4 16 4C18.7614 4 21 6.23858 21 9C21 10.3193 20.489 11.5193 19.6542 12.4128C21.4951 13.0124 22.9176 14.1993 23.8264 15.5329C24.1374 15.9893 24.0195 16.6114 23.5631 16.9224C23.1068 17.2334 22.4846 17.1155 22.1736 16.6591C21.1979 15.2273 19.4178 14 17 14C13.166 14 11 17.0742 11 19C11 19.5523 10.5523 20 10 20C9.44773 20 9.00001 19.5523 9.00001 19C9.00001 18.308 9.15848 17.57 9.46082 16.8425C9.38379 16.7931 9.3123 16.7323 9.24889 16.6602C8.42804 15.7262 7.15417 15 5.50001 15C3.84585 15 2.57199 15.7262 1.75114 16.6602C1.38655 17.075 0.754692 17.1157 0.339855 16.7511C-0.0749807 16.3865 -0.115709 15.7547 0.248886 15.3398C0.809035 14.7025 1.51784 14.1364 2.35725 13.7207C1.51989 12.9035 1.00001 11.7625 1.00001 10.5C1.00001 8.01472 3.01473 6 5.50001 6C7.98529 6 10 8.01472 10 10.5C10 11.7625 9.48013 12.9035 8.64278 13.7207C9.36518 14.0785 9.99085 14.5476 10.5083 15.0777C11.152 14.2659 11.9886 13.5382 12.9922 12.9945C11.7822 12.0819 11 10.6323 11 9ZM3.00001 10.5C3.00001 9.11929 4.1193 8 5.50001 8C6.88072 8 8.00001 9.11929 8.00001 10.5C8.00001 11.8807 6.88072 13 5.50001 13C4.1193 13 3.00001 11.8807 3.00001 10.5Z" fill="#000000"/>
</svg>`},
                {
                    id: 4, title: 'Lances', text: 'Aumente suas chances de contemplação com lances.', route: '/servicos/envie_seu_lance', svg: `<svg fill="#000000" height="50px" width="50px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" 
	 viewBox="0 0 512 512" xml:space="preserve">
<g>
	<g>
		<path d="M475.542,203.546c-15.705-15.707-38.776-18.531-57.022-9.796L296.42,71.648c8.866-18.614,5.615-41.609-9.775-56.999
			c-19.528-19.531-51.307-19.531-70.837,0L144.97,85.486c-19.529,19.529-19.529,51.307,0,70.836
			c15.351,15.353,38.31,18.678,56.999,9.775l25.645,25.645L14.902,404.454c-19.575,19.574-19.578,51.259,0,70.836
			c19.575,19.576,51.259,19.579,70.837,0l212.712-212.711l25.642,25.641c-8.868,18.615-5.617,41.609,9.774,57
			c9.46,9.46,22.039,14.672,35.419,14.672s25.957-5.21,35.418-14.672l70.837-70.837
			C495.072,254.853,495.072,223.077,475.542,203.546z M192.196,132.71c-6.51,6.509-17.103,6.507-23.613,0
			c-6.509-6.511-6.509-17.102,0-23.612l70.837-70.837c6.509-6.509,17.1-6.512,23.612,0c6.51,6.51,6.51,17.102,0.001,23.612
			L192.196,132.71z M62.127,451.676c-6.526,6.525-17.086,6.526-23.612,0c-6.525-6.525-6.526-17.087,0-23.612l212.712-212.712
			l23.612,23.613L62.127,451.676z M227.614,144.516l11.805-11.807l35.419-35.419L392.9,215.353l-47.224,47.225L227.614,144.516z
			 M451.931,250.772l-70.837,70.837c-6.526,6.526-17.086,6.526-23.612,0c-6.51-6.51-6.51-17.103,0-23.613l70.838-70.837
			c6.524-6.526,17.086-6.525,23.611,0C458.457,233.684,458.457,244.245,451.931,250.772z"/>
	</g>
</g>
<g>
	<g>
		<path d="M461.691,411.822H328.12c-27.619,0-50.089,22.47-50.089,50.089v33.393c0,9.221,7.476,16.696,16.696,16.696h200.357
			c9.221,0,16.696-7.476,16.696-16.696v-33.393C511.781,434.292,489.311,411.822,461.691,411.822z M478.388,478.607H311.424v-16.696
			c0-9.206,7.49-16.696,16.696-16.696h133.571c9.206,0,16.696,7.49,16.696,16.696V478.607z"/>
	</g>
</g>
</svg>`},
                {
                    id: 5, title: 'Área Restrita', text: 'Acesso para funcionários e consorciados.', route: 'https://restrito.consorcioapice.com.br/restrito/NewLogin/NewLoginApiceNovoLayout.asp', svg: `<svg width="50px" height="50px" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    
    <title>/svg/ic-locker-closed</title>
    <desc>Created with Sketch.</desc>
    <defs>

</defs>
    <g id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="ic-locker-closed" fill-rule="nonzero" fill="#4A4A4A">
            <path d="M4.8,10.9953976 L4.8,10.9953976 L4.8,19.0046024 C4.8,19.5443356 5.20329495,20 5.70078449,20 L18.2992155,20 C18.7998322,20 19.2,19.5543453 19.2,19.0046024 L19.2,10.9953976 C19.2,10.4556644 18.796705,10 18.2992155,10 L5.70078449,10 C5.20016778,10 4.8,10.4456547 4.8,10.9953976 L4.8,10.9953976 Z M3,10.9953976 C3,9.33850596 4.2083756,8 5.70078449,8 L18.2992155,8 C19.7882905,8 21,9.34828102 21,10.9953976 L21,19.0046024 C21,20.661494 19.7916244,22 18.2992155,22 L5.70078449,22 C4.2117095,22 3,20.651719 3,19.0046024 L3,10.9953976 Z M18,8 L16,8 C16,5.790861 14.209139,4 12,4 C9.790861,4 8,5.790861 8,8 L6,8 C6,4.6862915 8.6862915,2 12,2 C15.3137085,2 18,4.6862915 18,8 Z M12,16 C12.5522847,16 13,15.5522847 13,15 C13,14.4477153 12.5522847,14 12,14 C11.4477153,14 11,14.4477153 11,15 C11,15.5522847 11.4477153,16 12,16 Z" id="Rectangle-86">

</path>
        </g>
    </g>
</svg>`
                },

                {
                    id: 6, title: 'Informe de bens e direitos', text: 'Informes de bens e direitos 2025 para declaração de imposto de renda.', route: 'https://restrito.consorcioapice.com.br/restrito/NewLogin/NewLoginApiceNovoLayout.asp', svg: `<svg width="45px" height="45px" viewBox="0 0 24 24" id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><defs><style>.cls-1{fill:none;stroke:#020202;stroke-miterlimit:10;stroke-width:1.9200000000000004;}</style></defs><line class="cls-1" x1="17.73" y1="11.05" x2="10.09" y2="11.05"></line><line class="cls-1" x1="17.73" y1="14.86" x2="10.09" y2="14.86"></line><line class="cls-1" x1="17.73" y1="18.68" x2="10.09" y2="18.68"></line><polygon class="cls-1" points="20.59 6.27 20.59 22.5 3.41 22.5 3.41 1.5 15.82 1.5 20.59 6.27"></polygon><polygon class="cls-1" points="20.59 6.27 20.59 7.23 14.86 7.23 14.86 1.5 15.82 1.5 20.59 6.27"></polygon><line class="cls-1" x1="6.27" y1="11.05" x2="8.18" y2="11.05"></line><line class="cls-1" x1="6.27" y1="14.86" x2="8.18" y2="14.86"></line><line class="cls-1" x1="6.27" y1="18.68" x2="8.18" y2="18.68"></line></g></svg>`
                }
            ]
        }
    },
    methods: {
        voltarTelaInicial() {
            this.$emit('ativar-item-apice')
        }
    }
}
</script>

<style scpoed>
.servico-box svg {
    filter: brightness(0) saturate(100%) invert(38%) sepia(41%) saturate(1846%) hue-rotate(328deg) brightness(98%) contrast(97%);
}

.contatos li {
    margin-top: 12px;
}
</style>