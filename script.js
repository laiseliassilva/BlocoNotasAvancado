const entradaPermanente = document.querySelector('#txtPermanente');
const entradaRascunho   = document.querySelector('#txtRascunho');
const contadorPerm      = document.querySelector('#countPerm');
const contadorRasc      = document.querySelector('#countRasc');
const btnLimparPerm     = document.querySelector('#limparPerm');
const btnLimparRasc     = document.querySelector('#limparRasc');
const btnExportar       = document.querySelector('#exportar');

function atualizarContadores() {
  contadorPerm.textContent = `${entradaPermanente.value.length} caracteres`;
  contadorRasc.textContent = `${entradaRascunho.value.length} caracteres`;
}

entradaPermanente.addEventListener('input', () => {localStorage.setItem('anotacao-permanente', entradaPermanente.value);atualizarContadores();}); // salva a anotação permanente no localStorage e atualiza contador

entradaRascunho.addEventListener('input', () => {sessionStorage.setItem('rascunho-sessao', entradaRascunho.value);atualizarContadores();}); //salva o rascunho no sessionStorage e atualiza contador

entradaPermanente.value = localStorage.getItem('anotacao-permanente') || "";
entradaRascunho.value   = sessionStorage.getItem('rascunho-sessao') || "";
atualizarContadores();

btnLimparPerm.addEventListener('click', () => {entradaPermanente.value = "";localStorage.removeItem('anotacao-permanente');atualizarContadores();}); //Carrega o conteúdo salvo da anotação permanente ao abrir a página

btnLimparRasc.addEventListener('click', () => {entradaRascunho.value = "";sessionStorage.removeItem('rascunho-sessao');atualizarContadores();});

btnExportar.addEventListener('click', () => {
    const blob = new Blob([entradaPermanente.value], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'anotacao-permanente.txt';
    a.click();
    URL.revokeObjectURL(a.href); // limpa a URL temporária
  });