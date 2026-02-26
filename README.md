# 💹 ImportCalc: Conversor de Insumos Importados

O **ImportCalc** é uma ferramenta estratégica desenvolvida para facilitar o cálculo de custos de importação de insumos (como tecidos, tintas e maquinários). Ele automatiza a conversão de moedas estrangeiras (Dólar e Euro) para Real (BRL) utilizando cotações atualizadas em tempo real.



## 🚀 Funcionalidades

* **Cotação em Tempo Real:** Integração com a *AwesomeAPI* para obter os valores de compra de USD e EUR atualizados.
* **Cálculo de Imposto:** Campo dedicado para inserção da alíquota de imposto de importação, calculando o valor final sobre o montante convertido.
* **Interface Modal:** Resultados exibidos em um card flutuante com animações suaves para melhor experiência do usuário.
* **Design Moderno e Responsivo:** Desenvolvido com foco na usabilidade, adaptando-se perfeitamente a dispositivos móveis e desktop.

## 🛠️ Tecnologias e Conceitos Utilizados

* **JavaScript Assíncrono (`Async/Await`):** Utilizado para realizar requisições à API de forma eficiente, garantindo que a interface não trave enquanto os dados são buscados.
* **API Fetch:** Consumo de dados externos em formato JSON.
* **Manipulação Dinâmica do DOM:** Criação de elementos de interface (como o modal de resultado) via JavaScript.
* **CSS Moderno:** Uso de variáveis, gradientes, sombras e animações de entrada (`@keyframes`).



## 📈 Lógica de Negócio

Para garantir a precisão do custo, a aplicação segue o seguinte fluxo de cálculo:

1.  Busca a cotação da moeda selecionada (Dólar ou Euro).
2.  Multiplica o valor do insumo pela cotação obtida.
3.  Aplica o imposto de importação sobre o valor convertido:

$$ValorFinal = (ValorMoeda \times Cotacao) \times (1 + \frac{Imposto}{100})$$

## 📦 Como Executar o Projeto

1.  Baixe ou clone este repositório.
2.  Abra o arquivo `index.html` em qualquer navegador moderno.
3.  *Nota:* É necessária uma conexão ativa com a internet para que as cotações sejam carregadas via API.

--
## 🌐 Acesse o site

[Visite o ImportCalc - Conversor de Insumos Importados](https://melquiadesmario.github.io/import-calc/)
---
Desenvolvido por **Melquíades Mário** - Focado em criar soluções tecnológicas que otimizam processos industriais e financeiros.