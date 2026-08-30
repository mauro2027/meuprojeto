let url = "https://github.com/mauro2027/newprojeto.git";

function getlista() {
  fetch(url + "/tarefas.json")
    .then(response => {
      if (response.status == 200) {
        return response.json();
      }
    })
    .then(dados => {
      let arrayListaTarefas = Object.entries(dados);
      arrayListaTarefas.forEach(element => {
        console.log(element[1]);
        montarLista(element[1]);
      });
    })
    .catch(error => console.error("Erro ao buscar tarefas:", error));
}

function montarLista(tarefa) {
  let html = '<li id="' + tarefa.id + '">' +
    '<p>Título: ' + tarefa.titulo + '</p>' +
    '<p>Descrição: ' + tarefa.descricao + '</p>' +
    '<button onclick="editarTarefa(\'' + tarefa.id + '\')">Editar</button> ' +
    '<button onclick="deletarTarefa(\'' + tarefa.id + '\')">Deletar</button>' +
    '</li>';
  return html;
}

function editarTarefa(id) {
  let liParaEditar = document.getElementById(id);
  const html = '<div>' +
    '<label>Editar título da Tarefa</label><br>' +
    '<input id="titulo" type="text" placeholder="Título da Tarefa">' +
    '<div>' +
    '<label>Editar descrição da Tarefa</label><br>' +
    '<textarea id="descricao" placeholder="Descrição da Tarefa"></textarea>' +
    '</div>';
  console.log(liParaEditar);
}

function criarTarefa() {
  let titulo = document.getElementById("titulo").value;
  let descricao = document.getElementById("descricao").value;
  let mensagem = document.getElementById("mensagem");
  const tarefa = {
    id: new Date().toISOString(),
    titulo: titulo,
    descricao: descricao
  };
  try {
    fetch(url + "/tarefas.json", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(tarefa)
    }).then(response => {
      console.log("Tarefa criada com sucesso!");
      if (response.status == 200) {
        mensagem.innerHTML = "Tarefa criada com sucesso!";
      } else {
        mensagem.innerHTML = "Erro ao criar tarefa.";
      }
    });
  } catch (error) {
    console.error("Erro ao criar tarefa:", error);
    mensagem.innerHTML = "Erro ao criar tarefa.";
  }
}

