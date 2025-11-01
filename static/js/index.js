// Cálculo do peso da barra retangular
function calcularPeso() {
    try {
        // Obter valores dos campos (usando verificações de segurança)
        const espessuraInput = document.getElementById('espessura');
        const larguraInput = document.getElementById('largura');
        const comprimentoInput = document.getElementById('comprimento');
        const tipoMatSelect = document.getElementById('tipo-de-material');
        const resultadoElement = document.getElementById('peso-resultado');

        // Verificar se todos os elementos existem
        if (!espessuraInput || !larguraInput || !comprimentoInput || !tipoMatSelect || !resultadoElement) {
            return; // Sai da função se algum elemento não existir
        }

        const espessura = parseFloat(espessuraInput.value) || 0;
        const largura = parseFloat(larguraInput.value) || 0;
        const comprimento = parseFloat(comprimentoInput.value) || 0;
        
        // Obter densidade do material selecionado
        const valor = tipoMatSelect.value;
        const match = valor.match(/(\d+,\d+)/);
        const densidadeAco = match ? parseFloat(match[1].replace(",", ".")) * 1000 : 7850;
        
        // Calcular volume em metros cúbicos
        const volume = (espessura / 1000) * (largura / 1000) * (comprimento / 1000);
        
        // Calcular peso
        const peso = volume * densidadeAco;
        
        // Atualizar resultado
        resultadoElement.textContent = peso.toFixed(2) + ' kg';
    } catch (error) {
        console.error('Erro ao calcular peso:', error);
    }
}

// Função para inicializar event listeners de um material
function inicializarEventListeners() {
    // Remover event listeners antigos (para evitar duplicação)
    const inputs = document.querySelectorAll('.input-box:not([disabled])');
    inputs.forEach(input => {
        input.replaceWith(input.cloneNode(true));
    });

    const tipoMatSelect = document.getElementById('tipo-de-material');
    if (tipoMatSelect) {
        tipoMatSelect.replaceWith(tipoMatSelect.cloneNode(true));
    }

    // Adicionar novos event listeners
    const espessuraInput = document.getElementById('espessura');
    const larguraInput = document.getElementById('largura');
    const comprimentoInput = document.getElementById('comprimento');
    const novoTipoMatSelect = document.getElementById('tipo-de-material');

    if (espessuraInput) {
        espessuraInput.addEventListener('input', calcularPeso);
    }
    if (larguraInput) {
        larguraInput.addEventListener('input', calcularPeso);
    }
    if (comprimentoInput) {
        comprimentoInput.addEventListener('input', calcularPeso);
    }
    if (novoTipoMatSelect) {
        novoTipoMatSelect.addEventListener('change', calcularPeso);
    }

    // Calcular peso inicial
    calcularPeso();
}

// Função para carregar material específico
function carregarMaterial(material) {
    fetch(`/materiais/${material}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Material não encontrado');
            }
            return response.text();
        })
        .then(html => {
            document.getElementById('material-content').innerHTML = html;
            inicializarEventListeners();
            
            // Adicionar evento de clique na imagem
            const imagemMaterial = document.querySelector('.profile-image-container img');
            if (imagemMaterial) {
                imagemMaterial.addEventListener('click', function() {
                    // Aqui você pode adicionar funcionalidades extras ao clicar na imagem
                    console.log('Imagem do material clicada:', material);
                    // Exemplo: ampliar imagem, mostrar detalhes, etc.
                    this.classList.toggle('imagem-ampliada');
                });
            }
        })
        .catch(error => {
            console.error('Erro ao carregar material:', error);
            document.getElementById('material-content').innerHTML = 
                '<p>Erro ao carregar o material. Tente novamente.</p>';
        });
}

// Event listeners para as abas de perfil (menu superior)
document.addEventListener('DOMContentLoaded', function() {
    // Carregar material padrão (barra quadrada)
    carregarMaterial('barra-quadrada');
    
    // Adicionar event listeners para os itens de perfil
    const profileItems = document.querySelectorAll('.profile-item');
    profileItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove a classe active de todos os itens
            profileItems.forEach(i => i.classList.remove('active'));
            // Adiciona a classe active no item clicado
            this.classList.add('active');
            
            // Carrega o material selecionado
            const material = this.getAttribute('data-material');
            carregarMaterial(material);
        });
    });

    // Adicionar event listeners para as abas de metal (se existirem)
    const metalTabs = document.querySelectorAll('.metal-tabs button');
    if (metalTabs.length > 0) {
        metalTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                metalTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                // Recalcular peso quando mudar a aba de metal
                calcularPeso();
            });
        });
    }
});

// Função para diferentes tipos de materiais (expandível)
function calcularPesoPorMaterial(material, dados) {
    switch(material) {
        case 'barra-quadrada':
        case 'barra-redonda':
        case 'tubo-retangular':
            // Cálculo básico para materiais similares
            const { espessura, largura, comprimento, densidade } = dados;
            const volume = (espessura / 1000) * (largura / 1000) * (comprimento / 1000);
            return volume * densidade;
            
        case 'tubo-redondo':
            // Cálculo específico para tubo redondo
            // Implementar lógica específica
            break;
            
        case 'perfil-l':
            // Cálculo específico para perfil L
            // Implementar lógica específica
            break;
            
        // Adicionar outros casos conforme necessário
        
        default:
            return 0;
    }
}

// CSS adicional para imagens ampliadas (opcional)
const estiloExtra = `
    .imagem-ampliada {
        transform: scale(1.5);
        transition: transform 0.3s ease;
        z-index: 1000;
        position: relative;
    }
    
    .profile-image-container {
        position: relative;
        overflow: hidden;
    }
`;

// Adicionar CSS dinamicamente
const styleSheet = document.createElement("style");
styleSheet.innerText = estiloExtra;
document.head.appendChild(styleSheet);