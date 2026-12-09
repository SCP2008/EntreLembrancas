// c = legenda embaixo da foto. Edite o texto à vontade.
const ITEMS = [
 {
  "t": "i",
  "s": "media/fotos/foto01.jpg",
  "w": 900,
  "h": 1600,
  "c": "Esse tempo foi nosso"
 },
 {
  "t": "i",
  "s": "media/fotos/foto02.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Amizade que o tempo não leva"
 },
 {
  "t": "i",
  "s": "media/fotos/foto03.jpg",
  "w": 1200,
  "h": 1600,
  "c": "A gente ria de tudo"
 },
 {
  "t": "i",
  "s": "media/fotos/foto04.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Que época boa"
 },
 {
  "t": "i",
  "s": "media/fotos/foto05.jpg",
  "w": 1600,
  "h": 1200,
  "c": "Nada substitui esses dias"
 },
 {
  "t": "i",
  "s": "media/fotos/foto06.jpg",
  "w": 900,
  "h": 1600,
  "c": "Não foi só escola, foi a vida"
 },
 {
  "t": "i",
  "s": "media/fotos/foto07.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Inesquecível"
 },
 {
  "t": "i",
  "s": "media/fotos/foto08.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Cada ano, uma história"
 },
 {
  "t": "i",
  "s": "media/fotos/foto09.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Vai ficar pra sempre"
 },
 {
  "t": "i",
  "s": "media/fotos/foto10.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Carinho eterno por esses anos"
 },
 {
  "t": "i",
  "s": "media/fotos/foto11.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Mais um capítulo do nosso livro"
 },
 {
  "t": "i",
  "s": "media/fotos/foto12.jpg",
  "w": 1600,
  "h": 1200,
  "c": "Quem diria que ia acabar"
 },
 {
  "t": "i",
  "s": "media/fotos/foto13.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Um dia a gente lembra disso rindo"
 },
 {
  "t": "i",
  "s": "media/fotos/foto14.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Foi aqui que a gente cresceu"
 },
 {
  "t": "i",
  "s": "media/fotos/foto15.jpg",
  "w": 1600,
  "h": 1200,
  "c": "Saudade já começou"
 },
 {
  "t": "i",
  "s": "media/fotos/foto16.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Levo vocês comigo"
 },
 {
  "t": "i",
  "s": "media/fotos/foto17.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Aqui começou muita amizade"
 },
 {
  "t": "i",
  "s": "media/fotos/foto18.jpg",
  "w": 1600,
  "h": 1200,
  "c": "Memórias que ninguém tira da gente"
 },
 {
  "t": "i",
  "s": "media/fotos/foto19.jpg",
  "w": 1600,
  "h": 1200,
  "c": "Nunca mais vai ser igual, e foi perfeito"
 },
 {
  "t": "i",
  "s": "media/fotos/foto20.jpg",
  "w": 1600,
  "h": 1200,
  "c": "Saudade é a prova de que foi bom"
 },
 {
  "t": "i",
  "s": "media/fotos/foto21.jpg",
  "w": 1290,
  "h": 1312,
  "c": "Tudo passou rápido demais"
 },
 {
  "t": "i",
  "s": "media/fotos/foto22.jpg",
  "w": 1280,
  "h": 854,
  "c": "Que a vida nos leve longe e a memória traga de volta"
 },
 {
  "t": "i",
  "s": "media/fotos/foto23.jpg",
  "w": 1280,
  "h": 854,
  "c": "Do 6º ao 3º, juntos"
 },
 {
  "t": "i",
  "s": "media/fotos/foto24.jpg",
  "w": 1280,
  "h": 960,
  "c": "Tempo bom que não volta, mas fica"
 },
 {
  "t": "i",
  "s": "media/fotos/foto25.jpg",
  "w": 720,
  "h": 1280,
  "c": "Esse dia a gente guarda"
 },
 {
  "t": "i",
  "s": "media/fotos/foto26.jpg",
  "w": 1280,
  "h": 960,
  "c": "Vai deixar saudade"
 },
 {
  "t": "i",
  "s": "media/fotos/foto27.jpg",
  "w": 960,
  "h": 1280,
  "c": "Feliz por ter vivido isso"
 },
 {
  "t": "i",
  "s": "media/fotos/foto28.jpg",
  "w": 900,
  "h": 1600,
  "c": "Pra rever quando bater saudade"
 },
 {
  "t": "i",
  "s": "media/fotos/foto29.jpg",
  "w": 960,
  "h": 1280,
  "c": "Riso fácil, amigo de verdade"
 },
 {
  "t": "i",
  "s": "media/fotos/foto30.jpg",
  "w": 960,
  "h": 1280,
  "c": "Era só mais um dia, hoje é saudade"
 },
 {
  "t": "i",
  "s": "media/fotos/foto31.jpg",
  "w": 960,
  "h": 1280,
  "c": "Foi um prazer crescer com vocês"
 },
 {
  "t": "i",
  "s": "media/fotos/foto32.jpg",
  "w": 835,
  "h": 1600,
  "c": "Quem viveu, sabe"
 },
 {
  "t": "i",
  "s": "media/fotos/foto33.jpg",
  "w": 1280,
  "h": 960,
  "c": "A gente nem sabia que ia sentir falta"
 },
 {
  "t": "i",
  "s": "media/fotos/foto34.jpg",
  "w": 1280,
  "h": 960,
  "c": "Só quem estava lá entende"
 },
 {
  "t": "i",
  "s": "media/fotos/foto35.jpg",
  "w": 960,
  "h": 1280,
  "c": "Até as broncas deixam saudade"
 },
 {
  "t": "i",
  "s": "media/fotos/foto36.jpg",
  "w": 960,
  "h": 1280,
  "c": "Pra sempre 3º ano"
 },
 {
  "t": "i",
  "s": "media/fotos/foto37.jpg",
  "w": 960,
  "h": 1280,
  "c": "Daqui a uns anos a gente volta aqui"
 },
 {
  "t": "i",
  "s": "media/fotos/foto38.jpg",
  "w": 960,
  "h": 1280,
  "c": "Parte da nossa história"
 },
 {
  "t": "i",
  "s": "media/fotos/foto39.jpg",
  "w": 1280,
  "h": 960,
  "c": "Cada rosto aqui faz parte"
 },
 {
  "t": "i",
  "s": "media/fotos/foto40.jpg",
  "w": 900,
  "h": 1600,
  "c": "Foi bom demais"
 },
 {
  "t": "i",
  "s": "media/fotos/foto41.jpg",
  "w": 1600,
  "h": 900,
  "c": "Guardado pra sempre"
 },
 {
  "t": "i",
  "s": "media/fotos/foto42.jpg",
  "w": 960,
  "h": 1280,
  "c": "Momentos que viraram família"
 },
 {
  "t": "i",
  "s": "media/fotos/foto43.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Os melhores anos"
 },
 {
  "t": "i",
  "s": "media/fotos/foto44.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Valeu cada dia"
 },
 {
  "t": "i",
  "s": "media/fotos/foto45.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Era só mais um dia, hoje é saudade"
 },
 {
  "t": "i",
  "s": "media/fotos/foto46.jpg",
  "w": 1280,
  "h": 960,
  "c": "Memórias que ninguém tira da gente"
 },
 {
  "t": "i",
  "s": "media/fotos/foto47.jpg",
  "w": 1022,
  "h": 1414,
  "c": "Levo vocês comigo"
 },
 {
  "t": "i",
  "s": "media/fotos/foto48.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Pra sempre 3º ano"
 },
 {
  "t": "i",
  "s": "media/fotos/foto49.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Saudade já começou"
 },
 {
  "t": "i",
  "s": "media/fotos/foto50.jpg",
  "w": 960,
  "h": 1280,
  "c": "Vai deixar saudade"
 },
 {
  "t": "i",
  "s": "media/fotos/foto51.jpg",
  "w": 1280,
  "h": 960,
  "c": "Riso fácil, amigo de verdade"
 },
 {
  "t": "i",
  "s": "media/fotos/foto52.jpg",
  "w": 1080,
  "h": 499,
  "c": "Aqui começou muita amizade"
 },
 {
  "t": "i",
  "s": "media/fotos/foto53.jpg",
  "w": 722,
  "h": 1280,
  "c": "Um dia a gente lembra disso rindo"
 },
 {
  "t": "i",
  "s": "media/fotos/foto54.jpg",
  "w": 960,
  "h": 1280,
  "c": "Carinho eterno por esses anos"
 },
 {
  "t": "i",
  "s": "media/fotos/foto55.jpg",
  "w": 720,
  "h": 1280,
  "c": "Não foi só escola, foi a vida"
 },
 {
  "t": "i",
  "s": "media/fotos/foto56.jpg",
  "w": 720,
  "h": 1280,
  "c": "Foi aqui que a gente cresceu"
 },
 {
  "t": "i",
  "s": "media/fotos/foto57.jpg",
  "w": 720,
  "h": 1280,
  "c": "Mais um capítulo do nosso livro"
 },
 {
  "t": "i",
  "s": "media/fotos/foto58.jpg",
  "w": 720,
  "h": 1280,
  "c": "Tempo bom que não volta, mas fica"
 },
 {
  "t": "i",
  "s": "media/fotos/foto59.jpg",
  "w": 900,
  "h": 1600,
  "c": "Esse tempo foi nosso"
 },
 {
  "t": "i",
  "s": "media/fotos/foto60.jpg",
  "w": 900,
  "h": 1600,
  "c": "Foi um prazer crescer com vocês"
 },
 {
  "t": "i",
  "s": "media/fotos/foto61.jpg",
  "w": 1200,
  "h": 1600,
  "c": "A gente ria de tudo"
 },
 {
  "t": "i",
  "s": "media/fotos/foto62.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Nada substitui esses dias"
 },
 {
  "t": "i",
  "s": "media/fotos/foto63.jpg",
  "w": 1200,
  "h": 1600,
  "c": "Que época boa"
 },
 {
  "t": "i",
  "s": "media/fotos/foto64.jpg",
  "w": 1600,
  "h": 1200,
  "c": "Cada ano, uma história"
 },
 {
  "t": "v",
  "s": "media/videos/video01.mp4",
  "c": "Quem diria que ia acabar"
 },
 {
  "t": "v",
  "s": "media/videos/video02.mp4",
  "c": "Do 6º ao 3º, juntos"
 },
 {
  "t": "v",
  "s": "media/videos/video03.mp4",
  "c": "A gente nem sabia que ia sentir falta"
 },
 {
  "t": "v",
  "s": "media/videos/video04.mp4",
  "c": "Feliz por ter vivido isso"
 },
 {
  "t": "v",
  "s": "media/videos/video05.mp4",
  "c": "Vai ficar pra sempre"
 },
 {
  "t": "v",
  "s": "media/videos/video06.mp4",
  "c": "Saudade é a prova de que foi bom"
 },
 {
  "t": "v",
  "s": "media/videos/video07.mp4",
  "c": "Quem viveu, sabe"
 },
 {
  "t": "v",
  "s": "media/videos/video08.mp4",
  "c": "Momentos que viraram família"
 },
 {
  "t": "v",
  "s": "media/videos/video09.mp4",
  "c": "Pra rever quando bater saudade"
 },
 {
  "t": "v",
  "s": "media/videos/video10.mp4",
  "c": "Os melhores anos"
 },
 {
  "t": "v",
  "s": "media/videos/video11.mp4",
  "c": "Inesquecível"
 },
 {
  "t": "v",
  "s": "media/videos/video12.mp4",
  "c": "Até as broncas deixam saudade"
 },
 {
  "t": "v",
  "s": "media/videos/video13.mp4",
  "c": "Esse dia a gente guarda"
 },
 {
  "t": "v",
  "s": "media/videos/video14.mp4",
  "c": "Valeu cada dia"
 },
 {
  "t": "v",
  "s": "media/videos/video15.mp4",
  "c": "Tudo passou rápido demais"
 },
 {
  "t": "v",
  "s": "media/videos/video16.mp4",
  "c": "Cada rosto aqui faz parte"
 },
 {
  "t": "v",
  "s": "media/videos/video17.mp4",
  "c": "Amizade que o tempo não leva"
 },
 {
  "t": "v",
  "s": "media/videos/video18.mp4",
  "c": "Só quem estava lá entende"
 },
 {
  "t": "v",
  "s": "media/videos/video19.mp4",
  "c": "Guardado pra sempre"
 },
 {
  "t": "v",
  "s": "media/videos/video20.mp4",
  "c": "Nunca mais vai ser igual, e foi perfeito"
 },
 {
  "t": "v",
  "s": "media/videos/video21.mp4",
  "c": "Foi bom demais"
 },
 {
  "t": "v",
  "s": "media/videos/video22.mp4",
  "c": "Que a vida nos leve longe e a memória traga de volta"
 },
 {
  "t": "v",
  "s": "media/videos/video23.mp4",
  "c": "Parte da nossa história"
 },
 {
  "t": "v",
  "s": "media/videos/video24.mp4",
  "c": "Daqui a uns anos a gente volta aqui"
 },
 {
  "t": "v",
  "s": "media/videos/video25.mp4",
  "c": "Carinho eterno por esses anos"
 },
 {
  "t": "v",
  "s": "media/videos/video26.mp4",
  "c": "Nada substitui esses dias"
 },
 {
  "t": "v",
  "s": "media/videos/video27.mp4",
  "c": "Que a vida nos leve longe e a memória traga de volta"
 },
 {
  "t": "v",
  "s": "media/videos/video28.mp4",
  "c": "Tempo bom que não volta, mas fica"
 },
 {
  "t": "v",
  "s": "media/videos/video29.mp4",
  "c": "Pra sempre 3º ano"
 },
 {
  "t": "v",
  "s": "media/videos/video30.mp4",
  "c": "Momentos que viraram família"
 },
 {
  "t": "v",
  "s": "media/videos/video31.mp4",
  "c": "Pra rever quando bater saudade"
 },
 {
  "t": "v",
  "s": "media/videos/video32.mp4",
  "c": "Foi aqui que a gente cresceu"
 }
];
