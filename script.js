// 1. Definições básicas, o que é ?
// erro:  enganar-se ao digitar um número ou interpretar mal uma instrução.

// exceção: um tipo específico de erro que interrompe o fluxo normal do programa

// diferença: o erro se diferencia da exceção pois a exceção ocorre por exemplo quando
//  o JavaScript “lança” (throw) uma exceção, a execução para imediatamente, a menos que haja um bloco try…catch para capturá-la

//2. Erros sem exceções: 
//Se eu dividir pelo tamanho errado de uma lista, o código roda, mas o resultado fica errado sem gerar exceção.

//3. confiabilidade limitada
//Seu programa nunca deve confiar plenamente em dados do usuário, especialmente em formulários, APIs externas ou arquivos de entrada, pois podem ser incorretos ou maliciosos.
// # Verifica se o usuário forneceu um número; se não, solicita novamente

//4. Tipos de erros
//ReferenceError: Acontece quando você tenta usar uma variável ou função que não existe no contexto atual.

//TypeError: Ocorre quando você tenta fazer uma operação em um valor que não suporta aquela ação.

//SyntaxError: Surge quando o motor do JavaScript não consegue interpretar seu código devido a erro de sintaxe.

//5. Try catch básico
function safeParse(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    return null;
  }
}
console.log(safeParse('{"nome": "Leandromeda"}')); // → { nome: "Leandromeda" }
console.log(safeParse('texto inválido'));          // → null

//6. Tratamento condicional de exceções
function safeParse(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return null;
    } else {
      throw error; // relança erros não previstos
    }
  }
}

//7. Bloco finnaly
function safeParse(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return null;
    } else {
      throw error;
    }
  } finally {
    console.log("Parse attempt finished");
  }
}

// Testes
console.log(safeParse('{"nome": "Leandromeda"}')); // → { nome: "Leandromeda" } + "Parse attempt finished"
console.log(safeParse('texto inválido'));          // → null + "Parse attempt finished"

//8. Lançando erros customizados
class InvalidAgeError extends Error {
  constructor(message) {
    super(message);
    this.name = "InvalidAgeError";
  }
}

function checkAge(age) {
  if (age < 0 || age > 120) {
    throw new InvalidAgeError("Idade fora do intervalo");
  }
  return "Idade válida";
}

// Testes
try {
  console.log(checkAge(-5));
} catch (e) {
  console.log(e.name + ": " + e.message); // InvalidAgeError: Idade fora do intervalo
}

try {
  console.log(checkAge(30)); // Idade válida
} catch (e) {
  console.log(e.name + ": " + e.message);
}

try {
  console.log(checkAge(200));
} catch (e) {
  console.log(e.name + ": " + e.message); // InvalidAgeError: Idade fora do intervalo
}

//9. Depuração com console.log
function soma(a, b) {
  console.log("Valor de a:", a);      // → 2
  console.log("Valor de b:", b);      // → undefined
  const resultado = a + b;
  console.log("Resultado da soma:", resultado); // → NaN
  return resultado;
}

console.log(soma(2, undefined)); // NaN

// Comentário: O resultado é NaN porque tentar somar um número com undefined gera "Not a Number".

//10. Preparação do ambiente de depuração
//Pressione **F12** (ou **Ctrl+Shift+I / Cmd+Option+I**) para abrir as DevTools e clique na aba **“Sources”** (ou **“Depurador”** no Firefox) para visualizar e depurar o código.

//11. Uso do debugger
function testeDebug(x) {
  const y = x * 2;
  debugger; // Pausa a execução aqui quando o depurador estiver aberto
  return y;
}

testeDebug(5);
// Ao recarregar a página com o depurador aberto, a execução parou na linha do debugger. Pude ver os valores das variáveis e continuar o código manualmente pelo painel “Sources”.

//12. Step Over, Step Into e Step Out
function externo(n) {
  return interno(n) + 1;
}
function interno(m) {
  return m * 3;
}
externo(4);
//Step Into → entra dentro da função interno() linha a linha, mostrando sua execução detalhada.

//Step Over → executa interno(n) inteira de uma vez e vai direto para a próxima linha de externo().

//Step Out → sai da função atual (por exemplo, de dentro de interno()) e retorna para o ponto onde ela foi chamada em externo().

//13. Call stack 

//Call Stack
//────────────
//▶ externo
//  ▶ interno

//A função externo foi chamada primeiro e está aguardando o retorno de interno.
//No topo da pilha está interno, que é a função em execução no momento — assim que ela terminar, será removida, e o fluxo voltará para externo.

//14. Depuração sem debugger
//Após pausar a execução em um breakpoint, você pode:

//Retomar a execução clicando no botão ▶ Resume (Continuar execução) no painel do depurador (geralmente no canto superior direito das DevTools).

//Remover todos os breakpoints de uma vez clicando com o botão direito na lista de breakpoints e escolhendo “Remove all breakpoints” (ou “Remover todos os pontos de interrupção”).

//Assim, o código volta a rodar normalmente sem precisar da instrução debugger.





