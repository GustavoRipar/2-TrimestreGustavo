const display = document.getElementById("resultado");

function adicionar(valor){

    display.value += valor;

}

function limpar(){

    display.value = "";

}

function apagar(){

    display.value = display.value.slice(0,-1);

}

function calcular(){

    if(display.value==""){

        return;

    }

    try{

        display.value = eval(display.value);

    }

    catch{

        display.value="Erro";

        setTimeout(()=>{

            display.value="";

        },1500);

    }

}

// Suporte ao teclado

document.addEventListener("keydown",(e)=>{

    const tecla=e.key;

    if("0123456789+-*/.".includes(tecla)){

        adicionar(tecla);

    }

    if(tecla==="Enter"){

        calcular();

    }

    if(tecla==="Backspace"){

        apagar();

    }

    if(tecla==="Escape"){

        limpar();

    }

});