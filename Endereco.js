document.getElementById("buscacep").addEventListener("click", (evento) => {
    
    const elemento = document.getElementById("cep");
    const cepinformado = elemento.value.replace(/\D/g, "")
        if(cepinformado.length !== 8){alert("Digite um CEP válido com 8 números!");
            return;
        }
    fetch(`https://viacep.com.br/ws/${cepinformado}/json/`) 
        .then(Response => Response.json())
        .then(data => {
    
            if(!data.erro){
                const endereco = {
                    cep: cepinformado,
                    logradouro: data.logradouro, bairro: data.bairro,
                    cidade: data.localidade,
                    estado: data.uf,
                };
            document.getElementById("Resultado").innerText = "Resultado da Busca por CEP:\n"
                document.getElementById("logradouro").innerText = "Logradouro/Nome\n" + data.logradouro;
                document.getElementById("bairro").innerText = "bairro/Distrito\n" + data.bairro;
                document.getElementById("cidade").innerText = "Localidade/UF\n" +  data.localidade + "/" + data.uf;
                document.getElementById("cepDigitado"). innerText = "CEP\n" + cepinformado

                localStorage.setItem("endereco", JSON.stringify(endereco));
                
            }
            else{
                alert("CEP Não encontrado")
            }
        })
        .catch(error => console.error("Erro ao Busca Cep: ", error));
})


window.addEventListener("load", () => {
    const salvo = localStorage.getItem("endereco");
    if(salvo){
        const endereco = JSON.parse(salvo);

        document.getElementById("cep").value = endereco.cep;
        
        document.getElementById("cep").value = endereco.cep;
        document.getElementById("Resultado").innerText = "Resultado da Busca por CEP (salvo):\n";
        document.getElementById("logradouro").innerText = "Logradouro/Nome\n" + endereco.logradouro;
        document.getElementById("bairro").innerText = "Bairro/Distrito\n" + endereco.bairro;
        document.getElementById("cidade").innerText = "Localidade/UF\n" + endereco.cidade + "/" + endereco.estado;
        document.getElementById("cepDigitado").innerText = "CEP\n" + endereco.cep;
    }    

    
    }
)



