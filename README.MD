# 💱 LogiDash - Conversor de Despesas de Viagem

Um conversor de moedas corporativo desenvolvido para simular o controle de despesas de viagens internacionais. A aplicação permite que motoristas e colaboradores convertam instantaneamente gastos em Reais (R$) para Dólar (USD), Euro (EUR) ou Libra (GBP), utilizando um layout responsivo e moderno.

Este projeto faz parte do módulo prático de **JavaScript: Fundamentos e Manipulação do DOM**.

---

## 🚀 Funcionalidades

- **Conversão Instantânea:** Calcula o valor convertido com base em taxas de câmbio pré-definidas.
- **Validação de Formulário:** Impede o envio de campos vazios ou valores negativos.
- **Formatação Internacional:** Exibe o resultado utilizando a formatação monetária padrão de cada país (ex: `$ 1,000.00` ou `1.000,00 €`).
- **Layout Responsivo:** Desenvolvido com CSS Flexbox, adaptando-se perfeitamente a computadores e celulares.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estrutura semântica dos campos e formulários.
- **CSS3:** Estilização moderna, variáveis de cor (`:root`) e alinhamento com Flexbox.
- **JavaScript (ES6+):** Lógica de programação, captura de eventos e alteração dinâmica do DOM.

---

## 🧠 Conceitos JavaScript Aplicados

Este projeto foi desenhado para consolidar fundamentos essenciais do desenvolvimento Front-end:

1. **Manipulação de Tipos (`Number`):** Captura de dados textuais dos inputs e conversão explícita para números reais.
2. **Estrutura de Objetos (Dicionários):** Armazenamento e recuperação de taxas de câmbio de forma otimizada:
   ```javascript
   const taxasDeCambio = { USD: 5.15, EUR: 5.55, GBP: 6.50 };