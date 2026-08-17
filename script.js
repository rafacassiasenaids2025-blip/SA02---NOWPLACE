// ======================================================
// NOWPLACE - MVP
// ======================================================

// URL da API fornecida na documentação
const API_URL = "https://nowplace.onrender.com";

// ======================================================
// LOCALIZAÇÃO DE TESTE
// ======================================================
//
// ATENÇÃO:
// Esta localização é usada SOMENTE para testar o projeto
// quando o computador bloqueia o GPS.
//
// No modo normal, o sistema tenta usar a localização real.
// ======================================================

const LOCALIZACAO_TESTE = {
    lat: -23.5505,
    lng: -46.6333
};


// ======================================================
// VARIÁVEIS
// ======================================================

let stream = null;

let etapaFoto = "ambiente";

let fotoAmbiente = null;
let fotoSelfie = null;

let latitude = null;
let longitude = null;

let usandoLocalizacaoTeste = false;


// ======================================================
// ELEMENTOS DA PÁGINA
// ======================================================

const btnNovoNow =
    document.getElementById("btnNovoNow");

const areaCriacao =
    document.getElementById("areaCriacao");

const usuarioInput =
    document.getElementById("usuario");

const camera =
    document.getElementById("camera");

const canvas =
    document.getElementById("canvas");

const btnAbrirCamera =
    document.getElementById("btnAbrirCamera");

const btnTirarFoto =
    document.getElementById("btnTirarFoto");
    

const previewArea =
    document.getElementById("previewArea");

const previewFoto =
    document.getElementById("previewFoto");

const tipoFoto =
    document.getElementById("tipoFoto");

const btnPublicar =
    document.getElementById("btnPublicar");

const legendaInput =
    document.getElementById("legenda");

const localizacao =
    document.getElementById("localizacao");

const mensagemFeed =
    document.getElementById("mensagemFeed");

const postsContainer =
    document.getElementById("posts");

const btnAtualizar =
    document.getElementById("btnAtualizar");


// ======================================================
// CRIAR BOTÃO DE LOCALIZAÇÃO DE TESTE
// ======================================================
//
// Esse botão é criado pelo JavaScript para você não
// precisar editar o HTML.
// ======================================================

const botaoTeste = document.createElement("button");

botaoTeste.id = "btnLocalizacaoTeste";

botaoTeste.className = "btn-secondary";

botaoTeste.textContent =
    "🧪 Usar localização de teste";

botaoTeste.style.marginBottom = "20px";


// Coloca o botão antes da caixa de localização
localizacao.parentNode.insertBefore(
    botaoTeste,
    localizacao
);


// ======================================================
// ABRIR ÁREA DE CRIAÇÃO
// ======================================================

btnNovoNow.addEventListener("click", () => {

    areaCriacao.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ======================================================
// ABRIR CÂMERA
// ======================================================

btnAbrirCamera.addEventListener(
    "click",
    async () => {

        try {

            stream =
                await navigator.mediaDevices.getUserMedia({

                    video: {
                        facingMode: "user"
                    },

                    audio: false

                });


            camera.srcObject = stream;

            btnAbrirCamera.classList.add("hidden");

            btnTirarFoto.classList.remove("hidden");

            tipoFoto.textContent =
                "📷 Primeiro: tire uma foto do ambiente.";


        } catch (erro) {

            console.error(
                "Erro ao acessar câmera:",
                erro
            );

            alert(
                "Não foi possível acessar a câmera.\n\n" +
                "Verifique se o navegador permitiu o acesso."
            );

        }

    }
);


// ======================================================
// TIRAR FOTO
// ======================================================

btnTirarFoto.addEventListener(
    "click",
    () => {

        // Verifica se a câmera realmente está funcionando
        if (
            camera.videoWidth === 0 ||
            camera.videoHeight === 0
        ) {

            alert(
                "A câmera ainda não está pronta."
            );

            return;
        }


        const contexto =
            canvas.getContext("2d");


        canvas.width =
            camera.videoWidth;

        canvas.height =
            camera.videoHeight;


        contexto.drawImage(
            camera,
            0,
            0,
            canvas.width,
            canvas.height
        );


        const imagemBase64 =
            canvas.toDataURL(
                "image/jpeg",
                0.8
            );


        // ----------------------------------------------
        // PRIMEIRA FOTO: AMBIENTE
        // ----------------------------------------------

        if (etapaFoto === "ambiente") {

            fotoAmbiente =
                imagemBase64;


            previewFoto.src =
                fotoAmbiente;


            previewArea.classList.remove(
                "hidden"
            );


            etapaFoto = "selfie";


            tipoFoto.textContent =
                "🤳 Agora tire uma selfie.";


            alert(
                "✅ Foto do ambiente salva!\n\n" +
                "Agora tire sua selfie."
            );


            return;
        }


        // ----------------------------------------------
        // SEGUNDA FOTO: SELFIE
        // ----------------------------------------------

        if (etapaFoto === "selfie") {

            fotoSelfie =
                imagemBase64;


            previewFoto.src =
                fotoSelfie;


            tipoFoto.textContent =
                "✅ Selfie capturada!";


            btnTirarFoto.classList.add(
                "hidden"
            );


            btnPublicar.classList.remove(
                "hidden"
            );


            alert(
                "✅ Selfie salva!\n\n" +
                "Agora vamos obter sua localização."
            );


            capturarLocalizacao();

        }

    }
);


// ======================================================
// LOCALIZAÇÃO REAL
// ======================================================

function capturarLocalizacao() {

    usandoLocalizacaoTeste = false;


    // Verifica se o navegador possui geolocalização
    if (!navigator.geolocation) {

        localizacao.innerHTML = `
            ❌ Este navegador não possui
            suporte à geolocalização.
            <br><br>
            🧪 Use a localização de teste abaixo.
        `;

        return;
    }


    localizacao.innerHTML = `
        📍 Tentando obter sua localização real...
        <br>
        Aguarde alguns segundos.
    `;


    navigator.geolocation.getCurrentPosition(

        // ----------------------------------------------
        // SUCESSO
        // ----------------------------------------------

        (posicao) => {

            latitude =
                posicao.coords.latitude;

            longitude =
                posicao.coords.longitude;


            usandoLocalizacaoTeste = false;


            localizacao.innerHTML = `
                ✅ <strong>Localização real capturada!</strong>
                <br><br>
                Latitude: ${latitude}
                <br>
                Longitude: ${longitude}
            `;

        },


        // ----------------------------------------------
        // ERRO
        // ----------------------------------------------

        (erro) => {

            console.error(
                "Erro de localização:",
                erro
            );


            localizacao.innerHTML = `
                ⚠️ <strong>A localização real foi bloqueada.</strong>
                <br><br>

                Isso pode acontecer porque
                o computador da escola bloqueia
                o acesso à localização.
                <br><br>

                🧪 Clique em
                <strong>"Usar localização de teste"</strong>
                para continuar o teste do projeto.
            `;

        },

        // ----------------------------------------------
        // CONFIGURAÇÕES
        // ----------------------------------------------

        {
            enableHighAccuracy: true,

            timeout: 8000,

            maximumAge: 0
        }

    );

}


// ======================================================
// LOCALIZAÇÃO DE TESTE
// ======================================================

botaoTeste.addEventListener(
    "click",
    () => {

        latitude =
            LOCALIZACAO_TESTE.lat;

        longitude =
            LOCALIZACAO_TESTE.lng;


        usandoLocalizacaoTeste = true;


        localizacao.innerHTML = `
            🧪 <strong>Modo de teste ativado</strong>
            <br><br>

            Latitude:
            ${latitude}

            <br>

            Longitude:
            ${longitude}

            <br><br>

            <small>
                Esta localização é usada apenas
                para testar o projeto em computadores
                que bloqueiam o GPS.
            </small>
        `;

    }
);


// ======================================================
// PUBLICAR NOW
// ======================================================

btnPublicar.addEventListener(
    "click",
    publicarNow
);


async function publicarNow() {

    const usuario =
        usuarioInput.value.trim();

    const legenda =
        legendaInput.value.trim();


    // ----------------------------------------------
    // VALIDAR NOME
    // ----------------------------------------------

    if (!usuario) {

        alert(
            "Digite seu nome."
        );

        usuarioInput.focus();

        return;
    }


    // ----------------------------------------------
    // VALIDAR FOTOS
    // ----------------------------------------------

    if (
        !fotoAmbiente ||
        !fotoSelfie
    ) {

        alert(
            "Você precisa tirar a foto do ambiente " +
            "e a selfie."
        );

        return;
    }


    // ----------------------------------------------
    // VALIDAR LOCALIZAÇÃO
    // ----------------------------------------------

    if (
        latitude === null ||
        longitude === null
    ) {

        alert(
            "A localização ainda não foi definida.\n\n" +
            "Se o computador bloquear o GPS, " +
            "clique em 'Usar localização de teste'."
        );

        return;
    }


    // ----------------------------------------------
    // DESABILITAR BOTÃO
    // ----------------------------------------------

    btnPublicar.disabled = true;

    btnPublicar.textContent =
        "⏳ Publicando...";


    try {

        // ------------------------------------------
        // DADOS QUE SERÃO ENVIADOS PARA A API
        // ------------------------------------------

        const dadosPost = {

            usuario: usuario,

            fotoAmbiente: fotoAmbiente,

            fotoSelfie: fotoSelfie,

            lat: latitude,

            lng: longitude,

            legenda: legenda

        };


        console.log(
            "Dados enviados para a API:",
            dadosPost
        );


        // ------------------------------------------
        // POST /api/posts
        // ------------------------------------------

        const resposta =
            await fetch(
                `${API_URL}/api/posts`,
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body:
                        JSON.stringify(
                            dadosPost
                        )

                }
            );


        const dados =
            await resposta.json();


        console.log(
            "Resposta da API:",
            dados
        );


        // ------------------------------------------
        // ERRO
        // ------------------------------------------

        if (!resposta.ok) {

            alert(
                dados.erro ||
                dados.mensagem ||
                "Erro ao publicar o Now."
            );

            return;
        }


        // ------------------------------------------
        // SALVAR NO STORAGE
        // ------------------------------------------

        localStorage.setItem(
            "nowplace_usuario",
            usuario
        );


        localStorage.setItem(
            "nowplace_ultimo_post",
            new Date().toISOString()
        );


        // ------------------------------------------
        // SUCESSO
        // ------------------------------------------

        alert(
            "🎉 Now publicado com sucesso!"
        );


        // Mostra o endereço retornado pela API
        if (dados.endereco) {

            localizacao.innerHTML = `
                📍 <strong>${dados.endereco}</strong>
                <br><br>
                Now publicado com sucesso!
            `;

        }


        // ------------------------------------------
        // PARAR CÂMERA
        // ------------------------------------------

        if (stream) {

            stream
                .getTracks()
                .forEach(
                    track =>
                        track.stop()
                );

        }


        // ------------------------------------------
        // ATUALIZAR FEED
        // ------------------------------------------

        verificarStatusECarregarFeed();


    } catch (erro) {

        console.error(
            "Erro:",
            erro
        );


        alert(
            "❌ Não foi possível conectar à API.\n\n" +
            "Verifique sua internet."
        );


    } finally {

        btnPublicar.disabled =
            false;

        btnPublicar.textContent =
            "🚀 Publicar Now";

    }

}


// ======================================================
// VERIFICAR STATUS DO USUÁRIO
// ======================================================

async function verificarStatusECarregarFeed() {
    const usuario = localStorage.getItem("nowplace_usuario");

    if (!usuario) {
        mensagemFeed.innerHTML = `🔒 <strong>Feed bloqueado</strong><br><br>Publique um Now para visualizar publicações próximas.`;
        return;
    }

    try {
        mensagemFeed.innerHTML = "🔄 Verificando seu status...";

        const resposta = await fetch(`${API_URL}/api/posts/status/${encodeURIComponent(usuario)}`);
        const status = await resposta.json();

        if (!status.liberado) {
            mensagemFeed.innerHTML = `🔒 <strong>Feed bloqueado</strong><br><br>Você precisa publicar um Now nas últimas 24 horas.`;
            postsContainer.innerHTML = "";
            return;
        }

        mensagemFeed.innerHTML = `✅ <strong>Feed liberado!</strong><br>Buscando Nows próximos...`;

        if (latitude === null || longitude === null) {
            capturarLocalizacao();
            return;
        }

        carregarPosts(usuario);

    } catch (erro) {
        console.error(erro);
        mensagemFeed.innerHTML = `❌ Erro ao verificar o status do usuário.`;
    }
}

// ======================================================
// BUSCAR POSTS PRÓXIMOS
// ======================================================

async function carregarPosts(usuario) {
    if (latitude === null || longitude === null) {
        latitude = LOCALIZACAO_TESTE.lat;
        longitude = LOCALIZACAO_TESTE.lng;
    }

    const raioKm = 500;

    const parametros = new URLSearchParams({
        usuario: usuario,
        lat: latitude,
        lng: longitude,
        raioKm: raioKm
    });

    try {
        mensagemFeed.innerHTML = "🔄 Buscando Nows dos alunos...";

        const resposta = await fetch(`${API_URL}/api/posts?${parametros}`);
        const dados = await resposta.json();

        if (resposta.status === 403) {
            mensagemFeed.innerHTML = `🔒 <strong>Feed bloqueado</strong><br><br>Publique um Now para liberar.`;
            return;
        }

        if (!resposta.ok) {
            throw new Error("Erro ao buscar posts.");
        }

        renderizarPosts(dados);

    } catch (erro) {
        console.error(erro);
        mensagemFeed.innerHTML = `❌ Erro ao carregar os posts da turma.`;
    }
}
// ======================================================
// MOSTRAR POSTS NA TELA
// ======================================================

function renderizarPosts(posts) {
    postsContainer.innerHTML = "";

    if (!posts || posts.length === 0) {
        mensagemFeed.innerHTML = `📭 Nenhum Now encontrado nas proximidades.`;
        return;
    }

    mensagemFeed.innerHTML = `📍 ${posts.length} Now(s) encontrado(s).`;

    posts.forEach(post => {
        const card = document.createElement("article");
        card.className = "post-card";

        card.innerHTML = `
            <div class="photo-container">
                <img class="photo-main" src="${post.fotoAmbiente}" alt="Foto do ambiente" draggable="false">
                <img class="photo-small" src="${post.fotoSelfie}" alt="Selfie" draggable="true">
            </div>
            <div class="post-info">
                <div class="post-user">👤 ${post.usuario}</div>
                <div class="post-address">📍 ${post.endereco || "Local não informado"}</div>
                <div class="post-caption">${post.legenda || "Sem legenda."}</div>
            </div>
        `;

        const fotoPrincipal = card.querySelector(".photo-main");
        const fotoPequena = card.querySelector(".photo-small");

        fotoPequena.addEventListener("dragstart", evento => {
            evento.dataTransfer.setData("text/plain", "trocar-fotos");
        });

        fotoPrincipal.addEventListener("dragover", evento => evento.preventDefault());

        fotoPrincipal.addEventListener("drop", evento => {
            evento.preventDefault();
            const temp = fotoPrincipal.src;
            fotoPrincipal.src = fotoPequena.src;
            fotoPequena.src = temp;
        });

        postsContainer.appendChild(card);
    });
}