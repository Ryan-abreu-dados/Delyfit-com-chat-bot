const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const ARQUIVO_PEDIDOS = path.join(__dirname, 'pedidos.json');

app.use(cors());
app.use(express.json());

function carregarPedidos() {
    if (fs.existsSync(ARQUIVO_PEDIDOS)) {
        const conteudo = fs.readFileSync(ARQUIVO_PEDIDOS, 'utf8');
        return JSON.parse(conteudo);
    }
    return [];
}

function salvarPedidos(pedidos) {
    fs.writeFileSync(ARQUIVO_PEDIDOS, JSON.stringify(pedidos, null, 2));
}

let pedidos = carregarPedidos();

app.post('/pedidos', (req, res) => {
    const novoPedido = {
        id: (pedidos.length + 1).toString(),
        itens: req.body.itens,
        total: req.body.total,
        data: new Date().toISOString()
    };
    pedidos.push(novoPedido);
    salvarPedidos(pedidos);
    console.log("Novo pedido recebido:", novoPedido);
    res.status(201).json(novoPedido);
});

app.get('/pedidos', (req, res) => {
    res.json(pedidos);
});

app.post('/chat', (req, res) => {
    const mensagem = (req.body.mensagem || '').toLowerCase();
    let resposta = 'Não entendi! Pergunte sobre o cardápio, preços, horários ou entrega.';

    if (mensagem.includes('oi') || mensagem.includes('olá') || mensagem.includes('ola') || mensagem.includes('hello')) {
        resposta = 'Olá! Bem-vindo à DelyFit! Temos refeições saudáveis e deliciosas. Como posso ajudar?';
    } else if (mensagem.includes('horário') || mensagem.includes('horario') || mensagem.includes('hora') || mensagem.includes('abre') || mensagem.includes('fecha')) {
        resposta = 'Funcionamos de segunda a sábado, das 11h às 22h!';
    } else if (mensagem.includes('cardápio') || mensagem.includes('cardapio') || mensagem.includes('menu') || mensagem.includes('tem')) {
        resposta = 'Nosso cardápio inclui:\n• Frango Fit - R$ 18,50\n• Salmão Grelhado - R$ 24,90\n• Tilápia Crocante - R$ 49,90\n• Salada Colorida Fit - R$ 16,90\nTodos frescos e nutritivos!';
    } else if (mensagem.includes('frango')) {
        resposta = 'O Frango Fit custa R$ 18,50. É peito de frango grelhado com batata doce e brócolis. 450 kcal e 40g de proteína!';
    } else if (mensagem.includes('salmão') || mensagem.includes('salmao')) {
        resposta = 'O Salmão Grelhado custa R$ 24,90. Acompanha quinoa e legumes ao vapor. Rico em ômega 3!';
    } else if (mensagem.includes('tilápia') || mensagem.includes('tilapia')) {
        resposta = 'A Tilápia Crocante custa R$ 49,90. Feita ao forno com crosta de castanhas e purê de abóbora. Low Carb!';
    } else if (mensagem.includes('salada')) {
        resposta = 'A Salada Colorida Fit custa R$ 16,90. Mix de folhas, grãos e frutas secas com molho de mostarda. Vegana!';
    } else if (mensagem.includes('preço') || mensagem.includes('preco') || mensagem.includes('valor') || mensagem.includes('quanto') || mensagem.includes('custa')) {
        resposta = 'Nossos preços:\n• Frango Fit - R$ 18,50\n• Salmão Grelhado - R$ 24,90\n• Tilápia Crocante - R$ 49,90\n• Salada Colorida Fit - R$ 16,90';
    } else if (mensagem.includes('entrega') || mensagem.includes('frete') || mensagem.includes('deliver')) {
        resposta = 'Fazemos entrega em até 45 minutos na sua região!';
    } else if (mensagem.includes('vegano') || mensagem.includes('vegetariano')) {
        resposta = 'Temos a Salada Colorida Fit que é 100% vegana! Filtre por "Vegano" no cardápio.';
    } else if (mensagem.includes('low carb') || mensagem.includes('dieta') || mensagem.includes('proteína') || mensagem.includes('proteina')) {
        resposta = 'Para dieta Low Carb, recomendamos o Salmão Grelhado ou a Tilápia Crocante!';
    } else if (mensagem.includes('pedido') || mensagem.includes('compra') || mensagem.includes('pagar')) {
        resposta = 'Para fazer seu pedido, adicione os itens ao carrinho e clique em "Confirmar e Pagar" no checkout!';
    } else if (mensagem.includes('obrigado') || mensagem.includes('obrigada') || mensagem.includes('valeu') || mensagem.includes('vlw')) {
        resposta = 'De nada! Estamos aqui para ajudar. Bom apetite!';
    }

    res.json({ resposta });
});

app.listen(PORT, () => {
    console.log(`Servidor do DelyFit rodando em http://localhost:${PORT}`);
});
