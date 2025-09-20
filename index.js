class Atleta{
        constructor(lista){
            this.atletas = lista;
        }
        obterNomeENota(){
            for(let i=0; i<this.atletas.length;i++){
                let nome = this.atletas[i].nome
                let lista = this.atletas[i].notas.sort().join(",")
                this.obterOrdemNotas(i,nome,lista)
            }
        }
        obterOrdemNotas(i,nome,lista){
            let notasOrdenadas = this.atletas[i].notas.sort((a,b)=>b-a);
            let notasValidas = notasOrdenadas.slice(1,4)
            this.obterMediaNotas(notasValidas,nome,lista)
        }
        obterMediaNotas(notasValidas, nome, lista){
            let valorInicial = 0;
            let resultado = notasValidas.reduce(function(total,atual){
                return total + atual;
            },valorInicial)
            let media = resultado/notasValidas.length
           
            console.log(
              `
              ${nome}
              ${lista}
              ${media}
              `)
            return media
        }

    }
      

let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];
let lista = new Atleta(atletas)
lista.obterNomeENota()