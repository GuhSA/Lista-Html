const nota = 7.5;
if (nota >= 6){
    console.log("Aprovado");
 } else {
        console.log("Reprovado");
    }

    for (let i = 0; i <3; i++){
        console.log(i);
    }

    let j = 0; 
    while (j < 3){
        console.log(j);
        j++;
    }

    const cor = "azul";
    switch (cor) {
        case "vermelho": console.log("Pare"); break;
        case "azul": console.log("Siga"); break;
        default: console.log("Atenção");
    }

    function somar(a,b){
        return a+ b;
    }
    const mult= function(a,b) {return a * b; };
    const sub = (a, b) => a - b;

    function saudar(nome = "visitante") {console.log('Olá, ${nome}');}
    function somaTudo(...nums) {return nums.reduce((acc, n) => acc + n, 0); }

    const numeros = [1, 2, 3];
    numeros.push(4);
    const dobrados = numeros.map(n => n * 2);
    const pares = numeros.filter(n => n % 2 === 0);
    const soma = numeros.reduce((acc, n) => + n, 0);

    const pessoa = {nome: "Ana", idade: 21};
    console.log (pessoa.nome);

    const {nome: n, idade} = pessoa;
    const pessoa2 = {...pessoa, ativo: true};
    const juntos = [...numeros, 5, 6];

    const ul = document.createElement('ul');
    ["joao", "maria"].forEach(n => {
        const li = document.createElement('li');
        li.textContent = n;
        ul. appendChild(li);
    });
    document.body.appendChild(ul);

    const btn = document.querySelector('#btn');
    btn.addEventListener('click', () => alert("Clicou!"));

    const caixa = document.querySelector('.caixa');
    caixa.classList.toggle('ativa');

    setTimeout(() => console.log('Depois de 1s'), 1000)
